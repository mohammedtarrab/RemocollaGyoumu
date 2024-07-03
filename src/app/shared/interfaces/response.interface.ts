export interface Response<T> {
  data: T;
  meta?: {
    current_page: number;
    last_page: number;
  };
  monthStart?: string;
  monthEndDate?: string;
}
