import type { Contact, Walk } from './types';
/** Seeded demo data, clearly labelled DEMO in the app and clearable in Settings. */
export function seedContacts(): Contact[] {
  return [
    { id: 'demo-c1', name: 'Priya Sharma', relation: 'Roommate', phone: '+1 555 0101', isDemo: true },
    { id: 'demo-c2', name: 'Marcus Lee', relation: 'Friend nearby', phone: '+1 555 0102', isDemo: true },
    { id: 'demo-c3', name: 'Elena Torres', relation: 'Family', phone: '+1 555 0103', isDemo: true },
  ];
}
export function seedWalks(): Walk[] {
  const now = Date.now();
  return [
    { id: 'demo-w1', destination: 'Campus library', etaMinutes: 15, startedAt: now - 86400000, status: 'safe', contactIds: ['demo-c1'], isDemo: true },
    { id: 'demo-w2', destination: 'Bus stop on Main Street', etaMinutes: 10, startedAt: now - 172800000, status: 'safe', contactIds: ['demo-c2'], isDemo: true },
  ];
}
