export interface SalaryDeduction {
  socialInsurance: number;
  incomeTax: number;
  residentTax: number;
}
export interface SalaryEmployee {
  nameKanji: string;
  nameFamilyKanji: string;
  employeeNumber: number;
  dailyTravelExpenses?: number;
}

export interface SalaryWork {
  totalWorkingHours: number;
  absenceDaysCount: number;
  dayOvertime: number;
  nightOvertime: number;
  lateEarlyLeave: number;
}
export interface SalaryTotal {
  totalPayment: number;
  totalSalary: number;
  totalDeduction: number;
  totalAllowance: number;
  totalWorkDeduction: number;
  totalWorkingMonthlySalary:number;
}
