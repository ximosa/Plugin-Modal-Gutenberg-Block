/**
 * Frontend JavaScript for Modal Block.
 * 
 * Handles opening and closing modals, keyboard events, and form compatibility.
 */
document.addEventListener('DOMContentLoaded', function() {
    // Find all modal buttons
    const modalButtons = document.querySelectorAll('.modal-block-button');
    
    // Add click event to each button
    modalButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get the modal ID from the button's data attribute
            const modalId = this.getAttribute('data-modal-target');
            const modal = document.getElementById(modalId);
            
            if (modal) {
                // Show the modal
                modal.style.display = 'flex';
                modal.setAttribute('aria-hidden', 'false');
                
                // Prevent body scrolling
                document.body.style.overflow = 'hidden';
                
                // Focus the first focusable element in the modal
                focusFirstElement(modal);
                
                // Initialize any form elements that might need it
                initializeFormElements(modal);
            }
        });
    });
    
    // Find all close buttons
    const closeButtons = document.querySelectorAll('.modal-block-close-button');
    
    // Add click event to each close button
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Find the parent modal
            const modal = this.closest('.modal-block-modal');
            
            if (modal) {
                closeModal(modal);
            }
        });
    });
    
    // Add click event to modal overlays
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal-block-modal-overlay')) {
            const modal = e.target.closest('.modal-block-modal');
            
            if (modal) {
                closeModal(modal);
            }
        }
    });
    
    // Add keyboard event for Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            // Find any open modals
            const openModals = document.querySelectorAll('.modal-block-modal[style*="display: flex"]');
            
            if (openModals.length > 0) {
                // Close the last opened modal (in case of nested modals)
                closeModal(openModals[openModals.length - 1]);
            }
        }
    });
    
    /**
     * Close a modal.
     * 
     * @param {HTMLElement} modal The modal element to close.
     */
    function closeModal(modal) {
        modal.style.display = 'none';
        modal.setAttribute('aria-hidden', 'true');
        
        // Restore body scrolling
        document.body.style.overflow = '';
    }
    
    /**
     * Focus the first focusable element in the modal.
     * 
     * @param {HTMLElement} modal The modal element.
     */
    function focusFirstElement(modal) {
        // Find all focusable elements
        const focusableElements = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        
        if (focusableElements.length > 0) {
            // Focus the first element
            focusableElements[0].focus();
        }
    }
    
    /**
     * Initialize any form elements that might need it.
     * 
     * @param {HTMLElement} modal The modal element.
     */
    function initializeFormElements(modal) {
        // Trigger a window resize event to help some form plugins initialize correctly
        window.dispatchEvent(new Event('resize'));
        
        // Contact Form 7 specific initialization
        if (typeof wpcf7 !== 'undefined') {
            const cf7Forms = modal.querySelectorAll('.wpcf7-form');
            
            if (cf7Forms.length > 0 && typeof wpcf7.initForm === 'function') {
                cf7Forms.forEach(form => {
                    wpcf7.initForm(form);
                });
            }
        }
        
        // Gravity Forms specific initialization
        if (typeof gform !== 'undefined' && typeof gform.initializeOnLoad === 'function') {
            gform.initializeOnLoad();
        }
        
        // WPForms specific initialization
        if (typeof wpforms !== 'undefined' && typeof wpforms.ready === 'function') {
            wpforms.ready();
        }
    }
});