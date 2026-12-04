import type { Tip, TipRequest } from './types';
/**
 * On-device demo safety tips engine. Deterministic, plain language,
 * built only from the destination, ETA and time label given. Output
 * shape matches the Python backend (POST /api/tips) so screens swap
 * DEMO for LIVE without changes. No medical or emergency claims.
 */
export function demoTips(req: TipRequest): Tip[] {
  const dest = (req.destination || 'your destination').trim();
  const eta = Math.max(1, Math.round(req.etaMinutes || 10));
  const night = /night|evening|late/i.test(req.timeLabel);
  const tips: Tip[] = [
    { id: 't1', title: 'Share before you go', body: `Tell a trusted contact you are heading to ${dest}, that it should take about ${eta} minutes, and when you will check in.` },
    { id: 't2', title: 'Stay on lit, busy streets', body: 'Choose well lit streets with other people around, even if the quieter shortcut looks a little faster.' },
    { id: 't3', title: 'Keep your phone ready', body: 'Keep your phone charged, volume on, and one ear free so you can hear traffic and people around you.' },
  ];
  if (night) tips.push({ id: 't4', title: 'Extra care after dark', body: 'After dark, stay where lights and open shops are, walk facing traffic, and check in halfway as well as at the end.' });
  if (eta > 20) tips.push({ id: 't5', title: 'Plan a halfway check in', body: `This walk is over 20 minutes, so set a halfway check in at about ${Math.round(eta / 2)} minutes.` });
  else tips.push({ id: 't5', title: 'Check in on arrival', body: `Tap I am safe as soon as you arrive at ${dest}, so your contacts know the walk ended well.` });
  return tips;
}
