import { Role } from './role.interface';

export interface GroupListData {
  id: number;
  groupNumber: number;
  description?: string | null;
  name: string;
  roles: Role[];
  date: string;
  frozen: boolean;
  users: any;
  color: string;
  selected?: boolean;
  activeUsers: number;
}
