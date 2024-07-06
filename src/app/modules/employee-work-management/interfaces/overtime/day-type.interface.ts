import { TimeSlot } from './time-slot.interface';
// import { WorkTime } from './work-time-type.interface';

export interface DayType {
  realted_complete_day_report: any;
  id?: number;
  name: string;
  color: string;
  overtime_setting_id?: number;
  is_used?: boolean;
  day_type_num: number;
  type: boolean;
  signatures:any;
  workTimeTypes: TimeSlot[];
}
