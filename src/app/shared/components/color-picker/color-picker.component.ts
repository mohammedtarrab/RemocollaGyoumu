import { Component, OnInit, ViewChild, Input, OnChanges, SimpleChanges } from '@angular/core';
import { AbstractControl } from '@angular/forms';
/** Shared component for picking a color via a dialog. */
@Component({
  selector: 'app-color-picker',
  templateUrl: './color-picker.component.html',
  styleUrls: ['./color-picker.component.scss'],
})
export class ColorPickerComponent implements OnInit, OnChanges {
  @ViewChild('colorMenu') colorMenu;
  @Input('currentColor') currentColor: string;
  @Input('viewMode') viewMode: boolean = false;
  @Input('colorControl') colorControl: AbstractControl;
  @Input('colors') colors = [
    '#A0A591',
    '#A6C6DD',
    '#93B3A8',
    '#A893D3',
    '#D6D7AB',
    '#E69779',
    '#f5b1bc',
    '#e6beff',
    '#ffec9f',
    '#f7c999',
    '#85e8d6',
    '#ffcbee',
    '#c4d1e0',
    '#ebe5d4',
    '#cbfdff',
    '#d2c9d7',
  ];

  public selectedColor: string;

  constructor() {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['colors'] && !this.colorControl.value) this.colorControl?.setValue(changes['colors'].currentValue[0]);
  }

  ngOnInit(): void {
    if (!this.colorControl.value) {
      this.colorControl?.setValue(this.colors[0]);
    }
  }

  selectColor(color): void {
    this.colorControl?.setValue(color);
  }
}
