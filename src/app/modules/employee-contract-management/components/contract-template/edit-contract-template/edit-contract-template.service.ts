import { Injectable } from '@angular/core';
/** Holds contract data to avoid lose it and use it in a many places. */
@Injectable({
  providedIn: 'root',
})
export class EditContractTemplateService {
  contractTemplateData: any;
  constructor() {}
}
