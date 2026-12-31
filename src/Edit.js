import { RichText, store as blockEditorStore, useBlockProps } from '@wordpress/block-editor';
import { Button, ToggleControl } from '@wordpress/components';
import { useDispatch, useSelect } from '@wordpress/data';
import { useRef, useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { create } from '@wordpress/rich-text';

import { generateBlocks } from './utils/generateBlocks';
import { closeIcon } from './utils/icons';

const Edit = ({ attributes, setAttributes, clientId }) => {
	const { isBlockReplace } = attributes;
	const [content, setContent] = useState('');
	const [isTooBig, setIsTooBig] = useState(false);
	const lastInserted = useRef(null);
	const { getBlockIndex, getBlockRootClientId } = useSelect(blockEditorStore);
	const { insertBlocks, removeBlock, replaceBlock } = useDispatch(blockEditorStore);

	const onKeyDown = e => {
		// 229 is a key press that an input method (Japanese, Chinese ...) is still using.
		const isComposing = e.nativeEvent.isComposing || 229 === e.keyCode;

		if (!['Tab', 'Enter'].includes(e.key) || e.shiftKey || e.ctrlKey || e.metaKey || e.altKey || isComposing) {
			return;
		}

		const blocks = generateBlocks(create({ html: content }).text);

		// Nothing to generate: the key does what it always does in the editor.
		if (blocks && !blocks.length) {
			return;
		}

		e.preventDefault();

		if (!blocks) {
			setIsTooBig(true);
			return;
		}

		if (isBlockReplace) {
			replaceBlock(clientId, blocks);
			return;
		}

		// After this block, or after the blocks it made before, so they stay in the order they were typed.
		const rootClientId = getBlockRootClientId(clientId);
		const lastIndex = getBlockRootClientId(lastInserted.current) === rootClientId ? getBlockIndex(lastInserted.current) : -1;

		insertBlocks(blocks, Math.max(getBlockIndex(clientId), lastIndex) + 1, rootClientId, false);
		lastInserted.current = blocks[blocks.length - 1].clientId;
		setContent('');
	};

	return <div {...useBlockProps()}>
		<div className='bplg-shortcut-bar'>
			<Button className='bplg-shortcut-remove' icon={closeIcon} iconSize={16} size='small' label={__('Remove block', 'bplugins-lorem-generator')} onClick={() => removeBlock(clientId)} />
		</div>

		<div className='bplg-shortcut-replace'>
			<ToggleControl __nextHasNoMarginBottom label={__('Replace block on Tab/Enter', 'bplugins-lorem-generator')} checked={isBlockReplace} onChange={value => setAttributes({ isBlockReplace: value })} help={isBlockReplace ? __('When enabled, pressing Tab/Enter with abbreviation will replace this block.', 'bplugins-lorem-generator') : __('When disabled, new blocks will be inserted after this block.', 'bplugins-lorem-generator')} />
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
					setIsTooBig(false);
				}}
				placeholder={__('Type an abbreviation and press Tab or Enter, e.g. h2>lorem5', 'bplugins-lorem-generator')}
			/>
		</div>

		{isTooBig && <p className='bplg-shortcut-error' role='alert'>{__('This would create too much content at once. Use up to 500 elements and 50,000 words.', 'bplugins-lorem-generator')}</p>}
	</div>;
};
export default Edit;
