import { NgModule } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { AgGridModule } from 'ag-grid-angular';
import { MaterialModule } from './material.module';
import { NotificationMenuComponent } from './components/notification-menu/notification-menu.component';
import { CommonModule } from '@angular/common';
import { DatepickerComponent } from './components/datepicker/datepicker.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NotifierComponent } from './components/notifier/notifier.component';
import { MonthSliderComponent } from './components/month-slider/month-slider.component';
import { LottieModule } from 'ngx-lottie';
import player from 'lottie-web';
import { CustomDialogComponent } from './components/custom-dialog/custom-dialog.component';
import { ProfileComponent } from './components/profile/profile.component';
import { AgGridComponent } from './components/ag-grid/ag-grid.component';
import { OverlayComponent } from './components/ag-grid/overlay/overlay.component';
import { ErrorViewerComponent } from './components/error-viewer/error-viewer.component';
import { DateHandlerComponent } from './components/date-handler/date-handler.component';
import { AddressComponent } from './components/address/address.component';
import { GenderComponent } from './components/gender/gender.component';
import { GridPaginateComponent } from './components/ag-grid/grid-paginate/grid-paginate.component';
import { FilterTableComponent } from './components/filter-table/filter-table.component';
import { SanitizerUrlPipe } from './pipes/sanitizerUrl.pipe';
import { ImagePickerComponent } from './components/image-picker/image-picker.component';
import { DateTranslatePipe } from './pipes/dateTranslate.pipe';
import { AddressPipe } from './pipes/address.pipe';
import { NameJapanPipe } from './pipes/name-japan.pipe';
import { ChangePasswordDialogComponent } from './components/change-password-dialog/change-password-dialog.component';
import { ShowExcelServerErrorDialogComponent } from './components/show-excel-server-error-dialog/show-excel-server-error-dialog.component';
import { DepartmentComponent } from './components/department/department.component';
import { JobTitleComponent } from './components/job-title/job-title.component';
import { TimePickerDropComponent } from './components/time-picker-drop/time-picker-drop.component';
import { DeleteDialogComponent } from './components/delete-dialog/delete-dialog.component';
import { EditModeSingleTon } from './services/edit-mode-single';
import { FloatPipe } from './pipes/float-to-time.pipe';
import { DateNoYearPipe } from './pipes/date-no-year.pipe';
import { ApproveDialogComponent } from '../modules/employee-work-management/shared/dialogs/approve-dialog.component';
import { ColorPickerComponent } from './components/color-picker/color-picker.component';
import { RangeDatePipe } from './pipes/date-range.pipe';
import { SwapValuePipe } from './pipes/swap-word.pipe';
import { TimeCellComponent } from './components/ag-grid/cellRenderer/float-to-time.component';
import { FilterPipe } from './pipes/filter.pipe';
import { HighlightPipe } from './pipes/highlight.pipe';
import { DateTranslateCell } from './components/ag-grid/cellRenderer/date-translate-cell';
import { DatePickerComponent } from './components/date-picker/date-picker.component';
import { NameJapanComponent } from './components/name-japan/name-japan.component';
import { TooltipDirective } from './directives/tooltip.directive';
import { FillNameComponent } from './components/fill-name/fill-name.component';
import { ImageCell } from './components/image-cell/image-cell.component';
import { MultiSelectSearchListComponent } from './components/multi-select-search-list/multi-select-search-list.component';
import { InfiniteScrollDirective } from './directives/infinite-scroll.directive';
import { ColorCell } from './components/color-cell/color-cell.component';
import { LoaderComponent } from './components/loader/loader.component';
import { EmployeeSearchListComponent } from '../modules/employee-work-management/shared/employee-search-list/employee-search-list.component';
import { DropdownSearchComponent } from './components/dropdown-search/dropdown-search.component';
import { SearchCalendarPipe } from './pipes/search-calendar.pipe';
import { SearchableDropdownComponent } from './components/searchable-dropdown/searchable-dropdown.component';
import { CustomButtonComponent } from './components/custom-button/custom-button.component';
import { AmountCellComponent } from './components/amount-cell/amount-cell.component';
import { DateRanegTranslateCell } from './components/ag-grid/cellRenderer/date-range-cell.component';
import { NumberCellComponent } from './components/ag-grid/cellRenderer/number-cell.component';
import { YinPipe } from './pipes/yin.pipe';
import { SearchBarComponent } from './components/search-bar/search-bar.component';
import { EvaluateStarsComponent } from './components/evaluate-stars/evaluate-stars.component';
export function playerFactory() {
  return player;
}

const declarations = [
  YinPipe,
  NumberCellComponent,
  AmountCellComponent,
  CustomButtonComponent,
  LoaderComponent,
  ColorCell,
  InfiniteScrollDirective,
  DatePickerComponent,
  DateTranslateCell,
  HighlightPipe,
  FilterPipe,
  NotificationMenuComponent,
  DatepickerComponent,
  NotifierComponent,
  MonthSliderComponent,
  DropdownSearchComponent,
  CustomDialogComponent,
  ProfileComponent,
  AgGridComponent,
  OverlayComponent,
  ErrorViewerComponent,
  DateHandlerComponent,
  AddressComponent,
  GenderComponent,
  GridPaginateComponent,
  FilterTableComponent,
  SanitizerUrlPipe,
  ImagePickerComponent,
  DateTranslatePipe,
  AddressPipe,
  NameJapanPipe,
  ChangePasswordDialogComponent,
  ShowExcelServerErrorDialogComponent,
  DepartmentComponent,
  JobTitleComponent,
  TimePickerDropComponent,
  DeleteDialogComponent,
  EditModeSingleTon,
  FloatPipe,
  DateNoYearPipe,
  ApproveDialogComponent,
  ColorPickerComponent,
  RangeDatePipe,
  SwapValuePipe,
  SearchCalendarPipe,
  TimeCellComponent,
  NameJapanComponent,
  TooltipDirective,
  FillNameComponent,
  ImageCell,
  MultiSelectSearchListComponent,
  EmployeeSearchListComponent,
  SearchableDropdownComponent,
  DateRanegTranslateCell,
  SearchBarComponent,
  EvaluateStarsComponent,
];

@NgModule({
  declarations,
  imports: [
    AgGridModule,
    MaterialModule,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    LottieModule.forRoot({ player: playerFactory }),
  ],
  exports: [
    ...declarations,
    AgGridModule,
    MaterialModule,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    LottieModule,
  ],
  providers: [DateTranslatePipe],
})
export class SharedModule {}
