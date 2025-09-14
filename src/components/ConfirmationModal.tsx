import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Button from './Button';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmButtonText?: string;
  cancelButtonText?: string;
  variant?: 'danger' | 'warning' | 'info';
}

const ConfirmationModal = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmButtonText = 'Confirm',
  cancelButtonText = 'Cancel',
  variant = 'danger'
}: ConfirmationModalProps) => {
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleCloseWithAnimation = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 300);
  };

  const handleConfirm = () => {
    onConfirm();
    handleCloseWithAnimation();
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      handleCloseWithAnimation();
    }
  };

  // Styles based on variant
  const variantStyles = {
    danger: {
      header: 'bg-red-50 border-red-100',
      title: 'text-red-800',
      icon: (
        <svg className="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      ),
      confirmButtonVariant: 'danger'
    },
    warning: {
      header: 'bg-yellow-50 border-yellow-100',
      title: 'text-yellow-800',
      icon: (
        <svg className="h-6 w-6 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      ),
      confirmButtonVariant: 'warning'
    },
    info: {
      header: 'bg-blue-50 border-blue-100',
      title: 'text-blue-800',
      icon: (
        <svg className="h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      confirmButtonVariant: 'primary'
    }
  };

  const styles = variantStyles[variant];

  if (!isOpen) return null;

  return createPortal(
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4 transition-opacity ${
        isClosing ? 'opacity-0' : 'opacity-100'
      }`}
      onClick={handleBackdropClick}
    >
      <div 
        className={`w-full max-w-md transition-transform ${
          isClosing ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
        } bg-white rounded-lg shadow-xl overflow-hidden`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`flex items-center px-4 py-3 border-b ${styles.header}`}>
          {styles.icon}
          <h3 className={`ml-2 font-semibold ${styles.title}`}>{title}</h3>
        </div>
        
        <div className="p-6">
          <p className="text-gray-700">{message}</p>
          
          <div className="mt-6 flex justify-end space-x-3">
            <Button 
              variant="outline"
              onClick={handleCloseWithAnimation}
            >
              {cancelButtonText}
            </Button>
            <Button 
              variant={styles.confirmButtonVariant as any}
              onClick={handleConfirm}
            >
              {confirmButtonText}
            </Button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ConfirmationModal;