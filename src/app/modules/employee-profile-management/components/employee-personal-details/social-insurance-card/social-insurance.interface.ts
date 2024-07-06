import { DateEdit } from '../interfaces/date.interface';

export interface SocialInsurance {
  health_insurance_number: number;
  public_welfare_number1: number;
  public_welfare_number2: number;
  employment_insurance_number1: number;
  employment_insurance_number2: number;
  employment_insurance_number3: number;
  defined_contribution_number: number;
  employment_insurance_enrollment_date: DateEdit;
  defined_contribution_enrollment_date: DateEdit;
  health_insurance_public_welfare_enrollment_date: DateEdit;
  has_public_insurance: boolean;
  has_employment_insurance: boolean;
  personal_no: number;
  company_no: number;
}
