import { BaseApi } from './base.api.js';
import type { ApiEnvelope, Note, CreateNotePayload, UpdateNotePayload } from '../types/index.js';

export class NotesApi extends BaseApi {
  async create(payload: CreateNotePayload): Promise<ApiEnvelope<Note>> {
    return this.post<Note>('notes', { form: { ...payload } });
  }

  async getAll(): Promise<ApiEnvelope<Note[]>> {
    return this.get<Note[]>('notes');
  }

  async getById(id: string): Promise<ApiEnvelope<Note>> {
    return this.get<Note>(`notes/${id}`);
  }

  async update(id: string, payload: UpdateNotePayload): Promise<ApiEnvelope<Note>> {
    return this.put<Note>(`notes/${id}`, { form: { ...payload } });
  }

  async updateStatus(id: string, completed: boolean): Promise<ApiEnvelope<Note>> {
    return this.patch<Note>(`notes/${id}`, { form: { completed } });
  }

  async remove(id: string): Promise<ApiEnvelope<unknown>> {
    return this.delete(`notes/${id}`);
  }

  async removeAll(): Promise<void> {
    const allNotes = await this.getAll();
    if (allNotes.success && Array.isArray(allNotes.data)) {
      await Promise.all(allNotes.data.map((note) => this.remove(note.id)));
    }
  }
}
