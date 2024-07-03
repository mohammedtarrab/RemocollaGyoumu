import { Component, OnInit, inject } from '@angular/core';
import { CertificatesListGrid } from './ag-grid/certificates-list.grid';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { AddCertificateDialog } from '../../shared/dialogs/add-certificate/add-certificate.dialog';
import { Certificate } from '../../interfaces/certificate.interface';
import { CertificateCategory } from '../../interfaces/certificate-category.interface';
import { CertificateSubCategory } from '../../interfaces/certificate-subcategory.interface';
@Component({
  selector: 'certificates-list',
  templateUrl: `./certificates-list.component.html`,
  styleUrls: ['./certificates-list.component.scss'],
})
/*
 * the table details which contains the main details of the table and the columns definitions
 */
export class CertificatesListComponent extends CertificatesListGrid implements OnInit {
  dialogService = inject(DialogService);
  /**
   * this method is responsible for redirecting the user to "add certificate" widget
   */
  addCertificate() {
    this.dialogService
      .openDialog(AddCertificateDialog, {
        width: '500px',
        height: '625px',
        data: {
          accessTranslation: this.accessTranslation,
          categories: this.categories,
        },
      })
      .subscribe(res => {
        if (res) {
          this.gridOptions.api.applyTransaction({ add: [res.certificate], addIndex: 0 });
        }
      });
  }
  updateFilter(e) {
    this.catchFilterData(e.formValue);
    this.initGrid();
  }
  gridReady(e) {
    this.initGrid();
  }
  updatePage(e) {
    this.catchPagination(e);
    this.initGrid();
  }

  /**
   * this method is responsible for initializing the grid by getting the backend data and assign it to the table
   */
  initGrid() {
    this.certificateManagementService
      .getCertificateManagementList(this.paginationConfig?.current_page, this.paginationConfig?.filter)
      .subscribe(
        ({
          meta,
          certificates,
          categories,
          subCategories,
        }: {
          meta: any;
          certificates: Certificate<string>[];
          categories: CertificateCategory[];
          subCategories: CertificateSubCategory[];
        }) => {
          this.paginationConfig = { ...this.paginationConfig, ...meta };
          this.gridOptions.api.setRowData(certificates);
          this.categories = categories.map(el => {
            return { value: el.id, key: el.title };
          });
          this.subCategories = subCategories.map(el => {
            return { value: el.title, key: el.title };
          });
          this.initListOfInputs(this.categories, this.subCategories);
        }
      );
  }
}
