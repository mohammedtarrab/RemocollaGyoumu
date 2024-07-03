import { Component, Input } from '@angular/core';
import { finalize } from 'rxjs';
/** Loader button shared component */
@Component({
  selector: 'loader-button',
  templateUrl: './loader.component.html',
  styleUrls: ['./loader.component.scss'],
})
export class LoaderComponent {
  // the function which you want to trigger when the button clicks
  @Input() clickFn: any;
  // the color of the button
  @Input() color: 'primary' | 'accent' | 'save' = 'primary';
  // the icon in the button
  @Input() svgIcon: any;
  // the following property is used to toggle the spinner loader
  isLoading: boolean = false;
  /**
   *  this method is called when the user clicks the button
   */
  onClick() {
    this.isLoading = true;
    this.clickFn()
      .pipe(
        finalize(() => {
          this.isLoading = false;
        })
      )
      .subscribe();
  }
}
