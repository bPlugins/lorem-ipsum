import { createBlock as createCoreBlock, getBlockType } from '@wordpress/blocks';
import { create, toHTMLString } from '@wordpress/rich-text';

import { text } from '../Common/dummyData';

const loremWords = text.split(/\s+/);

// The most one abbreviation can create. Typed words count too.
const maxElements = 500;
const maxWords = 50000;

// From about 100 levels on, the editor can't draw the blocks or open the saved post. A table with very much text freezes it.
const maxLevels = 20;
const maxTableWords = 5000;

// The only tags an abbreviation can use. Everything else, script or iframe for example, stays plain text.
const tags = 'p|h[1-6]|ul|ol|li|table|thead|tbody|tfoot|tr|td|th|div|group|blockquote|pre';
const elementPattern = new RegExp(`^(${tags})(?:\\*(\\d+))?>([\\s\\S]+)$`, 'i');

// A comma starts a new sibling only when an abbreviation follows it, so "h2>Hello, world" stays one heading.
const siblingPattern = new RegExp(`,\\s*(?=(?:${tags})(?:\\*\\d+)?>|lorem\\d*\\s*(?:,|$))`, 'i');

// "ul>li*3>lorem4" => elements: ul, li * 3 and words: 4
const parse = pattern => {
	const elements = [];
	let rest = pattern.trim();
	let match;

	// One level more than allowed is enough to refuse it, so a very long text isn't read to its end.
	while (elements.length <= maxLevels && (match = rest.match(elementPattern))) {
		elements.push({ tag: match[1].toLowerCase(), count: parseInt(match[2] || 1, 10) });
		rest = match[3].trim();
	}

	const lorem = rest.match(/^lorem(\d*)$/i);

	return { elements, text: rest, words: lorem ? parseInt(lorem[1] || 20, 10) : rest.split(/\s+/).length, isLorem: !!lorem };
};

const isTooBig = patterns => {
	let elementCount = 0;
	let wordCount = 0;
	let tableWordCount = 0;

	patterns.forEach(({ elements, words }) => {
		let copies = 1;

		// Text without a tag becomes a paragraph, so it counts too.
		elementCount += elements.length ? 0 : 1;

		elements.forEach(({ count }) => {
			copies *= count;
			elementCount += copies;
		});
		wordCount += copies * words;
		tableWordCount += elements.some(({ tag }) => 'table' === tag) ? copies * words : 0;
	});

	// Asks if it fits, not if it is over: a count with more than 308 digits times 0 is NaN, and NaN is never over a limit.
	const isInLimits = elementCount <= maxElements && wordCount <= maxWords && tableWordCount <= maxTableWords;

	return !isInLimits || patterns.some(({ elements }) => elements.length > maxLevels);
};

// A site can unregister core blocks. WordPress would then make a "missing" block, or throw an error in older versions.
const createBlock = (name, ...args) => {
	if (!getBlockType(name)) {
		throw new Error(`${name} is not registered.`);
	}

	return createCoreBlock(name, ...args);
};

// Turns a parsed pattern into a tree. Repeated elements get different lorem words, also in the next row or list.
const toTree = ({ elements, text, words, isLorem }, copy = 0) => {
	if (!elements.length) {
		return [{ text: isLorem ? Array.from({ length: words }, (_, i) => loremWords[(copy * words + i) % loremWords.length]).join(' ') : text }];
	}

	const [{ tag, count }, ...rest] = elements;

	return Array.from({ length: count }, (_, i) => ({ tag, children: toTree({ elements: rest, text, words, isLorem }, copy * count + i) }));
};

const toText = node => node.children ? node.children.map(toText).join(' ') : node.text;

// Escapes the text, so typed markup is shown and never run.
const toContent = node => toHTMLString({ value: create({ text: toText(node) }) });

const toListItems = nodes => nodes.map(node => {
	const lists = (node.children || []).filter(({ tag }) => 'ul' === tag || 'ol' === tag);

	return createBlock('core/list-item', { content: lists.length ? '' : toContent(node) }, toBlocks(lists));
});

const toRows = nodes => nodes.map(node => ({
	cells: ('tr' === node.tag ? node.children : [node]).map(cell => ({ content: toContent(cell), tag: 'th' === cell.tag ? 'th' : 'td' }))
}));

const toTable = nodes => {
	const section = name => toRows(nodes.filter(({ tag }) => name === tag).flatMap(({ children }) => children));
	const rows = nodes.filter(({ tag }) => !['thead', 'tbody', 'tfoot'].includes(tag));

	return createBlock('core/table', { hasFixedLayout: false, head: section('thead'), body: [...section('tbody'), ...toRows(rows)], foot: section('tfoot') });
};

const toBlocks = nodes => nodes.flatMap(node => {
	const { tag, children } = node;

	switch (tag) {
		case 'ul':
		case 'ol':
			return createBlock('core/list', { ordered: 'ol' === tag }, toListItems(children));
		case 'div':
		case 'group':
			return createBlock('core/group', { layout: { type: 'constrained' } }, toBlocks(children));
		case 'blockquote':
			return createBlock('core/quote', {}, toBlocks(children));
		case 'table':
			return toTable(children);
		case 'pre':
			return createBlock('core/preformatted', { content: toContent(node) });
		// Outside a list or a table these have no block of their own, so only their content is used.
		case 'li':
		case 'thead':
		case 'tbody':
		case 'tfoot':
		case 'tr':
		case 'td':
		case 'th':
			return toBlocks(children);
		case 'h1':
		case 'h2':
		case 'h3':
		case 'h4':
		case 'h5':
		case 'h6':
			return createBlock('core/heading', { content: toContent(node), level: parseInt(tag[1], 10) });
		default:
			return createBlock('core/paragraph', { content: toContent(node) });
	}
});

// Returns the blocks of an abbreviation, or null when it would create too many. Throws when one of them is unregistered.
export const generateBlocks = abbreviation => {
	if (!abbreviation.trim()) {
		return [];
	}

	const patterns = abbreviation.split(siblingPattern).map(parse);

	return isTooBig(patterns) ? null : patterns.flatMap(pattern => toBlocks(toTree(pattern)));
};
