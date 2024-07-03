import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ColDef, ColGroupDef } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { CustomersActionsCell } from '../../../shared/cell-renderers/customers-action-cell';
import { AddressPipe } from 'src/app/shared/pipes/address.pipe';
import { CustomersHeaderCell } from '../../../shared/cell-renderers/customers-cell';
/** Responsible for managing grid table list for customers ans set config of table */
@Component({
  selector: 'customers-list-grid',
  template: ``,
  styleUrls: [],
  providers: [DatePipe, AddressPipe],
})
export class CustomersListGridComponent extends AgGridComponent {
  public columnDefs: (ColDef | ColGroupDef)[];
  public listOfInputs = {
    categoryOne: { name: 'category-1', type: 'input', control: 'categoryOne' },
    categoryTwo: { name: 'category-2', type: 'input', control: 'categoryTwo' },
    categoryThree: { name: 'category-3', type: 'input', control: 'categoryThree' },
    categoryFour: { name: 'category-4', type: 'input', control: 'categoryFour' },
  };
  public accessTranslation = availableRoutes.customersManagement + '.' + availableRoutes.customersList;
  constructor(
    private translateChild: TranslateService,
    private addressPipe: AddressPipe,
    public router: Router,
    public route: ActivatedRoute
  ) {
    super(translateChild);
    this.columnDefs = [
      {
        field: 'categoryOne',
        headerName: 'category-1',
        flex: 0.5,
      },
      {
        field: 'categoryTwo',
        headerName: 'category-2',
        flex: 0.5,
      },
      {
        field: 'categoryThree',
        headerName: 'category-3',
        flex: 0.5,
      },
      {
        field: 'categoryFour',
        headerName: 'category-4',
        flex: 0.5,
      },
      {
        field: 'address',
        headerName: 'address',
        cellRenderer: params => `${params.data.address ? this.addressPipe.transform(params.data.address) : '-'}`,
        flex: 1,
      },
      {
        field: 'companyRepresentative',
        headerName: 'company-representative',
        cellRenderer: params => `${params.value ? params.value : '-'}`,
        flex: 1,
      },
      {
        field: 'action',
        headerComponent: CustomersHeaderCell,
        cellRenderer: CustomersActionsCell,
        width: 100,
        pinned: 'right',
      },
    ];
    this.gridOptions = {
      defaultColDef: {
        ...this.defaultOption,
        headerValueGetter: this.localizeHeader.bind(this),
      },
      columnDefs: this.columnDefs,
      rowHeight: 60,
      rowData: [],
      rowSelection: 'single',
      context: { translate: this.accessTranslation, componentParent: this },
      onRowClicked: e => {
        if (e.api.getFocusedCell()?.column.getColId() !== 'action') {
          this.router.navigate(['customer', e.data.id, 'view'], { relativeTo: this.route });
        }
      },
    };
  }
  setRowData(data) {
    this.gridOptions.api?.setRowData(data);
  }
}
