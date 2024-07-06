export function getRepeatTypeFunction(recurrencePatternType): string {
  switch (recurrencePatternType) {
    case 1:
      return '.does-not-repeat';
    case 2:
      return '.daily';
    case 3:
      return '.weekly';
    case 4:
      return '.monthly-on-the-same-date';
    case 5:
      return '.monthly-on-the-first-week';
    case 6:
      return '.monthly-on-the-second-week';
    case 7:
      return '.monthly-on-the-third-week';
    case 8:
      return '.monthly-on-the-fourth-week';
    case 9:
      return '.monthly-on-the-last-week';
    case 10:
      return '.yearly';
    default:
      return '.none';
  }
}
