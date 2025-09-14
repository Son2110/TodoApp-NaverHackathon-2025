import { useState, useEffect} from 'react';
import Button from '../components/Button';
import TaskCard from '../components/TaskCard';
import { SampleDataLoader } from '../components/SampleDataLoader';
import { useTaskStore } from '../store/taskStore';
import { useTaskContext } from '../context/TaskContext';
import { filterTasks, sortTasks } from '../utils/taskUtils';
import type { Task, TaskFilter } from '../types/task';

const ListView = () => {
  const { 
    tasks, 
    filter,
    loading, 
    fetchTasks,
    setFilter
  } = useTaskStore();
  const { 
    openAddTaskModal, 
    openEditTaskModal,
    openDeleteConfirmationModal,
    openTaskCompletionModal
  } = useTaskContext();
  const [sortBy, setSortBy] = useState<string>('dueDate');
  const [searchText, setSearchText] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('');
  const [selectedPriority, setSelectedPriority] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(9); // 9 items per page (3x3 grid)

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleEditTask = (task: Task) => {
    openEditTaskModal(task);
  };

  const handleDeleteTask = async (id: number) => {
    const task = tasks.find(t => t.id === id);
    if (task) {
      openDeleteConfirmationModal(task);
    }
  };

  const handleCompleteTask = (id: number) => {
    const task = tasks.find(t => t.id === id);
    if (task) {
      openTaskCompletionModal(task);
    }
  };

  const handleFilterChange = () => {
    const newFilter: TaskFilter = {
      status: selectedStatus ? selectedStatus as Task['status'] : undefined,
      priority: selectedPriority ? selectedPriority as Task['priority'] : undefined,
      category: selectedCategory || undefined,
      search: searchText || undefined
    };
    
    setFilter(newFilter);
  };

  const handleClearFilters = () => {
    setSelectedStatus('');
    setSelectedPriority('');
    setSelectedCategory('');
    setSearchText('');
    setFilter({});
  };

  // Apply filters and sorting
  const filteredTasks = filterTasks(tasks, {
    ...filter,
    search: filter.search
  });
  const sortedTasks = sortTasks(filteredTasks, sortBy);

  // Pagination calculations
  const totalTasks = sortedTasks.length;
  const totalPages = Math.ceil(totalTasks / itemsPerPage);
  
  // Reset to first page when filters, sorting or total tasks changes
  useEffect(() => {
    setCurrentPage(1);
  }, [filter, sortBy, totalTasks]);

  // Get paginated tasks
  const paginatedTasks = sortedTasks.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  
  // Handle page changes
  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    // Scroll to top of task list
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Get unique categories for filter dropdown
  const categories = [...new Set(tasks.map(task => task.category))];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Task List</h1>
        <Button 
          onClick={() => openAddTaskModal()}
        >
          Create New Task
        </Button>
      </div>

      {/* Filters */}
      <div className="bg-gray-50 p-4 rounded-lg mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-4">
          <div>
            <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
              Search Titles
            </label>
            <input
              id="search"
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleFilterChange();
                }
              }}
              className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Search task titles..."
            />
          </div>
          
          <div>
            <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              id="status"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="overdue">Overdue</option>
            </select>
          </div>
          
          <div>
            <label htmlFor="priority" className="block text-sm font-medium text-gray-700 mb-1">
              Priority
            </label>
            <select
              id="priority"
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Priorities</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>
          </div>
          
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <select
              id="category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label htmlFor="sortBy" className="block text-sm font-medium text-gray-700 mb-1">
              Sort By
            </label>
            <select
              id="sortBy"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="dueDate">Due Date</option>
              <option value="priority">Priority</option>
              <option value="title">Title</option>
            </select>
          </div>
        </div>
        
        <div className="flex justify-end gap-2">
          <Button variant="outline" size="sm" onClick={handleClearFilters}>
            Clear Filters
          </Button>
          <Button variant="primary" size="sm" onClick={handleFilterChange}>
            Apply Filters
          </Button>
        </div>
      </div>

      {/* Task List */}
      <div>
        {loading ? (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-solid border-blue-500 border-r-transparent"></div>
            <p className="mt-2 text-gray-600">Loading tasks...</p>
          </div>
        ) : sortedTasks.length === 0 ? (
          <div className="text-center py-16 bg-gray-50 rounded-lg">
            <p className="text-gray-500 text-lg">No tasks found</p>
            {Object.keys(filter).length > 0 && (
              <p className="text-sm text-gray-400 mt-2">Try clearing some filters</p>
            )}
            {tasks.length === 0 && Object.keys(filter).length === 0 && (
              <>
                <Button 
                  variant="primary" 
                  className="mt-4" 
                  onClick={() => openAddTaskModal()}
                >
                  Create Your First Task
                </Button>
                <div className="mt-8">
                  <SampleDataLoader />
                </div>
              </>
            )}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {paginatedTasks.map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={handleEditTask}
                  onDelete={handleDeleteTask}
                  onComplete={handleCompleteTask}
                />
              ))}
            </div>
            
            {/* Pagination Controls */}
            {totalTasks > 0 && (
              <div className="mt-8">
                {/* Task count information */}
                <div className="text-center text-sm text-gray-600 mb-3">
                  Showing {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, totalTasks)} of {totalTasks} tasks
                </div>
                
                {totalPages > 1 && (
                  <div className="flex justify-center items-center space-x-2">
                    {/* Previous button */}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      aria-label="Previous page"
                      className="px-2"
                    >
                      <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                        <path fillRule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/>
                      </svg>
                    </Button>
                    
                    {/* Page numbers */}
                    <div className="flex space-x-1">
                      {/* First page button */}
                      <Button
                        variant={currentPage === 1 ? "primary" : "outline"}
                        size="sm"
                        onClick={() => handlePageChange(1)}
                        className="min-w-[36px] font-medium"
                      >
                        1
                      </Button>
                      
                      {/* Ellipsis for pages between first and current - 1 */}
                      {currentPage > 3 && (
                        <span className="px-3 py-1.5 text-gray-500">...</span>
                      )}
                      
                      {/* Page before current (if not first or last page) */}
                      {currentPage > 2 && currentPage < totalPages && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handlePageChange(currentPage - 1)}
                          className="min-w-[36px] font-medium"
                        >
                          {currentPage - 1}
                        </Button>
                      )}
                      
                      {/* Current page (if not first or last page) */}
                      {currentPage !== 1 && currentPage !== totalPages && (
                        <Button
                          variant="primary"
                          size="sm"
                          className="min-w-[36px] font-medium"
                        >
                          {currentPage}
                        </Button>
                      )}
                      
                      {/* Page after current (if not first or last page) */}
                      {currentPage < totalPages - 1 && currentPage > 1 && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handlePageChange(currentPage + 1)}
                          className="min-w-[36px] font-medium"
                        >
                          {currentPage + 1}
                        </Button>
                      )}
                      
                      {/* Ellipsis for pages between current + 1 and last */}
                      {currentPage < totalPages - 2 && (
                        <span className="px-3 py-1.5 text-gray-500">...</span>
                      )}
                      
                      {/* Last page button (if more than one page) */}
                      {totalPages > 1 && (
                        <Button
                          variant={currentPage === totalPages ? "primary" : "outline"}
                          size="sm"
                          onClick={() => handlePageChange(totalPages)}
                          className="min-w-[36px] font-medium"
                        >
                          {totalPages}
                        </Button>
                      )}
                    </div>
                    
                    {/* Next button */}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      aria-label="Next page"
                      className="px-2"
                    >
                      <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                        <path fillRule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/>
                      </svg>
                    </Button>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ListView;
