import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ColDef, ColGroupDef } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { CertificateManagementService } from '../../../services/certificate-management.service';
import { CertificatesListActionsComponent } from '../../../shared/cell-renderers/certificates-list-actions/certificates-list-actions.component';
import { CertificatesListHeaderCell } from '../../../shared/cell-renderers/certificates-list-cell';
import { ValidityYearsCell } from '../../../shared/cell-renderers/validity-years-cell/validity-years-cell';

@Component({
  template: '',
})
export class CertificatesListGrid extends AgGridComponent implements OnInit {
  accessTranslation = availableRoutes.certificatesManagement + '.' + availableRoutes.certificatesList;
  noRowsTemplate: any;
  categories = [];
  subCategories = [];
  public listOfInputs = {
    title: { name: 'certificate-title', type: 'input', control: 'title' },
    category: {
      name: 'category',
      control: 'category',
      type: 'list',
      multiple: true,
      data: this.categories,
      translate: false,
    },
    subCategory: {
      name: 'sub-category',
      control: 'subCategory',
      type: 'list',
      multiple: true,
      data: this.subCategories,
      translate: false,
    },
    // subCategory: { name: 'sub-category', type: 'input', control: 'subCategory' },
  };
  private columnDefs: (ColDef | ColGroupDef)[] = [
    {
      field: 'title',
      headerName: 'certificate-title',
      flex: 1,
    },
    {
      field: 'validity',
      headerName: 'validity',
      cellRenderer: ValidityYearsCell,
      flex: 1,
    },
    {
      field: 'category',
      headerName: 'category',
      flex: 1,
    },
    {
      field: 'subCategory',
      headerName: 'sub-category',
      cellRenderer: params => (params?.value ? params.value : '-'),
      flex: 1,
    },
    {
      field: 'notes',
      headerName: 'notes',
      cellRenderer: params => (params?.value ? params.value : '-'),
      flex: 2,
    },
    {
      field: 'actions',
      headerComponent: CertificatesListHeaderCell,
      cellRenderer: CertificatesListActionsComponent,
      flex: 2,
      pinned: 'right',
      width: 100,
    },
  ];
  constructor(
    public transChild: TranslateService,
    private router: Router,
    private route: ActivatedRoute,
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
      onRowClicked: e => {
        if (e.api.getFocusedCell()?.column.getColId() !== 'actions') {
          this.router.navigate([availableRoutes.certificateDetails, e.data.id], { relativeTo: this.route });
        }
      },
      columnDefs: this.columnDefs,
      context: { translate: this.accessTranslation, componentParent: this },
    };
  }

  /**
   * this method is responsible for adding the options into categories and subcategories dropdowns
   * @param categories - contain array of categories
   * @param subCategories - contain array of subcategories
   */
  initListOfInputs(categories: { value: number; key: string }[], subCategories: { value: number; key: string }[]) {
    this.listOfInputs.category.data = categories;
    this.listOfInputs.subCategory.data = subCategories;
  }
}
