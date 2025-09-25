export interface Reminder {
  id: string;
  title: string;
  time?: string; // HH:mm
  notes?: string;
  completed?: boolean;
  createdAt: string; // ISO
  updatedAt?: string; // ISO
}

export type SortOrder = 'timeAsc' | 'timeDesc' | 'createdAsc' | 'createdDesc';
