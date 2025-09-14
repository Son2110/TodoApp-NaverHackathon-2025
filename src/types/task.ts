export interface Task {
  id?: number;
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed' | 'overdue';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  dueDate: Date;
  category: string;
  createdAt: Date;
  estimatedTime: number; // in minutes
  actualTime?: number; // in minutes
  completedAt?: Date;
  tags?: string[];
}

export type TaskView = 'list' | 'calendar' | 'analytics';

export interface TaskFilter {
  status?: Task['status'];
  priority?: Task['priority'];
  category?: string;
  search?: string;
  startDate?: Date;
  endDate?: Date;
}
