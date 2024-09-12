import { ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { UntypedFormArray, UntypedFormBuilder, UntypedFormGroup, AbstractControl } from '@angular/forms';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { AddCategoryDialog } from '../../../shared/dialogs/add-category/add-category.dialog';
import { AddTaskDialog } from '../../../shared/dialogs/add-task/add-task.dialog';
import { CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { CharterService } from '../../../services/charter.service';
import { Task } from '../../../interfaces/task.interface';
import { M23Member } from '../../../interfaces/project-charter.interface';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { QueryParams } from 'src/app/shared/interfaces/query.interface';
import * as moment from 'moment';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ActivatedRoute, Router } from '@angular/router';
import { TaskStatusPermissions } from '../../../interfaces/task-status.interface';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';
@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.scss'],
})
export class CategoriesComponent implements OnInit {
  @ViewChild('categoriesContainer') categoriesContainer: ElementRef<HTMLDivElement>;
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectCharter;
  categoriesForm: UntypedFormGroup;
  formArray: UntypedFormArray;
  id: number;
  members: M23Member[] = [];
  page = 1;
  paginationConfig: QueryParams;
  connectedCategories: string[] = [];
  canAddCategory = false;
  canDeleteCategory = false;
  canEditCategory = false;
  canAddTask = false;
  isClosedProject: boolean = false;
  isLoading: boolean = false;
  private currentRoute: string = '';
  statusPermissions: TaskStatusPermissions[];
  projectDate: { start: string; end: string } = { start: '', end: '' };
  listOfInputs = {
    nameTask: { name: 'task-name', type: 'input', control: 'nameTask' },
    status: {
      name: 'status',
      type: 'enum',
      control: 'status',
      data: [
        { value: 1, key: 'initiated' },
        { value: 2, key: 'in-progress' },
        { value: 3, key: 'pending' },
        { value: 4, key: 'completed' },
        { value: 5, key: 'accepted' },
        { value: 6, key: 'canceled' },
      ],
      translate: true,
    },
    employee: { name: 'team-member', type: 'list', control: 'employee', data: [], translate: false },
    date: { name: 'date-range', type: 'date_picker_range', control: 'datePickerRange' },
  };

  constructor(
    private fb: UntypedFormBuilder,
    private cdk: ChangeDetectorRef,
    private dialog: DialogService,
    public charterService: CharterService,
    private apiEndpointsService: ApiEndpointsService,
    private router: Router,
    public route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.id = this.charterService.id;
    this.categoriesForm = this.fb.group({
      categories: this.fb.array([]),
    });
    this.getProjectCategories();
    this.route.url.subscribe(() => {
      this.currentRoute = this.router.url;
    });
  }

  getProjectCategories() {
    this.isLoading = true;
    this.charterService.getProjectCategories(this.id).subscribe(res => {
      this.isClosedProject = [3, 4].includes(res.project.status);
      this.members = res.teamMember;
      this.canAddCategory = res.canAddCategory;
      this.canDeleteCategory = res.canDeleteCategory;
      this.canEditCategory = res.canEditCategory;
      this.canAddTask = res.canAddTask;
      this.projectDate.start = res.projectStart;
      this.projectDate.end = res.projectEnd;
      this.listOfInputs.employee.data = res.teamMember.map(el => {
        return { value: el.id, key: el.nameFamilyKanji + ' ' + el.nameKanji };
      });
      this.fillFormValues(res);
      this.isLoading = false;
    });
  }

  fillFormValues(res) {
    res.categories.forEach(category => {
      this.getCategories().push(
        this.fb.group({
          id: category.id,
          name: category.name,
          tasks: this.fb.array(this.fillCategories(category, res.project)),
        })
      );
    });
  }

  fillCategories(category, projectData) {
    const arr = [];
    category.tasks.forEach((task: Task) => {
      arr.push(
        this.fb.group({
          id: [task.id],
          active: [true],
          progress: [task.progress],
          start: [task.start],
          end: [task.end],
          name: [task.name],
          status: [task.status],
          estimatedHours: [task.estimatedHours],
          totalTimeEntries: [task.totalTimeEntries],
          projectName: [{ id: projectData.id, name: projectData.name, color: projectData.color }],
          employee: [task.employee],
          taskStatus: [task.taskStatus],
          canChangeStatus: [task.canChangeStatus],
          canEvaluate: [task.canEvaluate],
          canEditTask: [task.canEditTask],
          canDeleteTask: [task.canDeleteTask],
          canViewTask: [task.canViewTask],
          canEditProgress: [task.canEditProgress],
          canChangeAssignedEmployee: [task.canChangeAssignedEmployee],
          entries: [task.entries],
          priority: [task.priority],
          productivity: [task.productivity],
          quality: [task.quality],
        })
      );
    });
    return arr;
  }

  addNewCategory() {
    this.dialog
      .openDialog(AddCategoryDialog, {
        width: '300px',
        height: '220px',
        data: { existingCategories: this.categoriesForm.get('categories').value },
      })
      .subscribe((categoryName: string) => {
        if (categoryName) {
          this.charterService.addNewCategory(categoryName, this.id).subscribe(({ data }) => {
            (this.categoriesForm.get('categories') as UntypedFormArray).push(
              this.fb.group({ id: data.id, name: data.name, tasks: this.fb.array([]), entries: data.entries })
            );
          });
          this.cdk.detectChanges();
          this.categoriesContainer.nativeElement.scrollTo(this.categoriesContainer.nativeElement.scrollWidth, 0);
        }
      });
  }

  editCategoryName(category: any, edit: boolean = false) {
    this.dialog
      .openDialog(AddCategoryDialog, {
        width: '300px',
        height: '220px',
        data: {
          editedCategory: { value: category.value.name, edit: edit },
          existingCategories: this.categoriesForm.get('categories').value,
        },
      })
      .subscribe((name: string) => {
        if (name && category) {
          this.charterService.editCategory(name, category.value.id).subscribe(() => {
            category.patchValue({ name });
          });
        }
      });
  }

  getCategories() {
    return <UntypedFormArray>this.categoriesForm?.get('categories');
  }

  getTasks(category: AbstractControl) {
    return <UntypedFormArray>category.get('tasks');
  }

  addNewTask(category: AbstractControl) {
    const tasksArr = this.getTasks(category);
    this.dialog
      .openDialog(AddTaskDialog, {
        width: '40vw',
        height: '75vh',
        data: { members: this.members, projectDate: this.projectDate, id: category.value.id, projectId: this.id },
      })
      .subscribe((taskData: any) => {
        if (taskData) {
          tasksArr.push(taskData);
        }
      });
  }

  deleteCategory(id: number, index: number, name: string) {
    this.dialog
      .openDialog(DeleteDialogComponent, {
        width: '500px',
        height: '200px',
        data: {
          title: 'category',
          nameToDelete: name,
          msg: 'delete-msg',
        },
      })
      .subscribe(res => {
        if (res)
          this.charterService.deleteCategory(id).subscribe(() => {
            (this.categoriesForm.get('categories') as UntypedFormArray)?.removeAt(index);
          });
      });
  }

  drop(event: CdkDragDrop<any[]>) {
    moveItemInArray(this.categoriesForm.value.categories, event.previousIndex, event.currentIndex);
  }

  dropTask(event: CdkDragDrop<any[]>) {
    // if (event.previousContainer === event.container) {
    //   moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    // } else {
    //   transferArrayItem(event.previousContainer.data, event.container.data, event.previousIndex, event.currentIndex);
    // }
    this.formArray = this.categoriesForm.get('categories') as UntypedFormArray;
    const from = event.previousIndex;
    const to = event.currentIndex;
    this.moveItemInFormArray(this.formArray, from, to);
  }

  moveItemInFormArray(formArray: UntypedFormArray, fromIndex: number, toIndex: number): void {
    const from = this.clamp(fromIndex, formArray.value.length - 1);
    const to = this.clamp(toIndex, formArray.value.length - 1);

    if (from === to) {
      return;
    }

    const previous = formArray.at(from);
    const current = formArray.at(to);
    formArray.setControl(to, previous);
    formArray.setControl(from, current);
  }

  /** Clamps a number between zero and a maximum. */
  clamp(value: number, max: number): number {
    return Math.max(0, Math.min(max, value));
  }

  catchFilterData(formValue) {
    this.paginationConfig = formValue;
  }

  simplifyDate(inputDateString: Date): string {
    return moment(inputDateString).format('YYYY-MM-DD');
  }

  updateFilter(e) {
    this.catchFilterData(e?.formValue);
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      'project-management/project/categoryDetails/' + this.id,
      (qs: QueryStringParameters) => {
        const filter = this.paginationConfig;
        // qs.push('limit', pagination.gridLimit);
        // qs.push('page', this.page);
        for (const key in filter) {
          if (filter[key] && typeof filter[key] !== 'object') {
            qs.push(`filter[${key}]`, filter[key]);
          } else if (key === 'datePickerRange' && filter[key].start && filter[key].end)
            qs.push(`filter[${key}]`, `${this.simplifyDate(filter[key].start)},${this.simplifyDate(filter[key].end)}`);
        }
      }
    );

    this.isLoading = true;
    this.charterService.getFilteredCategories(url).subscribe(res => {
      this.categoriesForm = this.fb.group({
        categories: this.fb.array([]),
      });
      this.fillFormValues(res);
      this.isLoading = false;
    });
  }

  viewTaskDetails = task => {
    if (task.canViewTask) {
      if (this.currentRoute.includes('closed-projects-list')) {
        this.router.navigateByUrl(
          'layout/projects-management/closed-projects-list/' + this.id + '/categories/task/' + task?.id
        );
      } else {
        this.router.navigateByUrl(
          'layout/projects-management/projects-list/' + this.id + '/categories/task/' + task?.id
        );
      }
    }
  };

  catchSelectedTask(selectedTask: { id: number; type: string }, category) {
    const index = this.getTasks(category).value.findIndex(task => {
      return task.id === selectedTask.id;
    });
    this.getTasks(category).removeAt(index);
  }
  get checkPaginationConfig() {
    if (!this.paginationConfig) {
      return false;
    }
    for (let key in this.paginationConfig) {
      if (this.paginationConfig[key]) {
        return true;
      }
    }
    return false;
  }
}
