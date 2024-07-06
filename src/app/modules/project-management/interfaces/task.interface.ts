import { Entry } from './entry.interface';

export interface Task {
  description: string;
  end: string;
  entries: Entry[];
  estimatedHours: number;
  id: number;
  links: { id: number; url: string }[];
  name: string;
  priority: number;
  productivity: number;
  quality: number;
  start: string;
  status: number;
  totalTimeEntries: number;
  progress: number;
  projectName: { id: number; name: string; color: string };
  employee?: assignedMember;
}
export interface assignedMember {
  id: number;
  image: string;
  nameFamilyKanji: string;
  nameFamilyKatakana: string;
  nameKanji: string;
  nameKatakana: string;
  productivityForEachProject: number;
  qualityForEachProject: number;
  userId: number;
}
