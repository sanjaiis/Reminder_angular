import { Routes } from '@angular/router';
import { ReminderComponent } from './reminder/reminder.component';

export const routes: Routes = [
	{ path: '', redirectTo: 'reminders', pathMatch: 'full' },
	{ path: 'reminders', component: ReminderComponent }
];
