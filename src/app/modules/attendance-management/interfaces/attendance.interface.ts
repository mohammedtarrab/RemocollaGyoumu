export interface AttendanceList {
  actualArrival: number;
  editArrival: number;
  actualDeparture: number;
  editDeparture: number;
  workInstruction: WorkInstruction;
}
export interface WorkInstruction {
  from: number;
  to: number;
}
