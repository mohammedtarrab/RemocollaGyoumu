import { Department } from '../../company-details-management/interfaces/department.interface';
import { JobTitle } from '../../company-details-management/interfaces/jobTitle.interface';
import { SalaryDeduction, SalaryEmployee, SalaryTotal, SalaryWork } from './salary-details.interface';
export interface SalaryResponse {
  meta: {
    last_page?: number;
    current_page?: number;
  };
  monthStart: string;
  monthEndDate: string;
  salaryReport: SalaryReport[];
}
export interface SalaryReport {
  id: number;
  felidBefore: boolean;
  date: string;
  endDate:string;
  employee: SalaryEmployee;
  department: Department;
  jobTitle: JobTitle;
  work: SalaryWork;
  deduction: SalaryDeduction;
  total: SalaryTotal;
  monthReportId: number;
}
