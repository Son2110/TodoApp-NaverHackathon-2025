import { create } from 'zustand';
import type { Task, TaskFilter, TaskView } from '../types/task';
import { db } from '../db/db';

interface TaskState {
  tasks: Task[];
  currentView: TaskView;
  filter: TaskFilter;
  loading: boolean;
  error: string | null;

  // Actions
  fetchTasks: () => Promise<void>;
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => Promise<void>;
  updateTask: (id: number, taskData: Partial<Task>) => Promise<void>;
  deleteTask: (id: number) => Promise<void>;
  completeTask: (id: number, actualTime: number) => Promise<void>;
  setView: (view: TaskView) => void;
  setFilter: (filter: TaskFilter) => void;
}

export const useTaskStore = create<TaskState>((set) => ({
  tasks: [],
  currentView: 'list',
  filter: {},
  loading: false,
  error: null,

  fetchTasks: async () => {
    set({ loading: true, error: null });
    try {
      const tasks = await db.tasks.toArray();
      set({ tasks, loading: false });
    } catch (error) {
      set({ error: (error as Error).message, loading: false });
    }
  },

  addTask: async (taskData) => {
    set({ loading: true, error: null });
    try {
      const task: Task = {
        ...taskData,
        createdAt: new Date(),
      };
      const id = await db.tasks.add(task);
      const newTask = { ...task, id };
      set(state => ({ 
        tasks: [...state.tasks, newTask],
        loading: false
      }));
    } catch (error) {
      set({ error: (error as Error).message, loading: false });
    }
  },

  updateTask: async (id, taskData) => {
    set({ loading: true, error: null });
    try {
      await db.tasks.update(id, taskData);
      set(state => ({ 
        tasks: state.tasks.map(task => 
          task.id === id ? { ...task, ...taskData } : task
        ),
        loading: false
      }));
    } catch (error) {
      set({ error: (error as Error).message, loading: false });
    }
  },

  deleteTask: async (id) => {
    set({ loading: true, error: null });
    try {
      await db.tasks.delete(id);
      set(state => ({ 
        tasks: state.tasks.filter(task => task.id !== id),
        loading: false
      }));
    } catch (error) {
      set({ error: (error as Error).message, loading: false });
    }
  },

  completeTask: async (id, actualTime) => {
    set({ loading: true, error: null });
    try {
      const now = new Date();
      await db.tasks.update(id, { 
        status: 'completed', 
        completedAt: now,
        actualTime 
      });
      
      set(state => ({ 
        tasks: state.tasks.map(task => 
          task.id === id ? { 
            ...task, 
            status: 'completed',
            completedAt: now,
            actualTime
          } : task
        ),
        loading: false
      }));
    } catch (error) {
      set({ error: (error as Error).message, loading: false });
    }
  },

  setView: (view) => {
    set({ currentView: view });
  },

  setFilter: (filter) => {
    set({ filter });
  },
}));
