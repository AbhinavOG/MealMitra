import { Slot } from '@radix-ui/react-slot';
import * as React from 'react';

const Modal = ({ className, children, isOpen = true, onRequestClose, ...props }) => {
  const handleClose = () => {
    if (onRequestClose) onRequestClose();
  };

  const classes = `fixed inset-0 z-50 hidden items-center justify-center ${className}`;

  if (!isOpen) return null;

  return (
    <div
      className={classes}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="bg-light-surface border border-light-outline-variant rounded-lg p-6 w-full max-w-sm transform transition-surface-enter sm:max-w-md"
        role="document"
      >
        {children}
        <button
          type="button"
          className="absolute top-2 right-2 rounded-md p-1 text-light-on-surface-variant hover:text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          onClick={handleClose}
          aria-label="Close modal"
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            cancel
          </span>
        </button>
      </div>
    </div>
  );
};

Modal.displayName = 'Modal';

export { Modal };
export default Modal;