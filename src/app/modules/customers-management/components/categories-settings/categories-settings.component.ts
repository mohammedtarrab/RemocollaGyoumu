import { Component, OnInit } from '@angular/core';
import { UntypedFormControl } from '@angular/forms';
import { availableRoutes } from 'src/app/core/constants/routes';
import { CustomersManagementService } from '../../services/customers-management.service';
import { debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-categories-settings',
  templateUrl: './categories-settings.component.html',
  styleUrls: ['./categories-settings.component.scss'],
})
export class CategoriesSettingsComponent implements OnInit {
  searchControl = new UntypedFormControl(null, []);
  accessTranslation = availableRoutes.customersManagement + '.' + availableRoutes.categoriesSettings;
  // the following code represents selected category
  selectedNode = null;
   // the following code is used to display/hide search loader
  isLoading: boolean = false;
   // the following code is used to display/hide search loader
  isScrolling: boolean = false;
  // the options in the search form
  filteredList = [];
  // the following code represents the categories that we selected
  searchedNodes = null;
  // the following property is used as a flag to empty categories in case searchControl is empty
  isEmpty = false;

  constructor(private customersManagementService: CustomersManagementService) {}
  ngOnInit(): void {
    this.searchControl.valueChanges.pipe(debounceTime(500), distinctUntilChanged()).subscribe(res => {
      if (typeof res == 'string') {
        this.onSearch();
      }
    });
  }
  optionSelected(event) {
    this.searchedNodes = event.option.value;
  }

  selectNode(node) {
    this.selectedNode = { ...node };
  }
  /**
   * this method is responsible for search on category by calling API
   */
  onSearch() {
    this.isEmpty = false;
    this.filteredList = [];
    if (this.searchedNodes) this.searchedNodes = null;
    if (this.searchControl.value && this.searchControl.valid && !this.isLoading) {
      this.isLoading = true;
      // calling backend API to search on the categories
      this.customersManagementService.searchCategory(this.searchControl.value).subscribe({
        next: ({ categories }) => {
          this.filteredList = categories;
          this.isLoading = false;
        },
        error: error => {
          // catch error if the error occurs
          if (error.status == 422) {
            this.isLoading = false;
            this.isEmpty = true;
          }
        },
      });
    }
  }
  /**
   * this method is responsible for reset the search and reset the selected categories
   */
  resetSearch() {
    this.isEmpty = false;
    this.filteredList = [];
    this.searchControl.setValue('');
    if (this.searchedNodes) {
      this.searchedNodes = null;
    }
  }
  /**
   * this method is responsible for displaying option data
   * @param data - the list from the options values
   */
  displayCategory(data) {
    if (data) return data[data.length - 1]?.id ? data[data.length - 1]?.name : null;
  }
}
