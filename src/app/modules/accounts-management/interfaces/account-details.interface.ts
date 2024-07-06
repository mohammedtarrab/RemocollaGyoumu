import { AccountCategory } from './category.interfaces';
import { Transaction } from './transaction.interface';
import { AccountType } from './account-type.interface';
export interface AccountDetails {
  id: number;
  bankName: string;
  branchName: string;
  accountName: string;
  accountNumber: 12345678;
  use: string;
  summary: string;
  categories: AccountCategory[];
  personInCharge: personInCharge;
  mainTransaction: Transaction[];
  accountType: AccountType;
}

export interface personInCharge {
  id: number;
  employeeNumber: number;
  nameKanji: string;
  nameFamilyKanji: string;
}