import { Component } from '@angular/core';
import { INoRowsOverlayAngularComp } from 'ag-grid-angular';
import { INoRowsOverlayParams } from 'ag-grid-community';
import { AnimationOptions } from 'ngx-lottie';
/** For viewing the overlay `No data found animated json` in Ag-Grid empty tables */
@Component({
  selector: 'app-overlay',
  templateUrl: './overlay.component.html',
  styleUrls: ['./overlay.component.scss'],
})
export class OverlayComponent implements INoRowsOverlayAngularComp {
  public accessTranslation = 'overlay';
  public params: INoRowsOverlayParams & { noRowsMessageFunc: () => string };
  public noRowsToShow: AnimationOptions = {
    path: '../../../../../assets/icons/json/not-data-found.json',
  };

  agInit(params: INoRowsOverlayParams & { noRowsMessageFunc: () => string }): void {
    this.params = params;
  }
}
