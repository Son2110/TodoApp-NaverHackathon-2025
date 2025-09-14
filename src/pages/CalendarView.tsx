import { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import { useTaskStore } from '../store/taskStore';
import Button from '../components/Button';
import type { Task } from '../types/task';
import { formatDuration } from '../utils/taskUtils';

const CalendarView = () => {
  const { tasks, fetchTasks, loading } = useTaskStore();
  const [currentDate, setCurrentDate] = useState(dayjs());
  const [selectedDate, setSelectedDate] = useState<dayjs.Dayjs | null>(null);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // Calculate days in current month view
  const daysInMonth = currentDate.daysInMonth();
  const firstDayOfMonth = currentDate.startOf('month').day(); // 0 for Sunday
  
  // Generate calendar days
  const calendarDays = [];
  
  // Add empty cells for days before the first day of month
  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarDays.push({ day: null, date: null, isCurrentMonth: false });
  }
  
  // Add days of current month
  for (let i = 1; i <= daysInMonth; i++) {
    const date = currentDate.date(i);
    calendarDays.push({
      day: i,
      date,
      isCurrentMonth: true,
      isToday: dayjs().format('YYYY-MM-DD') === date.format('YYYY-MM-DD'),
    });
  }
  
  // Fill remaining cells to make a complete grid (6 rows * 7 days)
  const remainingDays = 42 - calendarDays.length;
  for (let i = 1; i <= remainingDays; i++) {
    calendarDays.push({ day: i, date: currentDate.add(1, 'month').date(i), isCurrentMonth: false });
  }
  
  // Group tasks by date
  const tasksByDate: Record<string, Task[]> = {};
  tasks.forEach(task => {
    const dateStr = dayjs(task.dueDate).format('YYYY-MM-DD');
    if (!tasksByDate[dateStr]) {
      tasksByDate[dateStr] = [];
    }
    tasksByDate[dateStr].push(task);
  });
  
  // Handlers
  const goToPreviousMonth = () => {
    setCurrentDate(currentDate.subtract(1, 'month'));
    setSelectedDate(null);
    setSelectedTask(null);
  };
  
  const goToNextMonth = () => {
    setCurrentDate(currentDate.add(1, 'month'));
    setSelectedDate(null);
    setSelectedTask(null);
  };
  
  const goToToday = () => {
    setCurrentDate(dayjs());
    setSelectedDate(dayjs());
  };
  
  const handleSelectDate = (date: dayjs.Dayjs | null) => {
    setSelectedDate(date);
    setSelectedTask(null);
  };
  
  const handleSelectTask = (task: Task) => {
    setSelectedTask(task);
  };
  
  // Get tasks for selected date
  const selectedDateTasks = selectedDate 
    ? tasksByDate[selectedDate.format('YYYY-MM-DD')] || [] 
    : [];
  
  // Priority colors for task indicators
  const priorityColors = {
    low: 'bg-blue-400',
    medium: 'bg-yellow-400',
    high: 'bg-orange-400',
    urgent: 'bg-red-400',
  };
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Calendar View</h1>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" onClick={goToPreviousMonth}>
            <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </Button>
          <h2 className="text-lg font-medium min-w-[140px] text-center">
            {currentDate.format('MMMM YYYY')}
          </h2>
          <Button variant="outline" size="sm" onClick={goToNextMonth}>
            <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
          </Button>
          <Button variant="primary" size="sm" onClick={goToToday}>
            Today
          </Button>
        </div>
      </div>
      
      {loading ? (
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-solid border-blue-500 border-r-transparent"></div>
          <p className="mt-2 text-gray-600">Loading calendar...</p>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Calendar Grid */}
          <div className="lg:w-2/3">
            <div className="grid grid-cols-7 gap-1 mb-1">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="py-2 text-center font-medium text-gray-500">
                  {day}
                </div>
              ))}
            </div>
            
            <div className="grid grid-cols-7 gap-1">
              {calendarDays.map((day, idx) => {
                if (!day.date) {
                  return (
                    <div 
                      key={`empty-${idx}`} 
                      className="aspect-square bg-gray-50 p-1"
                    ></div>
                  );
                }
                
                const dateStr = day.date.format('YYYY-MM-DD');
                const dayTasks = tasksByDate[dateStr] || [];
                const isSelected = selectedDate && selectedDate.format('YYYY-MM-DD') === dateStr;
                
                return (
                  <div 
                    key={dateStr}
                    className={`
                      aspect-square border relative p-1 transition-colors cursor-pointer
                      ${day.isCurrentMonth ? 'bg-white' : 'bg-gray-50 text-gray-400'} 
                      ${day.isToday ? 'border-blue-500 border-2' : 'border-gray-200'}
                      ${isSelected ? 'bg-blue-50' : ''}
                      hover:bg-gray-100
                    `}
                    onClick={() => handleSelectDate(day.date)}
                  >
                    <div className="text-right font-medium">{day.day}</div>
                    
                    {/* Task indicators */}
                    <div className="absolute bottom-1 left-1 right-1 flex flex-wrap gap-1">
                      {dayTasks.slice(0, 3).map(task => (
                        <div 
                          key={task.id} 
                          className={`h-2 rounded-full ${priorityColors[task.priority]} flex-1`}
                          title={task.title}
                        ></div>
                      ))}
                      {dayTasks.length > 3 && (
                        <div className="text-xs text-gray-500">+{dayTasks.length - 3} more</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          {/* Task Details Panel */}
          <div className="lg:w-1/3 bg-gray-50 rounded-lg p-4">
            {!selectedDate ? (
              <div className="text-center py-8 text-gray-500">
                Select a date to view tasks
              </div>
            ) : (
              <>
                <h3 className="text-lg font-medium mb-4">
                  Tasks for {selectedDate.format('MMMM D, YYYY')}
                </h3>
                
                {selectedDateTasks.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    No tasks on this date
                  </div>
                ) : selectedTask ? (
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <div className="flex justify-between items-start">
                      <h4 className="text-lg font-semibold">{selectedTask.title}</h4>
                      <span 
                        className={`
                          text-xs px-2 py-1 rounded-full 
                          ${selectedTask.priority === 'urgent' ? 'bg-red-100 text-red-800' : 
                            selectedTask.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                            selectedTask.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-blue-100 text-blue-800'}
                        `}
                      >
                        {selectedTask.priority.charAt(0).toUpperCase() + selectedTask.priority.slice(1)}
                      </span>
                    </div>
                    
                    <p className="mt-2 text-gray-600">{selectedTask.description}</p>
                    
                    <div className="mt-4 space-y-2 text-sm">
                      <div className="grid grid-cols-2">
                        <span className="font-medium">Status:</span>
                        <span className="capitalize">{selectedTask.status.replace('-', ' ')}</span>
                      </div>
                      <div className="grid grid-cols-2">
                        <span className="font-medium">Category:</span>
                        <span>{selectedTask.category}</span>
                      </div>
                      <div className="grid grid-cols-2">
                        <span className="font-medium">Due Time:</span>
                        <span>{dayjs(selectedTask.dueDate).format('h:mm A')}</span>
                      </div>
                      <div className="grid grid-cols-2">
                        <span className="font-medium">Est. Time:</span>
                        <span>{formatDuration(selectedTask.estimatedTime)}</span>
                      </div>
                      {selectedTask.status === 'completed' && selectedTask.actualTime !== undefined && (
                        <div className="grid grid-cols-2">
                          <span className="font-medium">Actual Time:</span>
                          <span>{formatDuration(selectedTask.actualTime)}</span>
                        </div>
                      )}
                    </div>
                    
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="mt-4 w-full"
                      onClick={() => setSelectedTask(null)}
                    >
                      Back to Tasks
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {selectedDateTasks.map(task => (
                      <div 
                        key={task.id}
                        className={`
                          p-3 rounded-lg border-l-4 cursor-pointer
                          ${task.status === 'completed' ? 'bg-gray-50 border-green-500' : 
                            task.priority === 'urgent' ? 'bg-white border-red-500' :
                            task.priority === 'high' ? 'bg-white border-orange-500' :
                            task.priority === 'medium' ? 'bg-white border-yellow-500' :
                            'bg-white border-blue-500'}
                          hover:bg-gray-100
                        `}
                        onClick={() => handleSelectTask(task)}
                      >
                        <div className="flex justify-between items-start">
                          <h4 className={`font-medium ${task.status === 'completed' ? 'line-through text-gray-500' : ''}`}>
                            {task.title}
                          </h4>
                          <span className="text-xs text-gray-500">
                            {dayjs(task.dueDate).format('h:mm A')}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 mt-1 truncate">
                          {task.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CalendarView;
