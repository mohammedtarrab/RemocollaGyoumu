import { Pipe, PipeTransform } from '@angular/core';
/** Transform from Float number to Time shape */

@Pipe({
  name: 'floatToTime',
})
export class FloatPipe implements PipeTransform {
  constructor() {}

  transform(x: number): string {
    if (typeof x !== 'number') return '';
    const hour = Math.floor(x);
    const minute = Math.round((x % 1) * 60);
    const formattedHour = hour < 10 ? `0${hour}` : `${hour}`;
    const formattedMinute = minute < 10 ? `0${minute}` : `${minute}`;
    return `${formattedHour}:${formattedMinute}`;
  }
}
