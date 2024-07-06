export interface Transaction {
  id: number;
  amount: number;
  categoryName: string;
  consumptionTax: number;
  currentBalance: number;
  date: string;
  flag: 1 | 2 | 3;
  folder: number;
  isPayments: boolean;
  summary: string;
  meta: metaPaginate;
}
export interface metaPaginate {
  current_page: number;
  last_page: number;
}
