import { Headquarters } from './headquarters.interface';

export interface Office {
  id: number | null;
  name: string;
  address: Headquarters;
}
