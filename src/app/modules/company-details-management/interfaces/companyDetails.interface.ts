import { Address } from '../../employee-profile-management/components/employee-personal-details/interfaces/address.interface';

export interface CompanyDetails {
  name: string;
  name_katakana: string;
  hp: string;
  // date_of_establishment: DateOfEstablishment;
  // capital: string;
  // licences: License[];
  address: Address;
  // stock_market: string;
  employee_count: string;
  companyBirthday: string;
  // business_model: string;
  // trade_name: string;
  job_title: string;
  family_name: string;
  first_name: string;
  family_name_katakana: string;
  first_name_katakana: string;
  // article_of_association: string;
  // company_registration: string;
  logo: string;
  time_setting: {
    month_end_day: string;
    year_end_month: string;
  };
}
