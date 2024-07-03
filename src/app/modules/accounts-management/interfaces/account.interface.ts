import { AccountCategory } from './category.interfaces';
import { AccountType } from './account-type.interface';
export interface Account {
  id: number;
  accountName: string;
  accountType: AccountType;
  accountNumber: number;
  personInCharge: PersonInCharge;
  categories: AccountCategory[];
  bankName: string;
  branchName: string;
  use: string;
  summary: string;
}
export interface PersonInCharge {
  id: number;
  name: String;
}
