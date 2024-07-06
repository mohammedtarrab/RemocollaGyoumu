import { Component, inject } from '@angular/core';
import { CertificatesMatrixGridComponent } from './ag-grid/certificate-matrix.component.grid';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { AssignMultipleCertificatesDialog } from '../../shared/dialogs/assign-multiple-certificates/assign-multiple-certificates.dialog';
import { CertificateMatrixStatusesComponent } from '../../shared/cell-renderers/certificate-matrix-statuses/certificate-matrix-statuses.component';

@Component({
  selector: 'app-certificate-matrix',
  templateUrl: './certificates-matrix.component.html',
  styleUrls: ['./certificates-matrix.component.scss'],
})
export class CertificatesMatrixComponent extends CertificatesMatrixGridComponent {
  dialog = inject(DialogService);
  dynamicCols = [];
  updateFilter(event) {
    this.catchFilterData(event.formValue);
    this.initAgGrid();
  }
  updatePage(page) {
    this.catchPagination(page);
    this.initAgGrid();
  }
  initAgGrid() {
    this.certificateManagementService
      .getCertificatesMatrix(this.paginationConfig)
      .subscribe(({ categories, employees, meta, filterCategories }) => {
        this.paginationConfig = {
          ...this.paginationConfig,
          ...meta,
        };
        // the code below is responsible for converting the backend response into an array of objects to make it suitable to ag-grid
        const cols = [];
        for (let category of categories) {
          const categoryObj = {
            headerName: category.title,
            field: crypto.randomUUID(),
            minWidth: 180,
            flex: 1,
            children: [],
          };
          if (category.certificates.length !== 0) {
            const certificatesParent = {
              headerName: '-',
              field: crypto.randomUUID(),
              flex: 1,
              minWidth: 180,
              children: [],
            };
            for (let certificate of category.certificates) {
              certificatesParent.children.push({
                headerName: certificate.title,
                field: `certificates.${certificate.id}`,
                flex: 1,
                minWidth: 180,
                cellRenderer: CertificateMatrixStatusesComponent,
              });
            }
            categoryObj.children.push(certificatesParent);
          }
          if (category.subCategories.length !== 0) {
            for (let subCategory of category.subCategories) {
              const subCategoriesObj = {
                headerName: subCategory.title,
                field: crypto.randomUUID(),
                flex: 1,
                minWidth: 180,
                children: [],
              };
              if (subCategory.certificates.length !== 0) {
                for (let certificate of subCategory.certificates) {
                  const certificateObj = {
                    headerName: certificate.title,
                    field: `certificates.${certificate.id}`,
                    flex: 1,
                    minWidth: 180,
                    cellRenderer: CertificateMatrixStatusesComponent,
                  };
                  subCategoriesObj.children.push(certificateObj);
                }
              }
              if (subCategoriesObj.children.length == 0) delete subCategoriesObj.children;
              categoryObj.children.push(subCategoriesObj);
            }
          }
          if (categoryObj.children.length === 0) delete categoryObj['children'];
          cols.push(categoryObj);
        }
        // the code below is responsible for setting the new rows and the new columns to the table
        const colsDefs = [...this.columnDefs, ...cols];
        this.gridOptions.api.setColumnDefs(colsDefs);
        this.gridOptions.api.setRowData(employees);
        this.initInputs(
          filterCategories.map(el => {
            return {
              key: el.title,
              value: el.id,
            };
          })
        );
      });
  }
  gridReady(event) {
    this.initAgGrid();
  }

  /**
   * this method is responsible for assigning multiple certificates to particular employee by "assign multiple certificates" dialog
   */
  assignMultipleCertificates() {
    this.dialog
      .openDialog(AssignMultipleCertificatesDialog, {
        width: '700px',
        height: '600px',
        data: {
          accessTranslation: this.accessTranslation,
        },
      })
      .subscribe(res => {
        if (res) {
          this.initAgGrid();
        }
      });
  }
}
