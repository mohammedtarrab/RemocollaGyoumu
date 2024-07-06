import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ColDef, ColGroupDef } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { CertificateManagementService } from '../../../services/certificate-management.service';
import { DateTranslateCell } from 'src/app/shared/components/ag-grid/cellRenderer/date-translate-cell';
import { ToBeExpiredListActionsComponent } from '../../../shared/cell-renderers/to-be-expired-list-actions/to-be-expired-list-actions';
import { ToBeExpiredListHeaderCell } from '../../../shared/cell-renderers/to-be-expired-list-cell';
import { ToBeExpiredRemainingDaysCell } from '../../../shared/cell-renderers/to-be-expired-remaining-days-cell/to-be-expired-remaining-days-cell';

@Component({
  template: '',
})
export class ToBeExpiredListGrid extends AgGridComponent implements OnInit {
  accessTranslation = availableRoutes.certificatesManagement + '.' + availableRoutes.toBeExpiredList;
  noRowsTemplate: any;
  categories = [];
  subCategories = [];
  public listOfInputs = {
    employeeNum: { name: 'employee-number', type: 'input', control: 'employeeNum' },
    employeeName: { name: 'employee-name', type: 'input', control: 'employeeName' },
    title: { name: 'certificate-title', type: 'input', control: 'title' },
    category: {
      name: 'category',
      control: 'category',
      type: 'list',
      data: this.categories,
      translate: false,
      multiple: true,
    },
    // subCategory: {
    //   name: 'sub-category',
    //   control: 'subCategory',
    //   type: 'list',
    //   data: this.subCategories,
    //   translate: false,
    // },
    // remainingDays: { name: 'remaining-days', type: 'input', control: 'remainingDays' },
    // expirationDate: { name: 'expiration-date', type: 'date_picker_range', control: 'datePickerRange' },
  };
  private columnDefs: (ColDef | ColGroupDef)[] = [
    {
      headerName: 'employee-number',
      field: 'employee.employeeNum',
      flex: 1,
    },
    {
      field: 'employee.employeeName',
      headerName: 'employee-name',
      flex: 1.25,
    },
    {
      field: 'certificate.title',
      headerName: 'certificate-title',
      flex: 1,
    },
    {
      field: 'certificate.category',
      headerName: 'category',
      flex: 1,
    },
    {
      field: 'certificate.subCategory',
      headerName: 'sub-category',
      cellRenderer: params => (params?.value ? params.value : '-'),
      flex: 1,
    },
    {
      headerName: 'remaining-days',
      field: 'remainingDays',
      cellRenderer: ToBeExpiredRemainingDaysCell,
      flex: 1,
    },
    {
      field: 'expirationDate',
      headerName: 'expiration-date',
      cellRenderer: DateTranslateCell,
      flex: 1.5,
    },
    {
      field: 'actions',
      headerComponent: ToBeExpiredListHeaderCell,
      cellRenderer: ToBeExpiredListActionsComponent,
      pinned: 'right',
      flex: 1,
      width: 65,
    },
  ];
  constructor(
    public transChild: TranslateService,
    public certificateManagementService: CertificateManagementService
  ) {
    super(transChild);
    this.paginationConfig.filter;
    this.noRowsTemplate;
    this.gridOptions = {
      rowSelection: 'single',
      ...this.defaultGridOptions,
      defaultColDef: {
        ...this.defaultOption,
        headerValueGetter: this.localizeHeader.bind(this),
      },
      columnDefs: this.columnDefs,
      context: { translate: this.accessTranslation, componentParent: this, parent: this },
    };
  }

  /**
   * this method is responsible for adding the options into categories dropdown
   * @param categories - contain array of categories
   */
  initListOfInputs(categories) {
    this.listOfInputs.category.data = categories;
  }
}
