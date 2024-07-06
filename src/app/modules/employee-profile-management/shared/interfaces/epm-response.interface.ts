import { PaginationConfig } from 'src/app/modules/users-management/shared/interfaces/pagination.interface';

export interface EpmResponse<T> {
  msg?: string;
  data: T[];
  employee?: T[];
  meta: PaginationConfig;
}
export interface EpmEditResponse<T> {
  data: T;
}
