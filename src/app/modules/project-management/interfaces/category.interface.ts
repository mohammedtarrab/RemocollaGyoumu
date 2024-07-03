import { Task } from '../interfaces/task.interface';

export interface Category {
  id: number;
  name: string;
  tasks: Task[];
}
