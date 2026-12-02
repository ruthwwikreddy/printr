import { loadFont as loadJakarta } from '@remotion/google-fonts/PlusJakartaSans';
import { loadFont as loadMono } from '@remotion/google-fonts/JetBrainsMono';

export const jakarta = loadJakarta('normal', {
  weights: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
});

export const mono = loadMono('normal', {
  weights: ['400', '500', '600', '700'],
  subsets: ['latin'],
});

export const COLORS = {
  bg: '#FFFFFF',
  bgSubtle: '#FAFAFB',
  bgMuted: '#F4F4F6',
  ink: '#09090B',
  inkSecondary: '#52525B',
  inkMuted: '#A1A1AA',
  border: '#E4E4E7',
  emerald: '#10B981',
  emeraldSoft: '#ECFDF5',
  cobalt: '#0044FF',
  cobaltSoft: '#EEF2FF',
  rose: '#EF4444',
  roseSoft: '#FEF2F2',
  amber: '#F59E0B',
};

export const SPRINGS = {
  snappy: { damping: 20, stiffness: 220, mass: 0.9 },
  smooth: { damping: 26, stiffness: 140, mass: 1 },
  bouncy: { damping: 12, stiffness: 190, mass: 0.85 },
  heavy: { damping: 22, stiffness: 110, mass: 1.3 },
};
