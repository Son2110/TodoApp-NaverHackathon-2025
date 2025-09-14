import { useTaskContext } from '../context/TaskContext';

const FloatingActionButton = () => {
  const { openAddTaskModal } = useTaskContext();

  return (
    <button
      className="fixed bottom-6 right-6 z-30 flex items-center justify-center w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
      onClick={openAddTaskModal}
      aria-label="Add task"
      title="Add new task"
    >
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
      </svg>
    </button>
  );
};

export default FloatingActionButton;