import { Injectable, signal, computed, effect } from '@angular/core';
import { Reminder, SortOrder } from './reminder.model';

const STORAGE_KEY = 'reminder.angular.v1';

function uid() {
  return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 9);
}

@Injectable({ providedIn: 'root' })
export class ReminderService {
  private _list = signal<Reminder[]>([]);

  list = computed(() => this._list());

  constructor() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        this._list.set(JSON.parse(raw));
      } catch {}
    }

    effect(() => {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(this._list())); } catch {}
    });
  }

  getAll() { return this.list(); }

  find(id: string) { return this._list().find(r => r.id === id) ?? null; }

  create(data: { title: string; time?: string; notes?: string }) {
    const now = new Date().toISOString();
    const r: Reminder = { id: uid(), title: data.title, time: data.time, notes: data.notes, completed: false, createdAt: now, updatedAt: now };
    this._list.update(list => [r, ...list]);
    return r;
  }

  update(id: string, patch: Partial<Reminder>) {
    let updated: Reminder | null = null;
    this._list.update(list => list.map(it => it.id === id ? (updated = { ...it, ...patch, updatedAt: new Date().toISOString() }) : it));
    return updated;
  }

  remove(id: string) {
    let removed: Reminder | null = null;
    this._list.update(list => list.filter(it => { if (it.id === id) { removed = it; return false; } return true; }));
    return removed;
  }

  toggleComplete(id: string) {
    const found = this.find(id);
    if (!found) return null;
    return this.update(id, { completed: !found.completed });
  }

  search(q: string) {
    const term = q?.trim().toLowerCase();
    if (!term) return this.getAll();
    return this._list().filter(r => (r.title || '').toLowerCase().includes(term) || (r.notes || '').toLowerCase().includes(term));
  }

  sort(order: SortOrder) {
    const copy = [...this._list()];
    switch (order) {
      case 'timeAsc': copy.sort((a,b)=> (a.time||'').localeCompare(b.time||'')); break;
      case 'timeDesc': copy.sort((a,b)=> (b.time||'').localeCompare(a.time||'')); break;
      case 'createdAsc': copy.sort((a,b)=> a.createdAt.localeCompare(b.createdAt)); break;
      default: copy.sort((a,b)=> b.createdAt.localeCompare(a.createdAt));
    }
    return copy;
  }
}
