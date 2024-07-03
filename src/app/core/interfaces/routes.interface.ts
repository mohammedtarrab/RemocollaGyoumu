import { permissionsValues } from '../constants/permissions';

interface IRoutChild {
  name: string;
  url: string;
  icon: string;
  needed_permission?: permissionsValues[];
  hasPermission?: boolean;
}

export interface IRoute {
  name: string;
  url: string;
  needed_permission?: permissionsValues;
  children: IRoutChild[];
  icon: string;
  hasPermission?: boolean;
}
