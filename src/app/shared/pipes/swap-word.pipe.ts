import { Pipe, PipeTransform } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
/** To swap words so we can switch the view between JP and En message easily.  */
@Pipe({
  name: 'SwapValues',
})
export class SwapValuePipe implements PipeTransform {
  constructor(private translate: TranslateService) {}

  transform(message: string, name) {
    //En
    if (this.translate.currentLang === 'en') return message + ' ' + name;
    //Jp
    return name + ' ' + message;
  }
}
