/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { useBlockProps } from '@wordpress/block-editor';

/**
 * The save function defines the way in which the different attributes should
 * be combined into the final markup, which will be displayed on the frontend.
 *
 * @param {Object} props Block props.
 * @return {WPElement} Element to render.
 */
export default function save({ attributes }) {
	const {
		buttonText,
		buttonColor,
		buttonTextColor,
		modalTitle,
		modalContent,
		modalWidth,
		uniqueId,
	} = attributes;

	const blockProps = useBlockProps.save();

	return (
		<div {...blockProps}>
			{/* Button */}
			<div className="modal-block-button-container">
				<button
					className="modal-block-button"
					data-modal-target={uniqueId}
					style={{
						backgroundColor: buttonColor,
						color: buttonTextColor,
					}}
				>
					{buttonText}
				</button>
			</div>

			{/* Modal */}
			<div
				id={uniqueId}
				className="modal-block-modal"
				style={{ display: 'none' }}
				aria-hidden="true"
			>
				<div
					className="modal-block-modal-content"
					style={{ maxWidth: modalWidth }}
				>
					<div className="modal-block-modal-header">
						<h3 className="modal-block-modal-title">{modalTitle}</h3>
						<button
							className="modal-block-close-button"
							aria-label={__('Close modal', 'modal-block')}
						>
							&times;
						</button>
					</div>
					<div
						className="modal-block-modal-body"
						dangerouslySetInnerHTML={{ __html: modalContent }}
					></div>
				</div>
				<div className="modal-block-modal-overlay"></div>
			</div>
		</div>
	);
}