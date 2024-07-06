import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { AddNewYearDialogComponent } from '../../dialogs/add-new-year-dialog/add-new-year-dialog.component';
import { FormControl, FormGroup, UntypedFormGroup } from '@angular/forms';
import { ContractTemplateService } from '../../services/contract-template.service';
import { ActivatedRoute, Router } from '@angular/router';
/**
 * Component for managing contract templates, including adding new years, selecting template years,
 * and displaying contract template data.
 */
@Component({
  selector: 'app-contract-template',
  templateUrl: './contract-template.component.html',
  styleUrls: ['./contract-template.component.scss'],
})
export class ContractTemplateComponent implements OnInit, OnDestroy {
  private routerPa: Router = inject(Router);
  private routePa: ActivatedRoute = inject(ActivatedRoute);
  years = [];
  dateFilter: UntypedFormGroup;
  isNewYear: boolean;
  isOld: boolean;
  date;

  constructor(
    private dialog: DialogService,
    private templateService: ContractTemplateService
  ) {
    this.dateFilter = new FormGroup({
      year: new FormControl(''),
    });
  }

  ngOnInit(): void {
    let year = this.routePa.snapshot.queryParamMap.get('template-year');
    this.checkPageData(year);
  }

  /**
   * Opens the "Add New Year" dialog and creates a new template year.
   * @param {any} selector - The selector for the dialog.
   */
  public addYear(selector): void {
    const years = this.templateService.contractTemplateData?.years || [];
    this.date = this.templateService.contractTemplateData?.date;

    this.dialog
      .openDialog(AddNewYearDialogComponent, {
        width: '500px',
        data: { currentYear: years[years.length - 1], nextYear: years[years.length - 1] + 1 },
      })
      .subscribe(data => {
        if (data) {
          this.dateFilter.patchValue({ year: +this.date.to.split('-')[0] });
          this.templateService.createNewTemplate(years[years.length - 1]).subscribe(res => {
            this.templateService.contractTemplateData = res;
            this.years = res.years;
            this.isNewYear = res.is_new_year;
            this.isOld = res.is_old;
            this.date = res.date;
            this.dateFilter.patchValue({ year: +this.date.to.split('-')[0] });
            this.routerPa.navigate([], {
              relativeTo: this.routePa,
              queryParams: { 'template-year': this.date.to.split('-')[0] },
              queryParamsHandling: 'merge',
            });
          });
        }
      });
    selector.close();
  }

  /**
   * Handles the change of the selected date and triggers the update of the contract template data.
   * @param {*} e - The selected date.
   */
  public onDateChange(e) {
    this.routerPa.navigate([], { queryParams: { 'template-year': e.value }, relativeTo: this.routePa });
    this.templateService.getContractTemplateData(e.value).subscribe(res => {
      this.templateService.contractTemplateData = res;
      this.years = res.years;
      this.isOld = res.is_old;
      this.isNewYear = res.is_new_year;
    });
  }

  /**
   * Checks the page data, retrieves the contract template data if not available, and updates the component state.
   * @param {string} [year] - The template year to retrieve.
   */
  checkPageData(year?: string): void {
    if (!this.templateService.contractTemplateData) {
      this.templateService.getContractTemplateData(year).subscribe(res => {
        this.years = res.years;
        this.isNewYear = res.is_new_year;
        this.isOld = res.is_old;
        this.templateService.contractTemplateData = res;
        this.dateFilter.patchValue({
          year: +this.templateService.contractTemplateData.date.to.split('-')[0],
        });
      });
    } else {
      this.isNewYear = this.templateService.contractTemplateData.is_new_year;
      this.isOld = this.templateService.contractTemplateData.is_old;
      this.dateFilter.patchValue({
        year: +this.templateService.contractTemplateData.date.to.split('-')[0],
      });
    }
  }

  ngOnDestroy(): void {
    this.templateService.contractTemplateData = null;
  }
}
