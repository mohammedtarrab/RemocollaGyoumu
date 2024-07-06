export interface QueryParams {
  current_page?: number;
  last_page?: number;
  reset?: boolean;
  year?: string;
  month?: string;
  week?: number;
  day?: string;
  filter?: any;
}
export interface GridList {
  updateDate?: Function;
  updatePage: Function;
  updateFilter: Function;
}
