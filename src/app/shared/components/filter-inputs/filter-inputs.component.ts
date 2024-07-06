import { Component, inject } from '@angular/core';
import { DropDownService } from '../../services/drop-down.service';
/** Filters for AG-Grid tables */
@Component({
  selector: 'app-filter-inputs',
  template: ``,
  styles: [],
})
export class FilterInputsComponent {
  private dropDownService = inject(DropDownService);

  getDepartments() {
    return this.dropDownService.getDepartments();
  }

  getJobTitles() {
    return this.dropDownService.getJobTitles();
  }
}
