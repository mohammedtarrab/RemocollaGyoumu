import { GroupListData } from './group-list-data.interface';
import { PaginationConfig } from './pagination.interface';

export interface GroupList {
  data: GroupListData[];
  links?: any;
  paginationConfig?: PaginationConfig;
}
