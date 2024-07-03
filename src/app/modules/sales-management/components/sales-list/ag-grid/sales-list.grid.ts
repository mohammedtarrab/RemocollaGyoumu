import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ColDef, ColGroupDef, ICellRendererParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { SalesHeaderCell } from '../../../shared/cell-renderers/sales-cell';
import { SalesActionsCell } from '../../../shared/cell-renderers/sales-actions-cell';
import { DateTranslatePipe } from 'src/app/shared/pipes/dateTranslate.pipe';
import { DateTranslateCell } from 'src/app/shared/components/ag-grid/cellRenderer/date-translate-cell';
import { SaleStatusCell } from '../../../shared/cell-renderers/sale-status-cell';
import { SaleBusinessCategoryCell } from '../../../shared/cell-renderers/sale-business-category-cell';
import { DateRanegTranslateCell } from 'src/app/shared/components/ag-grid/cellRenderer/date-range-cell.component';
import { businessCategories } from '../../../interfaces/business-category.const';
import { SalesManagementService } from '../../../services/sales-management.service';
import { AmountCellComponent } from 'src/app/shared/components/amount-cell/amount-cell.component';
/** Grid component for sales list to set grid config and handle columns of table. */
@Component({
  selector: 'sales-list-grid',
  template: ``,
  providers: [DateTranslatePipe],
})
export class SalesListGridComponent extends AgGridComponent {
  public columnDefs: (ColDef | ColGroupDef)[];
  public accessTranslation = availableRoutes.salesManagement + '.' + availableRoutes.salesList;
  public listOfInputs = {
    bidDate: { name: 'bid-date', type: 'date_picker_range', control: 'bidDate' },
    status: {
      name: 'status',
      type: 'enum',
      control: 'status',
      multiple: true,
      data: [
        { value: 1, key: 'proposal' },
        { value: 2, key: 'accepted' },
        { value: 3, key: 'rejected' },
        { value: 4, key: 'closed' },
      ],
      translate: true,
    },
    constructionNumber: { name: 'construction-number', type: 'input', control: 'constructionNumber' },
    saleName: { name: 'sale-name', type: 'input', control: 'name' },
    categoryOne: { name: 'category-1', type: 'input', control: 'categoryOne' },
    categoryThree: { name: 'category-3', type: 'input', control: 'categoryThree' },
    businessCategory: {
      name: 'business-category',
      type: 'enum',
      control: 'businessCategory',
      multiple: true,
      data: businessCategories,
      translate: true,
    },
    // field: {
    //   name: 'field',
    //   type: 'enum',
    //   control: 'field',
    //   data: fieldOptions,
    //   translate: true,
    //   multiple: true,
    // },
    // businessKeyword: {
    //   name: 'business-keyword',
    //   type: 'selector',
    //   control: 'businessKeyword',
    //   multiple: true,
    //   translate: false,
    //   withId: false,
    //   callApiFunction: () => this.salesManagementService.getBusinessKeyWords(true),
    // },
    constructionDate: { name: 'construction-date', type: 'date_picker_range', control: 'constructionDate' },
    // the following code is used to define amount between filter input
    amount: { name: 'amount', type: 'between', control: ['amountFrom', 'amountTo'] },
    // the following code is used to define date picker range filter input
    // categoryFour: { name: 'category-4', type: 'input', control: 'categoryFour' },
  };

  constructor(
    private translateChild: TranslateService,
    public router: Router,
    public route: ActivatedRoute,
    public salesManagementService: SalesManagementService
  ) {
    super(translateChild);
    this.columnDefs = [
      {
        field: 'number',
        headerName: 'number',
        width: 100,
      },
      {
        field: 'id',
        headerName: 'id',
        width: 100,
      },
      {
        field: 'bidDate',
        headerName: 'bid-date',
        cellRenderer: DateTranslateCell,
        width: 175,
        cellRendererParams: { withDash: true },
      },
      {
        field: 'status',
        headerName: 'status',
        width: 150,
        cellRenderer: SaleStatusCell,
      },
      {
        field: 'constructionNumber',
        headerName: 'construction-number',
        width: 150,
        cellRenderer: (params: ICellRendererParams) => {
          return `<div> ${params?.value ? params.value : '-'} </div>`;
        },
      },
      {
        field: 'saleName',
        headerName: 'sale-name',
        width: 250,
      },
      {
        field: 'categoryOne',
        headerName: 'category-1',
        width: 150,
      },
      {
        field: 'categoryThree',
        headerName: 'category-3',
        width: 160,
      },
      {
        field: 'businessCategory',
        headerName: 'business-category',
        width: 200,
        cellRenderer: SaleBusinessCategoryCell,
      },
      {
        field: 'constructionDate',
        headerName: 'construction-date',
        width: 300,
        cellRenderer: DateRanegTranslateCell,
        cellRendererParams: { withDash: true },
      },
      {
        field: 'amount',
        headerName: 'amount',
        width: 150,
        cellRenderer: AmountCellComponent,
      },
      // {
      //   field: 'field',
      //   headerName: 'field',
      //   width: 120,
      //   cellRenderer: SalesFieldCellComponent,
      // },
      // {
      //   field: 'businessKeywords',
      //   headerName: 'business-keywords',
      //   width: 250,
      //   cellRenderer: BusinessKeywordsCell,
      // },
      {
        field: 'action',
        headerComponent: SalesHeaderCell,
        cellRenderer: SalesActionsCell,
        width: 60,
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
        if (
          e.api.getFocusedCell()?.column.getColId() !== 'action' &&
          e.api.getFocusedCell()?.column.getColId() !== 'businessKeywords'
        ) {
          this.router.navigate(['sale', e.data.id, 'view'], { relativeTo: this.route });
        }
      },
    };
  }
}
