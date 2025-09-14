import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Button from './Button';

interface TaskCompletionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: (actualTime: number) => void;
  taskTitle: string;
  estimatedTime: number;
}

const TaskCompletionModal = ({
  isOpen,
  onClose,
  onComplete,
  taskTitle,
  estimatedTime
}: TaskCompletionModalProps) => {
  const [isClosing, setIsClosing] = useState(false);
  const [actualTime, setActualTime] = useState(estimatedTime.toString());
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      // Reset form when opening
      setActualTime(estimatedTime.toString());
      setError(null);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, estimatedTime]);

  const handleCloseWithAnimation = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 300);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const timeValue = parseInt(actualTime);
    
    if (isNaN(timeValue) || timeValue <= 0) {
      setError('Please enter a valid positive number');
      return;
    }
    
    onComplete(timeValue);
    handleCloseWithAnimation();
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      handleCloseWithAnimation();
    }
  };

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
        <div className="flex items-center px-4 py-3 border-b bg-green-50 border-green-100">
          <svg className="h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="ml-2 font-semibold text-green-800">Complete Task</h3>
        </div>
        
        <div className="p-6">
          <h4 className="font-medium mb-4 text-gray-900">
            "{taskTitle}"
          </h4>
          
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="actualTime" className="block text-sm font-medium text-gray-700 mb-1">
                How many minutes did it take to complete this task?
              </label>
              <div className="mt-1 flex items-stretch rounded-md shadow-sm">
                <input
                  type="number"
                  id="actualTime"
                  className={`block w-full h-10 px-3 py-2 border ${
                    error ? 'border-red-300' : 'border-gray-300'
                  } rounded-l-md focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
                  placeholder="Enter time"
                  value={actualTime}
                  onChange={(e) => {
                    setActualTime(e.target.value);
                    setError(null);
                  }}
                  min="1"
                  required
                />
                <span className="inline-flex items-center px-3 rounded-r-md border border-l-0 border-gray-300 bg-gray-50 text-gray-500 text-sm h-10">
                  minutes
                </span>
              </div>
              {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
              <p className="mt-2 text-sm text-gray-500">
                Estimated time: {estimatedTime} minutes
              </p>
            </div>
            
            <div className="mt-6 flex justify-end space-x-3">
              <Button 
                variant="outline"
                type="button"
                onClick={handleCloseWithAnimation}
              >
                Cancel
              </Button>
              <Button 
                variant="primary"
                type="submit"
              >
                Mark as Completed
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default TaskCompletionModal;