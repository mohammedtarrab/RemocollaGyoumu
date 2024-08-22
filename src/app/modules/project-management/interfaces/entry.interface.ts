export interface Entry {
  date: string;
  dayReportId: number;
  description: string;
  from: number;
  id: number;
  title: string;
  project: { id: number; name: string; color: string };
  task: { id: number; name: string };
  to: number;
  type: number;
  actual: string;
  viewedDate: string;
  entryLink:string;
}
