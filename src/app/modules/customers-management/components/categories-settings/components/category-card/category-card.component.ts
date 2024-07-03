import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';
import { pagination } from 'src/app/core/constants/pagination';
import { CustomersManagementService } from 'src/app/modules/customers-management/services/customers-management.service';
import { EditCustomerCategoryDialog } from 'src/app/modules/customers-management/shared/dialogs/edit-customer-category/edit-customer-category.dialog';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';

@Component({
  selector: 'm37-category-card',
  templateUrl: './category-card.component.html',
  styleUrls: ['./category-card.component.scss'],
})
export class CategoryCardComponent implements OnInit, OnChanges, OnDestroy {
  // the following code is used to call API when the scroll is end
  @ViewChild('scrollContainer', { static: false }) scrollContainer: ElementRef;
  @Input('accessTranslation') accessTranslation;
  // selected category
  @Input('selectedNode') selectedNode: any;
  // the index of the category ex: category one index equals to 0 ,etc...
  @Input('index') index: number;
  // the category that we selected
  @Input('searchedNodes') searchedNodes: any;
   // emit the selected category to the father component
   @Output('selectNode') selectNode = new EventEmitter<any>(null);
  private cancelRequest$: Subject<void> = new Subject<void>();
  // the id of the selected category
  selectedId = null;
  // the id of the father category
  parentId = null;
  res = [];
  // is used to display/hide spinner loader
  isLoading: boolean = false;
  // categories list
  categories = [];
  categoryControl: FormControl;
  // is used to display/hide spinner loader for the scrolling
  isScrolling: boolean = false;
  // the current page
  page: number = 1;

  constructor(
    private customersManagementService: CustomersManagementService,
    private dialogService: DialogService,
    private fb: FormBuilder
  ) {
    this.categoryControl = this.fb.control(null, [control => FieldLengthValidator.max(control, 20, false)]);
  }

  ngOnInit(): void {
    if (this.index == 0) {
      this.getCategoryOne();
    } else {
      this.categories = [];
    }
  }

  ngOnChanges(changes: SimpleChanges) {

    this.onSelectedNodeChanges(changes);
    this.onSearchedNodesChange(changes);
  }

  onSearchedNodesChange(changes: SimpleChanges) {
    if (changes['searchedNodes'])
      if (!changes['searchedNodes']?.firstChange) {
        const newSearchedNodes = changes['searchedNodes']?.currentValue;
        if (newSearchedNodes) {
          this.parentId = newSearchedNodes[this.index - 1] ? newSearchedNodes[this.index - 1]?.id : null;
          this.categories = newSearchedNodes[this.index] ? [newSearchedNodes[this.index]] : [];
          this.selectedId = newSearchedNodes[this.index] ? newSearchedNodes[this.index].id : null;
          if (newSearchedNodes.length == this.index)
            this.selectCategory(newSearchedNodes[this.index - 1], this.index - 1);
        } else {
          this.parentId = null;
          this.categories = [];
          if (this.index == 0) this.getCategoryOne();
          this.selectedId = null;
        }
      }
  }
  /**
   * this method is responsible for filling or resting the categories
   * @param changes - simple changes
   */
  onSelectedNodeChanges(changes: SimpleChanges) {
    if (changes['selectedNode'])
      if (!changes['selectedNode']?.firstChange) {
        const newSelectedNode = changes['selectedNode']?.currentValue;
        if (newSelectedNode.type == 'delete') {
          this.resetCategories(newSelectedNode);
        } else {
          this.fillCategories(newSelectedNode);
        }
      }
  }
/**
 * this method checks the categories if it smaller than the index and reset the array if it is true
 * @param newSelectedNode - the current selected category
 */
  resetCategories(newSelectedNode) {
    if (newSelectedNode.index < this.index) {
      this.categories = [];
      this.parentId = null;
    }
  }
  /**
   * this method is responsible for connecting the categories by getting the category children and assign the parent id
 * @param newSelectedNode - the current selected category
   */
  fillCategories(newSelectedNode) {
    if (newSelectedNode.index + 1 == this.index) {
      this.getCategoryChildren(newSelectedNode.id);
      this.parentId = newSelectedNode.id;
    } else if (newSelectedNode.index + 1 < this.index) {
      this.categoryControl.reset();
      this.parentId = null;
      this.categories = [];
      this.selectedId = null;
    }
  }
  /**
   * this method is responsible for getting all categories in the category one section
   */
  getCategoryOne() {
    this.isLoading = true;
    this.customersManagementService.getCategoriesOne(this.page).subscribe(({ categories }) => {
      this.categories = categories;
      this.res = categories;
      this.isLoading = false;
    });
  }
  /**
   * this method is responsible for updating the category by calling API
   * @param category - the category you want to update
   * @param event - click event
   */
  editCategory(category, event) {
    event.stopPropagation();
    this.dialogService
      .openDialog(EditCustomerCategoryDialog, {
        width: '350px',
        height: '250px',
        data: {
          accessTranslation: this.accessTranslation,
          name: category.name,
        },
      })
      .subscribe(data => {
        if (data) {
          this.customersManagementService.editCategory(category.id, this.parentId, data).subscribe(res => {
            category.name = res.category.name;
          });
        }
      });
  }
  /**
   * this method is responsible for deleting the category by calling API
   * @param category - the category you want to update
   * @param event - click event
   * @param index - category index
   */
  deleteCategory(category, index, event) {
    event.stopPropagation();
    this.dialogService
      .openDialog(DeleteDialogComponent, {
        width: '30vw',
        height: '30vh',
        data: {
          title: 'category-setting',
          nameToDelete: category.name,
          msg: 'delete-msg',
        },
      })
      .subscribe(data => {
        if (data) {
          this.customersManagementService.deleteCategory(category.id).subscribe(res => {
            this.categories.splice(index, 1);
            this.selectNode.emit({ ...category, index: this.index, type: 'delete' });
          });
        }
      });
  }
/**
 * this method is responsible for adding category by calling API
 */
  addCategory() {
    if (!this.categoryControl.valid) {
      this.categoryControl.markAsTouched();
      return;
    }
    if (
      !(
        !this.categoryControl.value ||
        this.isEmpty(this.categoryControl.value) ||
        (this.index !== 0 ? !this.parentId : false)
      )
    ) {
      this.customersManagementService
        .addCategory({ name: this.categoryControl.value, parentId: this.parentId })
        .subscribe(({ category }) => {
          this.categories.unshift(category);
          this.categoryControl.reset();
          setTimeout(() => {
            this.scrollToTop();
          }, 500);
        });
    }
  }
  /**
   * this method is responsible for output the new category to the father component
   * @param node - category
   * @param index - the index of the category
   */
  selectCategory(node, index) {
    this.selectedId = node.id;
    this.selectNode.emit({ ...node, index, type: 'select' });
  }
  /**
   * this method is responsible for getting categories that belong to particular  category
   * @param id - the id of the category
   */
  getCategoryChildren(id: number) {
    this.isLoading = true;
    this.page = 1;
    this.cancelRequest$.next();
    this.customersManagementService
      .getCategoryChildren(id, this.page)
      .pipe(
        takeUntil(this.cancelRequest$) // Cancel the request when cancelRequest$ emits
      )
      .subscribe(({ categories }) => {
        this.categories = categories;
        this.res = categories;
        this.isLoading = false;
        this.selectedId = null;
      });
  }
/**
 * this method is used to get the data but with pagination
 * @param event - scroll event
 */
  onScroll(event) {
    if (this.res.length < pagination.limit) return;
    if (!this.isScrolling) {
      this.isScrolling = true;
      this.page++;
      if (this.index == 0) {
        this.customersManagementService.getCategoriesOne(this.page).subscribe({
          next: ({ categories }) => {
            this.categories = [...this.categories, ...categories];
            this.res = categories;
            this.isScrolling = false;
          },
          error: error => {
            this.isScrolling = false;
          },
        });
      } else {
        this.customersManagementService.getCategoryChildren(this.parentId, this.page).subscribe({
          next: ({ categories }) => {
            this.categories = [...this.categories, ...categories];
            this.res = categories;
            this.isScrolling = false;
          },
          error: error => {
            this.isScrolling = false;
          },
        });
      }
    }
  }
  /**
   * this method is a helper method to check if the value of the control is empty
   * @param value - the form control value
   */
  isEmpty(value) {
    if (value == null) {
      return true;
    }
    return value.trim() == '';
  }
  /**
   * this method is responsible for scrolling the container to top
   */
  scrollToTop() {
    const containerElement = this.scrollContainer.nativeElement;
    containerElement.scrollTop = 0;
  }
  /**
   * this method is responsible for complete the observable
   */
  ngOnDestroy() {
    this.cancelRequest$.complete();
  }
}
