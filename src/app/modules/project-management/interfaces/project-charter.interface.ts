export interface ProjectCharter {
  taskStatuses: TaskStatuses;
  color: string;
  description: string;
  end: string;
  estimatedHours: number;
  hoursSpent: number;
  hours: number;
  id: number;
  initiatedTask: number;
  name: string;
  performanceProject: { quality: number; productivity: number };
  projectManager: M23Member;
  start: string;
  status: number;
  projectSpentHours: any;
  teamMembers: any[]
}
export interface M23Member {
  currentYear: number;
  employeeNumber: number;
  id: number;
  nameFamilyKanji: string;
  nameFamilyKatakana: string;
  nameKanji: string;
  nameKatakana: string;
  productivityForEachProject: number;
  qualityForEachProject: number;
  userId: number;
}
export interface TaskStatuses {
  acceptedTasks: number;
  canceledTasks: number;
  completedTasks: number;
  inProgressTasks: number;
  pendingTasks: number;
  initiatedTasks: number;
}
