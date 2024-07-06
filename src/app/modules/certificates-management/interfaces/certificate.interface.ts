export interface Certificate<catType> {
  id: number;
  title: string;
  validity: number;
  notes: string;
  category: catType;
  subCategory: catType;
}
