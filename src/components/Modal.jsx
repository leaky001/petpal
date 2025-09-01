import React from 'react';

const Modal = ({ children, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
      <div className="bg-white dark:bg-dark p-6 rounded-xl max-w-lg w-full relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-xl font-bold text-red-500"
        >
          ×
        </button>
        {children}
      </div>
    </div>
  );
};

export default Modal;
