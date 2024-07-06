import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { ColDef, ColGroupDef } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { CertificateManagementService } from '../../../services/certificate-management.service';
import { Subscription } from 'rxjs';
import { CertificateHeaderCellComponent } from '../../../shared/cell-renderers/certificate-matrix-header-cell/certificate-matrix-header-cell.component';

@Component({
  template: '',
})
export class CertificatesMatrixGridComponent extends AgGridComponent {
  accessTranslation = availableRoutes.certificatesManagement + '.' + availableRoutes.certificatesMatrix;
  noRowsTemplate: any;
  skipTrans = true;
  categories = [];
  listOfInputs = {
    employeeNum: { name: 'employee-number', type: 'input', control: 'employeeNum' },
    employeeName: { name: 'employee-name', type: 'input', control: 'employeeName' },
    category: {
      name: 'category',
      type: 'list',
      control: 'category',
      multiple: true,
      data: this.categories,
      translate: false,
    },
    department_id: {
      name: 'department',
      type: 'selector',
      control: 'department',
      multiple: true,
      callApiFunction: () => this.getDepartments(),
      withId: true,
    },
  };
  sub: Subscription;
  columnDefs: (ColDef | ColGroupDef)[] = [
    {
      field: '',
      headerName: '',
      pinned: 'left',
      // the header cell is responsible for showing certificate statuses [valid , about to expired , expired]
      headerGroupComponent: CertificateHeaderCellComponent,
      children: [
        {
          field: '',
          headerName: '',
          children: [
            {
              field: 'department',
              headerName: 'department',
              headerComponentParams: { withTrans: true },
              width: 150,
              pinned: 'left',
              cellRenderer: params => {
                return params.value ? params.value : '-';
              },
            },
            {
              headerComponentParams: { withTrans: true },
              field: 'employeeNum',
              headerName: 'employee-number',
              width: 150,
              pinned: 'left',
            },
            {
              field: 'employeeName',
              headerComponentParams: { withTrans: true },
              headerName: 'employee-name',
              width: 250,
              pinned: 'left',
            },
          ],
        },
      ],
    },
  ];

  constructor(
    public transChild: TranslateService,
    public certificateManagementService: CertificateManagementService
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
      columnDefs: this.columnDefs,
      context: { translate: this.accessTranslation, componentParent: this },
    };
    this.sub = this.transChild.onLangChange.subscribe(() => {
      this.gridOptions.api.refreshHeader();
    });
  }
  override ngOnDestroy() {
    super.ngOnDestroy();
    this.sub.unsubscribe();
  }

  /**
   * this method is responsible for adding the options into categories dropdown
   * @param categories - contain array of categories
   */
  initInputs(categories) {
    this.listOfInputs.category.data = categories;
  }
}
