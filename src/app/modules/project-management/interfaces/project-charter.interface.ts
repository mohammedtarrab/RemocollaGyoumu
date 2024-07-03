export interface ProjectCharter {
  taskStatuses: TaskStatuses;
  color: string;
  description: string;
  end: string;
  estimatedHours: number;
  hoursSpent: number;
  id: number;
  initiatedTask: number;
  name: string;
  performanceProject: { quality: number; productivity: number };
  projectManager: any;
  start: string;
  status: number;
  projectSpentHours: any;
  saleDetails: SaleDetails;
  role: string;
  responsibilities: string;
  employees: M23Member[];
  projectChart: { date: string; hours: string };
  membersChart: M23ChartMembers[];
}

export interface M23ChartMembers extends M23Member {
  status: number;
  spentHours: number;
  color: string;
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
  responsibilities: string;
  role: string;
}
export interface TaskStatuses {
  acceptedTasks: number;
  canceledTasks: number;
  completedTasks: number;
  inProgressTasks: number;
  pendingTasks: number;
  initiatedTasks: number;
}
export interface SaleDetails {
  saleAccepted: SaleAccepted;
  agreementDate: string;
  amount: null;
  businessCategory: 1;
  comment: null;
  companyName: string;
  contractCategory: 1;
  customerName: string;
  department: any;
  id: 1;
  orders: 1;
  purchaseOrderDetails: string;
  purchaseOrderTitle: string;
  saleName: string;
  status: 1;
}
export interface SaleAccepted {
  businessKeywords: { id: number; name: string }[];
  agreementAmount: number;
  chiefManager: string;
  constructionNumber: string;
  constructionSiteManager: string;
  contractCode: string;
  contractDate: string;
  department: string;
  designSheetCode: string;
  endConstructionTimeLine: string;
  id: number;
  inspectionManager: string;
  monthlyPaymentAmount: string;
  monthlyPaymentPeriod: string;
  order: number;
  payment: string;
  startConstructionTimeLine: string;
  supervisorFive: string;
  supervisorFour: string;
  supervisorOne: string;
  supervisorThree: string;
  supervisorTwo: string;
  technicalManager: string;
}
