import { PersonalDetails } from '../personal-details-card/personal-details.interface';
import { AcademicBack } from '../academic-background-card/academic-background.interface';
import { EmploymentHistory } from '../employment-history-card/employment-history.interface';
import { FamilyDetails } from '../family-details-card/family-details.interface';
import { Qualification } from '../qualification-card/qualification.interface';
import { SalaryBank } from '../salary-bank-card/salary-bank.interface';
import { SocialInsurance } from '../social-insurance-card/social-insurance.interface';
import { Work } from '../work-expertise-card/work.interface';
import { PersonalInfo } from '../personal-details-card/personal-info.interface';
import { JobTitle } from 'src/app/shared/components/job-title/job-title.interface';
import { Department } from 'src/app/shared/components/department/department.interface';
export interface EmployeeProfileDetails {
  data: {
    personalDetail: PersonalDetails;
    employeeNumber: number;
    employee_state: number;
    employment_type: number;
    job_title?: JobTitle;
    department?: Department;
    userId: number;
    filled: boolean;
    personalInfo: PersonalInfo;
    insurance: SocialInsurance;
    academicBackground: AcademicBack[];
    qualification: Qualification[];
    employeeHistory: EmploymentHistory[];
    familyDetails: FamilyDetails[];
    salaryBankAccounts: SalaryBank[];
    workExpertise: Work[];
  };
}
