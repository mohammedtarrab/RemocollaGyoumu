import { Observable } from 'rxjs';

export interface SaleStatus {
  editMode: boolean;
  save: () => Observable<any>;
  cancel: () => void;
}
