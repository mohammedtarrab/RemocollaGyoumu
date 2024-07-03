export interface ContractFillInData {
  page1: FillInDataPage1 | {};
  page2: any;
}

export interface FillInDataPage1 {
  person_in_charge: string;
  department: string;
  job_title: string;
  employment_type: string;
  month_working_hours: number;
  special_note: string;
}
