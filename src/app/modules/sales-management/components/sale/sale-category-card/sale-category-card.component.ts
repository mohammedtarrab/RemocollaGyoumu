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
import { pagination } from 'src/app/core/constants/pagination';
import { SalesManagementService } from '../../../services/sales-management.service';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'm34-sale-category-card',
  templateUrl: './sale-category-card.component.html',
  styleUrls: ['./sale-category-card.component.scss'],
})
/**
 * Component responsible for managing and displaying sale categories.
 * This component allows users to navigate and select categories based on a hierarchical structure.
 */
export class SaleCategoryCardComponent implements OnInit, OnChanges, OnDestroy {
  @ViewChild('scrollContainer', { static: false }) scrollContainer: ElementRef;
  @Input('accessTranslation') accessTranslation;
  @Input('selectedNode') selectedNode: any;
  @Input('index') index: number;
  @Input('searchedNodes') searchedNodes: any;
  @Input('saleId') saleId: number;
  @Output('selectNode') selectNode = new EventEmitter<any>(null);
  @Output('categoryFourSelected') categoryFourSelected = new EventEmitter<any>(null);

  private cancelRequest$: Subject<void> = new Subject<void>();
  selectedId = null;
  parentId = null;
  res = [];
  isLoading: boolean = false;
  categories = [];
  isScrolling: boolean = false;
  page: number = 1;

  constructor(private salesManagementService: SalesManagementService) {}

  ngOnInit(): void {
    if (this.index == 0 && !this.saleId) {
      this.getCategoryOne();
    } else {
      this.categories = [];
    }
  }

  /**
   * Lifecycle hook called when input properties change.
   * Handles changes in selected nodes and searched nodes.
   * @param {SimpleChanges} changes - Object holding changes to input properties.
   */
  ngOnChanges(changes: SimpleChanges) {
    this.onSelectedNodeChanges(changes);
    this.onSearchedNodesChange(changes);
  }

  /**
   * Handles changes in the 'searchedNodes' input property.
   * Emits the categoryFourSelected event when a category four is found in the searched nodes.
   * @param {SimpleChanges} changes - Object holding changes to input properties.
   */
  onSearchedNodesChange(changes: SimpleChanges) {
    if (changes['searchedNodes'])
      if (!changes['searchedNodes']?.firstChange) {
        const newSearchedNodes = changes['searchedNodes']?.currentValue;
        if (newSearchedNodes?.length == 4) this.categoryFourSelected.emit(newSearchedNodes[3]);
        if (newSearchedNodes) {
          this.parentId = newSearchedNodes[this.index - 1] ? newSearchedNodes[this.index - 1]?.id : null;
          this.categories = newSearchedNodes[this.index] ? [newSearchedNodes[this.index]] : [];
          this.selectedId = newSearchedNodes[this.index] ? newSearchedNodes[this.index].id : null;
          if (newSearchedNodes.length == this.index)
            this.selectCategory(newSearchedNodes[this.index - 1], this.index - 1, true);
        } else {
          this.parentId = null;
          this.categories = [];
          if (this.index == 0) this.getCategoryOne();
          this.selectedId = null;
        }
      }
  }

  /**
   * Handles changes in the 'selectedNode' input property.
   * Resets or fills categories based on the selected node.
   * @param {SimpleChanges} changes - Object holding changes to input properties.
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
   * Resets categories based on the new selected node.
   * If the selected node is at a lower index than the current card, resets categories.
   * @param {any} newSelectedNode - The new selected node.
   */
  resetCategories(newSelectedNode) {
    if (newSelectedNode.index < this.index) {
      this.categories = [];
      this.parentId = null;
    }
  }

  /**
   * Fills categories based on the new selected node.
   * If the selected node is at the next index, fetches children categories.
   * If the selected node is at a lower index, resets categories.
   * @param {any} newSelectedNode - The new selected node.
   */
  fillCategories(newSelectedNode) {
    if (newSelectedNode.index + 1 == this.index) {
      this.getCategoryChildren(newSelectedNode.id);
      this.parentId = newSelectedNode.id;
    } else if (newSelectedNode.index + 1 < this.index) {
      this.parentId = null;
      this.categories = [];
      this.selectedId = null;
    }
  }

  /**
   * Fetches category one for the first card in the hierarchy.
   */
  getCategoryOne() {
    this.isLoading = true;
    this.salesManagementService.getCategoriesOne(this.page).subscribe(({ categories }) => {
      this.categories = categories;
      this.res = categories;
      this.isLoading = false;
    });
  }

  /**
   * Emits the selectNode event when a category is selected.
   * @param {any} node - The selected category node.
   * @param {number} index - The index of the selected category node.
   * @param {boolean} fromSearch - Flag indicating whether the selection is from a search result.
   */
  selectCategory(node, index, fromSearch?) {
    if (this.index == 3 && !fromSearch) {
      this.categoryFourSelected.emit(node);
    } else {
      this.categoryFourSelected.emit(null);
    }
    this.selectedId = node.id;
    this.selectNode.emit({ ...node, index, type: 'select' });
  }

  /**
   * Fetches the children categories of the specified category ID.
   * @param {number} id - The ID of the category for which to fetch children.
   */
  getCategoryChildren(id: number) {
    this.isLoading = true;
    this.page = 1;
    this.cancelRequest$.next();

    this.salesManagementService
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
   * Handles the scroll event to trigger fetching more categories for pagination.
   * @param {Event} event - The scroll event.
   */
  onScroll(event) {
    if (this.res.length < pagination.limit) return;
    if (!this.isScrolling) {
      this.isScrolling = true;
      this.page++;
      if (this.index == 0) {
        this.salesManagementService.getCategoriesOne(this.page).subscribe({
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
        this.salesManagementService.getCategoryChildren(this.parentId, this.page).subscribe({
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

  ngOnDestroy(): void {
    this.cancelRequest$.complete();
  }
}
