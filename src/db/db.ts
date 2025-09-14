import Dexie from 'dexie';
import type { Table } from 'dexie';
import type { Task } from '../types/task';

export class StudentAppDatabase extends Dexie {
  tasks!: Table<Task>;

  constructor() {
    super('StudentAppDatabase');
    this.version(1).stores({
      tasks: '++id, title, priority, status, dueDate, category, estimatedTime, actualTime'
    });
  }
}

export const db = new StudentAppDatabase();
