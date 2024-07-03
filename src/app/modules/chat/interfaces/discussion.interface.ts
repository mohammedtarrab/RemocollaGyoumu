import { Employee } from './chat.interface';
import { CustomFile } from './file.interface';

export interface Discussion {
  subject: string;
  author: Employee;
  files: CustomFile[];
  linkedDate: string;
}
