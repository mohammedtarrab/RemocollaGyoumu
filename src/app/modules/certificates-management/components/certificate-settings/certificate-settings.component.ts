import { Component, OnInit } from '@angular/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { AddCategoryDialog } from '../../shared/dialogs/add-category/add-category.dialog';
import { CertificateSettingsService } from '../../services/certificate-settings.service';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';

@Component({
  selector: 'app-certificate-settings',
  templateUrl: './certificate-settings.component.html',
  styleUrls: ['./certificate-settings.component.scss'],
})
/**
 * this component is container for categories and subcategories tables
 */
export class CertificateSettingsComponent implements OnInit {
  accessTranslation = availableRoutes.certificatesManagement + '.' + availableRoutes.certificateSettings;
  categories: any = [];
  public listOfInputs = {
    title: { name: 'category', type: 'input', control: 'title' },
  };
  constructor(
    private dialogService: DialogService,
    private certificateSettingsService: CertificateSettingsService
  ) {}
  ngOnInit(): void {
    // getting all categories and subcategories and assign it to local property
    this.certificateSettingsService.getCertificateSettings().subscribe(({ categories }) => {
      this.categories = categories;
    });
  }

  /**
   * this method is responsible for adding a main category by "add category" dialog
   */
  addCategory() {
    this.dialogService
      .openDialog(AddCategoryDialog, {
        width: '375px',
        height: '250px',
        data: {
          accessTranslation: this.accessTranslation,
        },
      })
      .subscribe(categories => {
        if (categories) {
          this.categories.unshift({ ...categories, subCategories: [] });
        }
      });
  }
  /**
   * this method is responsible for deleting the main category and it is called in the child component when the user click delete main category icon
   * @param idx - the index of the main category
   * @param category - contains main category object
   */
  deleteFn = (idx, category) => {
    this.dialogService
      .openDialog(DeleteDialogComponent, {
        width: '30vw',
        height: '30vh',
        data: {
          title: 'm10-category',
          nameToDelete: category.category,
          msg: 'delete-msg',
        },
      })
      .subscribe(data => {
        if (data) {
          this.certificateSettingsService.deleteCategory(category.id).subscribe(res => {
            this.categories.splice(idx, 1);
          });
        }
      });
  };

  /**
   * this method is responsible for updating the filter by clicking on apply filter button
   * @param event - contains filter form value
   */
  updateFilter(event) {
    if (event.formValue) {
      this.certificateSettingsService.getCertificateSettings(event.formValue.title).subscribe(({ categories }) => {
        this.categories = categories;
      });
    } else {
      this.certificateSettingsService.getCertificateSettings().subscribe(({ categories }) => {
        this.categories = categories;
      });
    }
  }
}
