import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import TaskForm from './TaskForm';
import type { Task } from '../types/task';
import { useTaskStore } from '../store/taskStore';
import { useNotification } from '../context/NotificationContext';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  taskToEdit?: Task | null;
}

const TaskModal = ({ isOpen, onClose, taskToEdit }: TaskModalProps) => {
  const { addTask, updateTask } = useTaskStore();
  const { showNotification } = useNotification();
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

  const handleSubmit = (taskData: Omit<Task, 'id' | 'createdAt'>) => {
    if (taskToEdit?.id) {
      updateTask(taskToEdit.id, taskData);
      showNotification(`Task "${taskData.title}" was successfully updated`, 'success');
    } else {
      addTask(taskData);
      showNotification(`Task "${taskData.title}" was successfully created`, 'success');
    }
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
        className={`w-full max-w-3xl max-h-[90vh] overflow-auto transition-transform ${
          isClosing ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <TaskForm
          onSubmit={handleSubmit}
          onCancel={handleCloseWithAnimation}
          initialData={taskToEdit || undefined}
          isEditing={!!taskToEdit}
        />
      </div>
    </div>,
    document.body
  );
};

export default TaskModal;