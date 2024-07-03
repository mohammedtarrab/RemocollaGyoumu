export interface SubTransaction {
  id: number;
  date: string;
  summary: string;
  consumptionTax: number;
  category: string;
  amount: number;
  flag: 1 | 2 | 3;
  isPayments: boolean;
}
