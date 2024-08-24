import { Task } from './task.interface';

export interface MemberPerformance {
  Tasks: Task[];
  averageWorkingHours: number;
  completeTasksCount: number;
  countAllTasks: number;
  employeeNumber: number;
  id: number;
  image: string;
  inProgressTasksCount: number;
  months: MonthPerformance[];
  nameFamilyKanji: string;
  nameFamilyKatakana: string;
  nameKanji: string;
  nameKatakana: string;
  performanceEmployee: { quality: number; productivity: number };
  productivityForEachProject: number;
  qualityForEachProject: number;
  scheduledWorkingHours: number;
  totalWorkingHours: number;
  userId: number;
}

export interface MonthPerformance {
  id: number;
  month: number;
  totalWorking: number;
  quality: number;
  productivity: number;
}
