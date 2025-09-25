import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ReminderService } from './reminder.service';
import { Reminder } from './reminder.model';

@Component({
  standalone: true,
  selector: 'app-reminder',
  imports: [CommonModule, FormsModule],
  templateUrl: './reminder.component.html',
  styleUrls: ['./reminder.component.scss']
})
export class ReminderComponent {
  private svc = inject(ReminderService);

  query = '';
  sortOrder: 'timeAsc'|'timeDesc'|'createdDesc'|'createdAsc' = 'createdDesc';
  editingId: string | null = null;

  title = '';
  time = '';
  notes = '';

  get filtered() {
    const q = this.query?.trim();
    let list = this.svc.getAll();
    if (q) list = this.svc.search(q);
    return this.svc.sort(this.sortOrder);
  }

  get currentTime() { return new Date().toLocaleTimeString(); }

  submit(){ const t = this.title.trim(); if(!t) return; this.svc.create({ title: t, time: this.time, notes: this.notes }); this.clearForm(); }
  clearForm(){ this.title=''; this.time=''; this.notes=''; this.editingId=null; }
  remove(id:string){ this.svc.remove(id); }
  edit(it: Reminder){ this.editingId = it.id; this.title = it.title; this.time = it.time ?? ''; this.notes = it.notes ?? ''; }
  saveEdit(){ if(!this.editingId) return; this.svc.update(this.editingId, { title: this.title, time: this.time, notes: this.notes }); this.clearForm(); }
  toggleComplete(id:string){ this.svc.toggleComplete(id); }

  isPast(time?: string|null){ if(!time) return false; const [hh,mm] = time.split(':').map(s=>parseInt(s,10)); if(isNaN(hh)||isNaN(mm)) return false; const now=new Date(); const cmp=new Date(now.getFullYear(),now.getMonth(),now.getDate(),hh,mm); return cmp.getTime() < now.getTime(); }
}
