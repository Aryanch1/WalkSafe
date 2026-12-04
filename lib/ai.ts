import { Platform } from 'react-native';
import { API_BASE, API_BASE_DEFAULT, backendUrl } from './config';
import { demoTips } from './tips';
import type { Tip, TipRequest } from './types';
/**
 * WalkSafe AI client. The Python backend serves POST /api/tips and
 * returns { tips, source }. When it does not answer, the call falls
 * back to the on-device demo engine and is labelled DEMO, so tips
 * always work and demo output is never presented as live.
 */
function baseUrl(): string { if (API_BASE) return API_BASE; if (Platform.OS === 'web') return ''; return API_BASE_DEFAULT; }
export function backendConfigured(): boolean { return backendUrl.trim().length > 0 || Platform.OS !== 'web'; }
async function postJson(path: string, body: unknown, timeoutMs = 12000): Promise<unknown | null> {
  const controller = new AbortController(); const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${baseUrl()}${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: controller.signal });
    if (!res.ok) return null; return (await res.json()) as unknown;
  } catch { return null; } finally { clearTimeout(timer); }
}
export interface TipsOutcome { tips: Tip[]; source: 'live' | 'demo'; }
export async function fetchTips(req: TipRequest): Promise<TipsOutcome> {
  const data = (await postJson('/api/tips', req)) as { tips?: Tip[]; source?: string } | null;
  if (data && Array.isArray(data.tips) && data.tips.length > 0) return { tips: data.tips, source: 'live' };
  return { tips: demoTips(req), source: 'demo' };
}
