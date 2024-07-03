import { Department } from 'src/app/shared/components/department/department.interface';
import { JobTitle } from 'src/app/shared/components/job-title/job-title.interface';
import { Address } from '../interfaces/address.interface';
import { DateEdit } from '../interfaces/date.interface';

export interface PersonalDetails {
  id: number;
  company_email_address: string;
  personal_email_address: string;
  personal_phone_number: string;
  company_phone_number: string;
  addresses: Address[];
  department: Department;
  job_title: JobTitle;
  employment_type: number;
  office: string;
  employee_state: number;
  name_kanji: string;
  name_family_kanji: string;
  daily_travel_expenses: number;
  current_age: number;
  company_day_based_age: number;
  years_of_service: number;
  my_number: string;
  gender: number;
  mail_number: number;
  email_address: string;
  emergency_contact: string;
  emergency_contact_relationship: string;
  contact_number: string;
  image: any;
  date_of_birth: DateEdit;
  joining_date: DateEdit;
  need_work_instructions?: boolean;
}
