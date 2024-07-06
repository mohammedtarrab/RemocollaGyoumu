import { Role } from './role.interface';

export interface User {
  id: number;
  nameKanji: string;
  nameFamilyKanji: string;
  nameKatakana: string;
  nameFamilyKatakana: string;
  profileImage: string;
  email: string;
  permissions: string[];
  roles: Role[];
  groups: any[];
  frozen: boolean;
  registered_date: string;
  employeeNumber: string;
  password: string;
}
