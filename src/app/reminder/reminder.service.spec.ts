import { TestBed } from '@angular/core/testing';
import { ReminderService } from './reminder.service';

describe('ReminderService', () => {
  let svc: ReminderService;
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [ReminderService] });
    svc = TestBed.inject(ReminderService);
    localStorage.removeItem('reminder.angular.v1');
  });

  it('creates/updates/removes', () => {
    const r = svc.create({ title: 't', time: '12:00' });
    expect(r).toBeTruthy();
  const u = svc.update(r.id, { title: 'x' });
  expect(u).not.toBeNull();
  expect((u as any).title).toBe('x');
    const d = svc.remove(r.id);
    expect(d).not.toBeNull();
  });
});
