export interface IUser {
  email: string;
  nameKanji: string;
  nameFamilyKanji: string;
  nameKatakana: string;
  nameFamilyKatakana: string;
  id: number;
  access_token: string;
  permissions: string[];
  // language: 'en' | 'jp';
}
export interface ILoginUser {
  email: string;
  password: string;
}
export interface AttendanceTime {
  id: number;
  actual_arrival?: number;
  actual_departure?: number;
}
