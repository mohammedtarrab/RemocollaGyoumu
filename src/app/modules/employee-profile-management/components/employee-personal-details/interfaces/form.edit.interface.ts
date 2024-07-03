export interface EditForm {
  control: string;
  field?: string;
  type: 'date' | 'input' | 'range';
  hasDay?: boolean;
  isNumber?: boolean;
}
