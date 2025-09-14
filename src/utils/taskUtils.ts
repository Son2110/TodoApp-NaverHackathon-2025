import dayjs from 'dayjs';
import type { Task } from '../types/task';

// Date formatting
export const formatDate = (date: Date): string => {
  return dayjs(date).format('MMM D, YYYY');
};

export const formatDateTime = (date: Date): string => {
  return dayjs(date).format('MMM D, YYYY h:mm A');
};

export const formatTimeLeft = (dueDate: Date): string => {
  const now = dayjs();
  const due = dayjs(dueDate);
  
  if (now.isAfter(due)) {
    return 'Overdue';
  }
  
  const days = due.diff(now, 'day');
  const hours = due.diff(now, 'hour') % 24;
  
  if (days > 0) {
    return `${days}d ${hours}h left`;
  }
  
  const minutes = due.diff(now, 'minute') % 60;
  return hours > 0 ? `${hours}h ${minutes}m left` : `${minutes}m left`;
};

// Time formatting
export const formatDuration = (minutes: number): string => {
  if (minutes < 60) {
    return `${minutes}m`;
  }
  
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  
  if (remainingMinutes === 0) {
    return `${hours}h`;
  }
  
  return `${hours}h ${remainingMinutes}m`;
};

// Task filtering
export const filterTasks = (tasks: Task[], filter: Record<string, any>): Task[] => {
  return tasks.filter(task => {
    // Filter by status
    if (filter.status && task.status !== filter.status) {
      return false;
    }
    
    // Filter by priority
    if (filter.priority && task.priority !== filter.priority) {
      return false;
    }
    
    // Filter by category
    if (filter.category && task.category !== filter.category) {
      return false;
    }
    
    // Filter by date range
    if (filter.startDate && dayjs(task.dueDate).isBefore(filter.startDate)) {
      return false;
    }
    
    if (filter.endDate && dayjs(task.dueDate).isAfter(filter.endDate)) {
      return false;
    }
    
    // Filter by search text (only in title)
    if (filter.search) {
      const searchLower = filter.search.toLowerCase();
      const inTitle = task.title.toLowerCase().includes(searchLower);
      
      if (!inTitle) {
        return false;
      }
    }
    
    return true;
  });
};

// Sort tasks by different criteria
export const sortTasks = (tasks: Task[], sortBy: string): Task[] => {
  return [...tasks].sort((a, b) => {
    switch (sortBy) {
      case 'dueDate':
        return dayjs(a.dueDate).diff(dayjs(b.dueDate));
      case 'priority':
        const priorityOrder = { urgent: 0, high: 1, medium: 2, low: 3 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      case 'title':
        return a.title.localeCompare(b.title);
      default:
        return 0;
    }
  });
};

// Calculate productivity score
export const calculateProductivityScore = (tasks: Task[]): number => {
  if (tasks.length === 0) return 100;
  
  const completedTasks = tasks.filter(task => task.status === 'completed');
  const completionRate = completedTasks.length / tasks.length;
  
  const timeEfficiency = completedTasks.reduce((acc, task) => {
    if (task.actualTime === undefined || task.estimatedTime === 0) return acc;
    const taskEfficiency = task.estimatedTime / task.actualTime;
    return acc + (taskEfficiency > 1 ? 1 : taskEfficiency);
  }, 0) / (completedTasks.length || 1);
  
  return Math.round((completionRate * 0.6 + timeEfficiency * 0.4) * 100);
};

// Determine if a task is due soon (within 24 hours)
export const isTaskDueSoon = (task: Task): boolean => {
  if (task.status === 'completed') return false;
  
  const now = dayjs();
  const due = dayjs(task.dueDate);
  const hoursDiff = due.diff(now, 'hour');
  
  return hoursDiff >= 0 && hoursDiff <= 24;
};

// Determine if a task is overdue
export const isTaskOverdue = (task: Task): boolean => {
  if (task.status === 'completed') return false;
  
  const now = dayjs();
  const due = dayjs(task.dueDate);
  
  return now.isAfter(due);
};

// Calculate procrastination index based on how close to the deadline tasks are completed
export const calculateProcrastinationIndex = (tasks: Task[]): number => {
  const completedTasks = tasks.filter(
    task => task.status === 'completed' && task.completedAt
  );
  
  if (completedTasks.length === 0) return 0;
  
  return completedTasks.reduce((acc, task) => {
    if (!task.completedAt) return acc;
    
    const due = dayjs(task.dueDate);
    const completed = dayjs(task.completedAt);
    const created = dayjs(task.createdAt);
    
    // Total available time in hours
    const totalTime = due.diff(created, 'hour');
    
    // Time taken to complete in hours
    const timeTaken = completed.diff(created, 'hour');
    
    // Ratio of completion time to total time (closer to 1 means completed near deadline)
    const ratio = totalTime === 0 ? 0 : timeTaken / totalTime;
    
    return acc + ratio;
  }, 0) / completedTasks.length * 100;
};
