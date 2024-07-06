import { Component, Input, OnInit } from '@angular/core';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { EditCertificateCategoryDialog } from '../../../shared/dialogs/edit-certificate-category/edit-certificate-category.dialog';
import { EditCertificateSubCategoryDialog } from '../../../shared/dialogs/edit-certificate-sub-category/edit-certificate-sub-category.dialog';
import { AddCertificateSubCategoryDialog } from '../../../shared/dialogs/add-certificate-sub-category/add-certificate-sub-category.dialog';
import { CertificateSettingsService } from '../../../services/certificate-settings.service';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';

@Component({
  selector: 'm10-category-card',
  templateUrl: './category-card.component.html',
  styleUrls: ['./category-card.component.scss'],
})
/**
 * this component is responsible for showing categories and subcategories as a single table
 */
export class CategoryCardComponent implements OnInit {
  @Input('category') category: any;
  @Input('accessTranslation') accessTranslation: string;
  @Input('index') index: number;
  @Input('deleteFn') deleteFn: (index: number, category: any) => void;
  constructor(
    private dialogService: DialogService,
    private certificateSettingsService: CertificateSettingsService
  ) {}
  ngOnInit(): void {}

  /**
   * this method is responsible for editing the main category by "edit certificate category" dialog
   */
  editCategory() {
    this.openDialog(EditCertificateCategoryDialog, {
      id: this.category.id,
      title: this.category.category,
    }).subscribe(categories => {
      if (categories) {
        this.category.category = categories?.category;
      }
    });
  }

  /**
   * this method is responsible for editing the subcategory by "edit certificate subcategory" dialog
   * @param subCategory - the edited subcategory
   */
  editSubCategory(subCategory) {
    this.openDialog(EditCertificateSubCategoryDialog, {
      id: subCategory.id,
      parentId: this.category.id,
      title: subCategory.title,
    }).subscribe(categories => {
      if (categories) {
        subCategory.title = categories?.category;
      }
    });
  }

  /**
   * this method is responsible for adding the subcategory by "add certificate subcategory" dialog
   */
  addSubCategory() {
    this.openDialog(AddCertificateSubCategoryDialog, {
      parentId: this.category.id,
    }).subscribe(categories => {
      if (categories) {
        this.category?.subCategories.unshift({ ...categories, title: categories?.category });
      }
    });
  }

  /**
   * this method is responsible for opening a dialog by passing the component and the data into it
   * @param component - the component you want to open by dialog
   * @param data - the data you want to pass it to the dialog
   */
  openDialog(component, data) {
    return this.dialogService.openDialog(component, {
      width: '375px',
      height: '250px',
      data: {
        accessTranslation: this.accessTranslation,
        ...data,
      },
    });
  }

  /**
   * this method is responsible for deleting the subcategory by passing the index and category object
   * @param idx - the index of the subcategory you want to delete
   * @param category - the object of the subcategory contains { id , title }
   */
  deleteSubCategory(idx, category) {
    this.dialogService
      .openDialog(DeleteDialogComponent, {
        width: '30vw',
        height: '30vh',
        data: {
          title: 'm10-sub-category',
          nameToDelete: category.title,
          msg: 'delete-msg',
        },
      })
      .subscribe(data => {
        if (data) {
          this.certificateSettingsService.deleteCategory(category.id).subscribe(res => {
            this.category.subCategories.splice(idx, 1);
          });
        }
      });
  }
}
