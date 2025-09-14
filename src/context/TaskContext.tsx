import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import TaskModal from '../components/TaskModal';
import ConfirmationModal from '../components/ConfirmationModal';
import TaskCompletionModal from '../components/TaskCompletionModal';
import { useTaskStore } from '../store/taskStore';
import { useNotification } from './NotificationContext';
import type { Task } from '../types/task';

interface TaskContextType {
  openAddTaskModal: () => void;
  openEditTaskModal: (task: Task) => void;
  openDeleteConfirmationModal: (task: Task) => void;
  openTaskCompletionModal: (task: Task) => void;
  closeTaskModal: () => void;
  closeConfirmationModal: () => void;
  closeCompletionModal: () => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const useTaskContext = (): TaskContextType => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTaskContext must be used within a TaskProvider');
  }
  return context;
};

interface TaskProviderProps {
  children: ReactNode;
}

export const TaskProvider = ({ children }: TaskProviderProps) => {
  const { deleteTask, completeTask } = useTaskStore();
  const { showNotification } = useNotification();
  
  // Task form modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);
  
  // Delete confirmation modal state
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);
  
  // Task completion modal state
  const [isCompletionModalOpen, setIsCompletionModalOpen] = useState(false);
  const [taskToComplete, setTaskToComplete] = useState<Task | null>(null);

  // Task form modal methods
  const openAddTaskModal = () => {
    setTaskToEdit(null);
    setIsModalOpen(true);
  };

  const openEditTaskModal = (task: Task) => {
    setTaskToEdit(task);
    setIsModalOpen(true);
  };

  const closeTaskModal = () => {
    setIsModalOpen(false);
    setTaskToEdit(null);
  };
  
  // Delete confirmation modal methods
  const openDeleteConfirmationModal = (task: Task) => {
    setTaskToDelete(task);
    setIsDeleteModalOpen(true);
  };
  
  const closeConfirmationModal = () => {
    setIsDeleteModalOpen(false);
    setTaskToDelete(null);
  };
  
  const handleConfirmDelete = async () => {
    if (taskToDelete?.id) {
      await deleteTask(taskToDelete.id);
      showNotification(`Task "${taskToDelete.title}" was successfully deleted`, 'info');
    }
  };
  
  // Task completion modal methods
  const openTaskCompletionModal = (task: Task) => {
    setTaskToComplete(task);
    setIsCompletionModalOpen(true);
  };
  
  const closeCompletionModal = () => {
    setIsCompletionModalOpen(false);
    setTaskToComplete(null);
  };
  
  const handleCompleteTask = (actualTime: number) => {
    if (taskToComplete?.id) {
      completeTask(taskToComplete.id, actualTime);
      showNotification(`Task "${taskToComplete.title}" was marked as completed`, 'success');
    }
  };

  const value = {
    openAddTaskModal,
    openEditTaskModal,
    openDeleteConfirmationModal,
    openTaskCompletionModal,
    closeTaskModal,
    closeConfirmationModal,
    closeCompletionModal,
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
      <TaskModal 
        isOpen={isModalOpen} 
        onClose={closeTaskModal} 
        taskToEdit={taskToEdit}
      />
      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={closeConfirmationModal}
        onConfirm={handleConfirmDelete}
        title="Delete Task"
        message={`Are you sure you want to delete "${taskToDelete?.title || 'this task'}"? This action cannot be undone.`}
        confirmButtonText="Delete"
        cancelButtonText="Cancel"
        variant="danger"
      />
      <TaskCompletionModal
        isOpen={isCompletionModalOpen}
        onClose={closeCompletionModal}
        onComplete={handleCompleteTask}
        taskTitle={taskToComplete?.title || ''}
        estimatedTime={taskToComplete?.estimatedTime || 0}
      />
    </TaskContext.Provider>
  );
};