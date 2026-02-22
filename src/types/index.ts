export type NoteCategory = 'Home' | 'Work' | 'Personal';

export interface Note {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  category: NoteCategory;
  created_at: string;
  updated_at: string;
  user_id: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
}

export interface UserWithToken extends User {
  token: string;
}

export interface Credentials {
  email: string;
  password: string;
  token: string;
}

export type ApiEnvelope<T = unknown> =
  | { success: true; status: number; message: string; data: T }
  | { success: false; status: number; message: string; data?: undefined };

export interface CreateNotePayload {
  title: string;
  description: string;
  category: NoteCategory;
}

export interface UpdateNotePayload {
  title: string;
  description: string;
  completed: boolean;
  category: NoteCategory;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}
