
import { formatDate, formatTimeLeft, formatDuration } from '../utils/taskUtils';
import type { Task } from '../types/task';
import Button from './Button';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
  onComplete: (id: number) => void;
}

const TaskCard = ({ task, onEdit, onDelete, onComplete }: TaskCardProps) => {
  const isCompleted = task.status === 'completed';
  const isOverdue = !isCompleted && new Date() > task.dueDate;
  
  const priorityColors = {
    low: 'bg-blue-100 text-blue-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-orange-100 text-orange-800',
    urgent: 'bg-red-100 text-red-800',
  };
  
  const statusColors = {
    'pending': 'bg-gray-100 text-gray-800',
    'in-progress': 'bg-purple-100 text-purple-800',
    'completed': 'bg-green-100 text-green-800',
    'overdue': 'bg-red-100 text-red-800',
  };

  return (
    <div className={`
      border rounded-lg p-4 mb-4 shadow-sm transition-all
      ${isCompleted ? 'bg-green-50 border-green-100' : isOverdue ? 'bg-red-50 border-red-100' : 'bg-white border-gray-200'}
    `}>
      <div className="flex justify-between items-start mb-2">
        <h3 className={`text-lg font-semibold ${isCompleted ? 'line-through text-gray-500' : ''}`}>
          {task.title}
        </h3>
        <div className="flex space-x-2">
          <span className={`text-xs px-2 py-1 rounded-full ${priorityColors[task.priority]}`}>
            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
          </span>
          <span className={`text-xs px-2 py-1 rounded-full ${statusColors[task.status]}`}>
            {task.status.replace('-', ' ').replace(/\b\w/g, c => c.toUpperCase())}
          </span>
        </div>
      </div>
      
      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{task.description}</p>
      
      <div className="grid grid-cols-2 gap-2 mb-3 text-xs text-gray-500">
        <div>
          <span className="font-medium">Due:</span> {formatDate(task.dueDate)}
        </div>
        <div>
          <span className="font-medium">Est. Time:</span> {formatDuration(task.estimatedTime)}
        </div>
        <div>
          <span className="font-medium">Category:</span> {task.category}
        </div>
        {!isCompleted && (
          <div className={isOverdue ? 'text-red-500 font-medium' : ''}>
            {formatTimeLeft(task.dueDate)}
          </div>
        )}
        {isCompleted && task.actualTime && (
          <div>
            <span className="font-medium">Actual Time:</span> {formatDuration(task.actualTime)}
          </div>
        )}
      </div>

      <div className="flex justify-end space-x-2 mt-2">
        {!isCompleted && (
          <Button 
            variant="primary" 
            size="sm"
            onClick={() => onComplete(task.id!)}
          >
            Complete
          </Button>
        )}
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => onEdit(task)}
        >
          Edit
        </Button>
        <Button 
          variant="danger" 
          size="sm"
          onClick={() => onDelete(task.id!)}
        >
          Delete
        </Button>
      </div>
    </div>
  );
};

export default TaskCard;
