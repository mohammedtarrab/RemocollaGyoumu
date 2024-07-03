export interface EmployeeList {
  filled: boolean;
  id: number;
  employee_number: number;
  name_kanji: string;
  gender: number | null;
  department: string;
  job_title: string;
  office: string;
  joining_date: string;
  years_of_service: number;
  employment_type: number;
  employee_state: number;
}
