import { RichText, store as blockEditorStore, useBlockProps } from '@wordpress/block-editor';
import { Button, ToggleControl } from '@wordpress/components';
import { useDispatch, useSelect } from '@wordpress/data';
import { useRef, useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { create } from '@wordpress/rich-text';

import { generateBlocks } from './utils/generateBlocks';
import { closeIcon } from './utils/icons';

// What was typed in a block that was replaced, so undo brings the text back too. It is never saved.
const replacedContent = new Map();

const Edit = ({ attributes, setAttributes, clientId }) => {
	const { isBlockReplace } = attributes;
	const [content, setContent] = useState(() => replacedContent.get(clientId) || '');
	const [error, setError] = useState('');
	const lastInserted = useRef(null);
	const { canInsertBlockType, getBlockIndex, getBlockRootClientId } = useSelect(blockEditorStore);
	const canRemove = useSelect(select => {
		const editor = select(blockEditorStore);

		// Nothing can be removed in the preview of the inserter, but it has to look like the block in a post.
		return editor.getSettings().isPreviewMode || editor.canRemoveBlock(clientId, editor.getBlockRootClientId(clientId));
	}, [clientId]);
	// A block that is locked against removal stays, and the new blocks go after it.
	const isReplace = isBlockReplace && canRemove;
	const { insertBlocks, removeBlock, replaceBlock } = useDispatch(blockEditorStore);

	const onKeyDown = e => {
		// 229 is a key press that an input method (Japanese, Chinese ...) is still using.
		const isComposing = e.nativeEvent.isComposing || 229 === e.keyCode;

		if (!['Tab', 'Enter'].includes(e.key) || e.shiftKey || e.ctrlKey || e.metaKey || e.altKey || isComposing) {
			return;
		}

		const rootClientId = getBlockRootClientId(clientId);
		let blocks;
		let isAllowed = true;

		try {
			blocks = generateBlocks(create({ html: content }).text);
			isAllowed = !blocks || blocks.every(({ name }) => canInsertBlockType(name, rootClientId));
		} catch {
			// The site has unregistered one of the blocks.
			isAllowed = false;
		}

		// Nothing to generate: the key does what it always does in the editor.
		if (blocks && !blocks.length) {
			return;
		}

		e.preventDefault();

		// WordPress leaves out blocks that aren't allowed here without a word, so say it and keep the typed text.
		if (!isAllowed) {
			setError(__('A block in this abbreviation is not allowed here, so nothing was added.', 'bplugins-lorem-generator'));
			return;
		}

		if (!blocks) {
			setError(__('This would create too much content at once. Use up to 500 elements, 20 levels and 50,000 words, and up to 5,000 words in tables.', 'bplugins-lorem-generator'));
			return;
		}

		if (isReplace) {
			replacedContent.set(clientId, content);
			replaceBlock(clientId, blocks);
			return;
		}

		// After this block, or after the blocks it made before, so they stay in the order they were typed.
		const lastIndex = getBlockRootClientId(lastInserted.current) === rootClientId ? getBlockIndex(lastInserted.current) : -1;

		insertBlocks(blocks, Math.max(getBlockIndex(clientId), lastIndex) + 1, rootClientId, false);
		lastInserted.current = blocks[blocks.length - 1].clientId;
		setContent('');
	};

	return <div {...useBlockProps()}>
		<div className='bplg-shortcut-bar'>
			<Button className='bplg-shortcut-remove' icon={closeIcon} iconSize={16} size='small' disabled={!canRemove} label={__('Remove block', 'bplugins-lorem-generator')} onClick={() => removeBlock(clientId)} />
		</div>

		<div className='bplg-shortcut-replace'>
			<ToggleControl __nextHasNoMarginBottom label={__('Replace block on Tab/Enter', 'bplugins-lorem-generator')} checked={isReplace} disabled={!canRemove} onChange={value => setAttributes({ isBlockReplace: value })} help={isReplace ? __('When enabled, pressing Tab/Enter with abbreviation will replace this block.', 'bplugins-lorem-generator') : __('When disabled, new blocks will be inserted after this block.', 'bplugins-lorem-generator')} />
		</div>

		{/* Capture: runs before RichText adds a line break for Enter. */}
		<div className='bplg-shortcut-editor' onKeyDownCapture={onKeyDown}>
			<RichText
				tagName='div'
				allowedFormats={[]}
				disableLineBreaks
				value={content}
				onChange={value => {
					setContent(value);
					setError('');
				}}
				placeholder={__('Type an abbreviation and press Tab or Enter, e.g. h2>lorem5', 'bplugins-lorem-generator')}
			/>
		</div>

		{error && <p className='bplg-shortcut-error' role='alert'>{error}</p>}
	</div>;
};
export default Edit;
