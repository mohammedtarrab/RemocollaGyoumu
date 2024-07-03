import { Component, OnDestroy, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ColDef, GridReadyEvent } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { Contract } from '../../interfaces/contract.interface';
import { ContractListService } from '../../services/contract-list.service';
import { ContractTemplateService } from '../../services/contract-template.service';
import { ViewContractService } from '../../services/view-contract.service';
import { ContractMenuHeaderCell } from '../../shared/cell-renderers/contract-menu-cell';
import { ContractRegistrationCell } from '../../shared/cell-renderers/contract-registration-cell';
import { ContractStatusCell } from '../../shared/cell-renderers/contract-status-cell';
import { UserNameCell } from 'src/app/shared/components/ag-grid/cellRenderer/user-name.component';
import { FillInContractService } from '../../services/fill-in-contract.service';

@Component({
  selector: 'm3-contract-list',
  templateUrl: './contract-list.component.html',
  styleUrls: ['./contract-list.component.scss'],
})

/**
 * this component is responsible for viewing the contracts main list.
 */
export class ContractListComponent extends AgGridComponent implements OnInit, OnDestroy {
  'address.zip-code';
  public accessTranslation = availableRoutes.employeeContractManagement + '.' + availableRoutes.contractList;
  public noRowsTemplate: any;
  public listOfInputs = {
    employee_name: { name: 'employee-name', type: 'input', control: 'employee_name' },
    department_id: {
      name: 'department',
      type: 'selector',
      control: 'department_id',
      multiple: true,
      withId: true,
      callApiFunction: () => this.getDepartments(),
    },
    job_title_id: {
      name: 'job-title',
      control: 'job_title_id',
      type: 'selector',
      multiple: true,
      withId: true,
      callApiFunction: () => this.getJobTitles(),
    },
    status: {
      name: 'status',
      type: 'enum',
      multiple: true,
      control: 'status',
      data: [
        { value: 1, key: 'new' },
        { value: 2, key: 'active' },
        { value: 3, key: 'draft' },
        { value: 5, key: 'rescinded' },
      ],
      translate: true,
    },
  };

  public isNewYear: boolean;
  public date: { from: string; to: string };
  public years: string[] = [];
  private rowData: Contract[];
  private columnDefs: ColDef[] = [
    {
      field: 'employee.employeeNumber',
      headerName: 'employee-no',
      flex: 1,
    },
    {
      field: 'employee',
      headerName: 'employee-name',
      flex: 1,
      cellRenderer: UserNameCell,
    },
    {
      field: 'department.name',
      headerName: 'department',
      flex: 1,
    },
    {
      field: 'jobTitle.name',
      headerName: 'job-title',
      flex: 1,
    },
    {
      field: 'contractRegistrationDate',
      headerName: 'registration-date',
      flex: 1,
      cellRenderer: ContractRegistrationCell,
    },
    {
      field: 'status',
      headerName: 'status',
      cellRenderer: ContractStatusCell,

      flex: 1,
    },
    {
      field: 'employmentType',
      headerName: 'employment-type',
      flex: 1,
      cellRenderer: params => {
        return `${
          params.value
            ? params.value === 1
              ? this.transChild.instant(this.accessTranslation + '.full-time')
              : this.transChild.instant(this.accessTranslation + '.director-manager')
            : ''
        }`;
      },
    },
    {
      headerComponent: ContractMenuHeaderCell,
      flex: 0.5,
    },
  ];
  public dateFilterFormGroup: UntypedFormGroup;
  constructor(
    public transChild: TranslateService,
    private fb: UntypedFormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    public contractListService: ContractListService,
    private contractTemplateService: ContractTemplateService,
    private viewContractService: ViewContractService,
    private fillInContractService: FillInContractService
  ) {
    super(transChild);
    this.noRowsTemplate;
    this.gridOptions = {
      rowSelection: 'single',
      ...this.defaultGridOptions,
      defaultColDef: {
        ...this.defaultOption,

        headerValueGetter: this.localizeHeader.bind(this),
      },
      onSelectionChanged: () => {},
      onRowClicked: e => {
        if (e.data.status === 1) {
          this.router.navigate([availableRoutes.fillInContract, availableRoutes.fillInContractPage1, e.data.id], {
            relativeTo: this.route,
          });
        } else {
          this.router.navigate([`${availableRoutes.viewContract}`, availableRoutes.viewContractPage1, e.data.id], {
            relativeTo: this.route,
          });
        }
      },
      columnDefs: this.columnDefs,
      context: { translate: this.accessTranslation, componentParent: this },
    };
    this.initFormGroup();
    transChild.onLangChange.subscribe((lang: string) => {
      this.gridOptions?.api?.redrawRows();
    });
    this.viewContractService.contractData = '';
    this.viewContractService.contractID = '';
    this.contractTemplateService.contractTemplateData = '';
  }

  public gridReady(event: GridReadyEvent) {
    this.initAgGrid();
  }

  private initFormGroup(): void {
    this.dateFilterFormGroup = this.fb.group({
      year: [null],
    });
  }

  updateDate(e) {
    this.catchDateParams({ year: e.value, month: null });
    this.initAgGrid();
  }

  updatePage(e) {
    this.catchPagination(e);
    this.initAgGrid();
  }

  updateFilter(event) {
    this.catchFilterData(event?.formValue);
    this.initAgGrid();
  }

  /**
   * this method is called when the grid initialize is responsible for getting contract list backend data.
   */
  initAgGrid() {
    let obj = this;
    this.contractListService
      .getContractList(this.paginationConfig?.year, this.paginationConfig?.current_page, this.paginationConfig?.filter)
      .subscribe({
        next: (res: any) => {
          this.date = { from: res.monthStart, to: res.monthEndDate };
          this.paginationConfig = { ...this.paginationConfig, last_page: res.meta?.last_page };
          this.isNewYear = res.is_new_year;
          this.years = res.years;
          this.date = res.date;
          if (!this.dateFilterFormGroup.get('year').value) {
            this.dateFilterFormGroup.patchValue({ year: +this.date.to.split('-')[0] });
          }
          this.rowData = res.contract;
          this.gridOptions.api.setRowData(this.rowData);
        },
        error: err => {
          if (err.status === 422) {
            obj.gridOptions.api.setRowData([]);
          }
        },
      });
  }

  override ngOnDestroy(): void {
    super.ngOnDestroy();
    this.viewContractService.contractData = '';
    this.viewContractService.contractID = '';
    this.contractTemplateService.contractTemplateData = '';
    this.fillInContractService.contractId = null;
    this.fillInContractService.fillInData = null;
  }
}
