import { useWindowDimensions } from 'react-native';
/**
 * WalkSafe design tokens.
 * Identity: deep navy #101B33 + coral #FF5A5F on ground #F6F7FB.
 * Display face Plus Jakarta Sans (700/800), different from FoundIt
 * (teal #0F766E, Outfit, flat underline tabs). Hero is a data hero:
 * concentric safety ring (SVG) with ETA countdown in the centre.
 * Navigation is a dark navy dock bar with a raised coral centre
 * Walk button. Cards radius 28 to 32. Refresh motif: ring pulse /
 * location pin ripple, replayed by a header button on web.
 */
export const palette = {
  ground: '#F6F7FB', groundDeep: '#E6E9F2',
  navy: '#101B33', navyDeep: '#0A1224', navySoft: '#1E2D4D', navyPale: '#E8ECF5',
  coral: '#FF5A5F', coralDeep: '#D63A3F', coralSoft: '#FFE3E4',
  ink: '#101B33', inkSoft: '#3D4A66', inkLight: '#7A869E',
  ok: '#15803D', okSoft: '#DCF2E3', warn: '#B45309', warnSoft: '#FDEECB',
  error: '#B42318', errorSoft: '#FDECEA', success: '#15803D', successSoft: '#DCF2E3',
  body: '#3D4A66', muted: '#98A2B8', line: 'rgba(16, 27, 51, 0.12)',
  surface: '#FFFFFF', glass: 'rgba(255, 255, 255, 0.62)', glassStrong: 'rgba(255, 255, 255, 0.88)',
  sheet: 'rgba(255, 255, 255, 0.94)', aurora: ['#F6F7FB', '#E8ECF5', '#FFE3E4'] as const,
} as const;
export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 } as const;
export const radii = { sm: 12, md: 18, card: 30, sheet: 38, pill: 999, input: 24 } as const;
export const font = { display: 'PlusJakartaSans_700Bold', displayHeavy: 'PlusJakartaSans_800ExtraBold', bold: 'PlusJakartaSans_700Bold' } as const;
export const type = {
  display: { fontFamily: font.displayHeavy, fontSize: 38, lineHeight: 44, letterSpacing: 0.2 },
  displayWide: { fontFamily: font.displayHeavy, fontSize: 52, lineHeight: 58, letterSpacing: 0.2 },
  title: { fontFamily: font.display, fontSize: 24, lineHeight: 30, letterSpacing: 0.2 },
  subtitle: { fontSize: 17, lineHeight: 24, fontWeight: '700' as const },
  body: { fontSize: 15, lineHeight: 22, fontWeight: '400' as const },
  bodyStrong: { fontSize: 15, lineHeight: 22, fontWeight: '700' as const },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: '600' as const, letterSpacing: 0.6 },
  label: { fontSize: 11, lineHeight: 14, fontWeight: '700' as const, letterSpacing: 1.1 },
} as const;
export const shadows = {
  card: { shadowColor: '#101B33', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.1, shadowRadius: 24, elevation: 6 },
  glow: { shadowColor: '#FF5A5F', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.35, shadowRadius: 18, elevation: 8 },
  float: { shadowColor: '#101B33', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.08, shadowRadius: 12, elevation: 3 },
} as const;
export type Breakpoint = 'compact' | 'medium' | 'wide' | 'desktop';
export interface Responsive { breakpoint: Breakpoint; width: number; contentMaxWidth: number; pad: number; columns: number; twoPane: boolean; display: typeof type.display | typeof type.displayWide; }
export function useResponsive(): Responsive {
  const { width } = useWindowDimensions();
  if (width < 600) return { breakpoint: 'compact', width, contentMaxWidth: width, pad: 20, columns: 1, twoPane: false, display: type.display };
  if (width < 840) return { breakpoint: 'medium', width, contentMaxWidth: 640, pad: 28, columns: 1, twoPane: false, display: type.displayWide };
  if (width < 1280) return { breakpoint: 'wide', width, contentMaxWidth: 1024, pad: 32, columns: 2, twoPane: true, display: type.displayWide };
  return { breakpoint: 'desktop', width, contentMaxWidth: 1120, pad: 40, columns: 3, twoPane: true, display: type.displayWide };
}
