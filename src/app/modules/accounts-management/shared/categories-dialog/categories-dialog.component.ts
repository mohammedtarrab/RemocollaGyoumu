import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AccountCategory } from '../../interfaces/category.interfaces';
/** Dialog is responsible for adding new Categories */
@Component({
  selector: 'app-categories-dialog',
  templateUrl: './categories-dialog.component.html',
  styleUrls: ['./categories-dialog.component.scss'],
})
export class CategoriesDialogComponent {
  accessTranslation = `${availableRoutes.accountsManagement}.${availableRoutes.accountsList}`;
  constructor(@Inject(MAT_DIALOG_DATA) public data: AccountCategory[]) {}
}
