/** WalkSafe types: trusted contacts, walks, safety tips, history. */
export interface Contact { id: string; name: string; relation: string; phone: string; isDemo: boolean; }
export type WalkStatus = 'active' | 'safe' | 'overdue';
export interface Walk { id: string; destination: string; etaMinutes: number; startedAt: number; status: WalkStatus; contactIds: string[]; isDemo: boolean; }
export interface Tip { id: string; title: string; body: string; }
export interface TipRequest { destination: string; etaMinutes: number; timeLabel: string; }
export interface HistoryEntry { id: string; at: number; title: string; walkId: string | null; }
export interface UserProfile { uid: string; name: string | null; email: string | null; photo: string | null; provider: string | null; }
export const DISCLAIMER = 'WalkSafe is not an emergency service. If you are in danger, call your local emergency number right away.';
export const SAMPLE_DESTINATIONS = ['Home', 'Campus library', 'Bus stop on Main Street', 'Friend place nearby', 'Gym'] as const;
export function formatCountdown(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(s / 60); const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}
