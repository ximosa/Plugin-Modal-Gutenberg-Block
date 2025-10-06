/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	InspectorControls,
	RichText,
	BlockControls,
} from '@wordpress/block-editor';
import {
	PanelBody,
	TextControl,
	ColorPalette,
	Button,
	Modal,
	ToggleControl,
	TextareaControl,
} from '@wordpress/components';
import { useState, useEffect } from '@wordpress/element';

/**
 * Editor styles
 */
import './editor.css';

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @param {Object}   props               Block props.
 * @param {Object}   props.attributes    Block attributes.
 * @param {Function} props.setAttributes Function to set block attributes.
 * @return {WPElement} Element to render.
 */
export default function Edit({ attributes, setAttributes }) {
	const {
		buttonText,
		buttonColor,
		buttonTextColor,
		modalTitle,
		modalContent,
		modalWidth,
		uniqueId,
	} = attributes;

	// State for modal visibility in editor
	const [isOpen, setIsOpen] = useState(false);
	const openModal = () => setIsOpen(true);
	const closeModal = () => setIsOpen(false);

	// Generate a unique ID for the modal if one doesn't exist
	useEffect(() => {
		if (!uniqueId) {
			setAttributes({ uniqueId: 'modal-' + Math.random().toString(36).substr(2, 9) });
		}
	}, [uniqueId, setAttributes]);

	// Block props
	const blockProps = useBlockProps();

	return (
		<div {...blockProps}>
			{/* Block Controls */}
			<BlockControls />

			{/* Inspector Controls */}
			<InspectorControls>
				<PanelBody title={__('Button Settings', 'modal-block')}>
					<TextControl
						label={__('Button Text', 'modal-block')}
						value={buttonText}
						onChange={(value) => setAttributes({ buttonText: value })}
					/>
					<div>
						<p>{__('Button Color', 'modal-block')}</p>
						<ColorPalette
							value={buttonColor}
							onChange={(color) => setAttributes({ buttonColor: color })}
						/>
					</div>
					<div>
						<p>{__('Button Text Color', 'modal-block')}</p>
						<ColorPalette
							value={buttonTextColor}
							onChange={(color) => setAttributes({ buttonTextColor: color })}
						/>
					</div>
				</PanelBody>

				<PanelBody title={__('Modal Settings', 'modal-block')}>
					<TextControl
						label={__('Modal Title', 'modal-block')}
						value={modalTitle}
						onChange={(value) => setAttributes({ modalTitle: value })}
					/>
					<TextareaControl
						label={__('Modal Content', 'modal-block')}
						help={__('You can use shortcodes here. They will be processed on the frontend.', 'modal-block')}
						value={modalContent}
						onChange={(value) => setAttributes({ modalContent: value })}
					/>
					<TextControl
						label={__('Modal Width', 'modal-block')}
						value={modalWidth}
						onChange={(value) => setAttributes({ modalWidth: value })}
						help={__('Enter a value with units, e.g., 600px, 80%, etc.', 'modal-block')}
					/>
				</PanelBody>
			</InspectorControls>

			{/* Button Preview */}
			<div className="modal-block-button-container">
				<button
					className="modal-block-button"
					onClick={openModal}
					style={{
						backgroundColor: buttonColor,
						color: buttonTextColor,
					}}
				>
					{buttonText}
				</button>
			</div>

			{/* Modal Preview (only in editor) */}
			{isOpen && (
				<Modal
					title={modalTitle}
					onRequestClose={closeModal}
					className="modal-block-modal-preview"
					style={{ maxWidth: modalWidth }}
				>
					<div className="modal-block-modal-content">
						<p>{__('Modal Content Preview:', 'modal-block')}</p>
						<div className="modal-block-content-preview">
							{modalContent}
							<p className="modal-block-shortcode-notice">
								{__('Note: Shortcodes will be processed on the frontend.', 'modal-block')}
							</p>
						</div>
					</div>
					<div className="modal-block-modal-footer">
						<Button isPrimary onClick={closeModal}>
							{__('Close', 'modal-block')}
						</Button>
					</div>
				</Modal>
			)}
		</div>
	);
}