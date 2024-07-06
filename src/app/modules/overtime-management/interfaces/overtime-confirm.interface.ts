export interface OvertimeConfirmData {
  endDate?: string;
  date: string;
  employeeName: string;
  monthReportId: number;
  department: string;
  jobTitle: string;
  baseHourlyWage: number;
  specialOvertime: number;
  specialOvertimeAllowance: number;
  dynamic: any[];
  extraOvertimeAllowance: number;
  numberOfDays: number;
  attendanceAllowanceDeduction: number;
  totalAbsenceDeduction: number;
  numberOfTimes: number;
  // warningDeduction: number;
  period: number;
  notWorkingDeduction: number;
  notWorkingTimeDeduction: number;
  lateEarlyLeaveTotalDeduction: number;
  totalDeduction: number;
  totalOvertimeHours: number;
  lateCome: any;
  earlyLeave: any;
  hoursTotal?: { hours: number; total: number };
}
