import { Component, Input } from '@angular/core';
import { CustomButtonProps } from '../../interfaces/custom-button-props';
/** Shared custom button with loader but not implemented yet */
@Component({
  selector: 'app-custom-button',
  templateUrl: './custom-button.component.html',
  styleUrls: ['./custom-button.component.scss'],
})
export class CustomButtonComponent {
  @Input('props') props: CustomButtonProps;
  click() {
    this.props.clickFn();
  }
}
