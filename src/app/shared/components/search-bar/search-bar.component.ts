import { Component, ElementRef, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild } from '@angular/core';
import { CustomLoaderService } from '../../services/custom-loader.service';
import { Subscription } from 'rxjs';
import { UntypedFormControl } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.scss'],
})
export class SearchBarComponent implements OnInit, OnDestroy {
  @Input('placeHolder') placeHolder: string;
  @Input('accessTranslation') accessTranslation: string;
  @Input('searchControl') searchControl: UntypedFormControl;
  @Output('searchText') searchText = new EventEmitter<string>();
  @ViewChild('text') textInput: ElementRef;

  showLoader = false;
  sub$: Subscription;

  constructor(public customLoaderService: CustomLoaderService) {}

  ngOnInit(): void {
    this.sub$ = this.customLoaderService.loading$.subscribe(loading => {
      this.showLoader = loading;
    });
  }

  ngOnDestroy(): void {
    this.sub$.unsubscribe();
  }

  startSearch(textValue: string) {
    this.searchText.emit(textValue.trim());
  }

  fillControl(textValue: string) {
    this.searchControl.setValue(textValue);
  }

  clearControl() {
    this.searchText.emit('');
    this.fillControl('');
  }
}
