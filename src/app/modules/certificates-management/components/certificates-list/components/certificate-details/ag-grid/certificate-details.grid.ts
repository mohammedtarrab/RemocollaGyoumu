import { Location } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ColDef } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { CertificateManagementService } from 'src/app/modules/certificates-management/services/certificate-management.service';
import { CertificateDetailsActionsComponent } from 'src/app/modules/certificates-management/shared/cell-renderers/certificate-details-actions/certificate-details-actions.component';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { DateTranslateCell } from 'src/app/shared/components/ag-grid/cellRenderer/date-translate-cell';
import { ImageCell } from 'src/app/shared/components/image-cell/image-cell.component';
import { DialogService } from 'src/app/shared/services/dialog.service';

@Component({
  selector: 'm8-salary-grid',
  template: ``,
  styleUrls: [],
})
export class CertificateDetailsGridComponent extends AgGridComponent {
  columnDefs: ColDef[];
  id = +this.route.snapshot.paramMap.get('id');
  accessTranslation = availableRoutes.certificatesManagement + '.' + availableRoutes.certificatesList;
  noRowsTemplate;
  constructor(
    private translateChild: TranslateService,
    public route: ActivatedRoute,
    public router: Router,
    public location: Location,
    public fb: FormBuilder,
    public certificateManagementService: CertificateManagementService,
    public dialogService: DialogService
  ) {
    super(translateChild);
    this.columnDefs = [
      {
        headerName: 'employee-number',
        field: 'employeeNum',
        flex: 1,
      },
      {
        headerName: '',
        field: 'image',
        width: 50,
        cellRenderer: ImageCell,
      },
      {
        headerName: 'employee-name',
        field: 'employeeName',
        flex: 1,
      },
      {
        headerName: 'certificate-number',
        field: 'certificateNum',
        flex: 1,
      },
      {
        headerName: 'obtain-date',
        field: 'obtainDate',
        cellRenderer: DateTranslateCell,
        flex: 1,
      },
      {
        field: 'action',
        pinned: 'right',
        width: 100,
        cellRenderer: CertificateDetailsActionsComponent,
        cellRendererParams: { id: this.id },
      },
    ];
    this.gridOptions = {
      defaultColDef: {
        ...this.defaultOption,
        headerValueGetter: this.localizeHeader.bind(this),
      },
      columnDefs: this.columnDefs,
      rowHeight: 50,
      rowSelection: 'single',
      context: { translate: this.accessTranslation },
    };
  }
  setRowData(data) {
    this.gridOptions.api?.setRowData(data);
  }
}
