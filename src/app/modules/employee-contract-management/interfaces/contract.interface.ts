export interface Contract {
  id: number;
  employee_number: string;
  employee_name: string;
  department: string;
  job_title: string;
  contract_registration_date: string;
  status: 1 | 2 | 3 | 4 | 5;
  employment_type: string;
}
