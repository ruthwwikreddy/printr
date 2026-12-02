import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, jakarta, mono, SPRINGS } from './DesignTokens';

export const EditorialCanvas: React.FC<{
  children: React.ReactNode;
  accentGlow?: 'none' | 'emerald' | 'cobalt';
}> = ({ children, accentGlow = 'none' }) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        overflow: 'hidden',
      }}
    >
      {accentGlow !== 'none' && (
        <div
          style={{
            position: 'absolute',
            width: 820,
            height: 820,
            borderRadius: '50%',
            left: '50%',
            top: '56%',
            transform: 'translate(-50%, -50%)',
            background:
              accentGlow === 'emerald'
                ? 'radial-gradient(circle, rgba(16,185,129,0.11) 0%, rgba(16,185,129,0) 68%)'
                : 'radial-gradient(circle, rgba(0,68,255,0.10) 0%, rgba(0,68,255,0) 68%)',
          }}
        />
      )}
      {children}
    </AbsoluteFill>
  );
};

interface PhoneFrameProps {
  imagePath: string;
  nextImagePath?: string;
  nextImageOpacity?: number;
  width?: number;
  height?: number;
  scale?: number;
  rotateY?: number;
  rotateX?: number;
  translateY?: number;
  translateX?: number;
  scrollY?: number;
  children?: React.ReactNode;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  imagePath,
  nextImagePath,
  nextImageOpacity = 0,
  width = 430,
  height = 880,
  scale = 1,
  translateY = 0,
  translateX = 0,
  scrollY = 0,
  children,
}) => {
  const islandWidth = Math.round(width * 0.26);
  const islandHeight = Math.round(width * 0.062);

  return (
    <div
      style={{
        width,
        height,
        borderRadius: Math.round(width * 0.128),
        backgroundColor: '#111114',
        padding: Math.max(8, Math.round(width * 0.026)),
        boxShadow:
          '0 32px 72px -16px rgba(9,9,11,0.24), 0 12px 28px -8px rgba(9,9,11,0.12)',
        transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale})`,
        position: 'relative',
        isolation: 'isolate',
      }}
    >
      {/* Screen */}
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: Math.round(width * 0.102),
          overflow: 'hidden',
          backgroundColor: '#FFFFFF',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Dedicated iOS Status Bar + Dynamic Island (never overlaps app UI) */}
        <div
          style={{
            height: Math.max(32, Math.round(width * 0.105)),
            backgroundColor: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: `0 ${Math.round(width * 0.065)}px`,
            flexShrink: 0,
            position: 'relative',
            borderBottom: '1px solid rgba(9,9,11,0.04)',
          }}
        >
          <span
            style={{
              fontFamily: jakarta.fontFamily,
              fontSize: Math.max(10, Math.round(width * 0.032)),
              fontWeight: 700,
              color: COLORS.ink,
              letterSpacing: '-0.02em',
            }}
          >
            9:41
          </span>

          {/* Dynamic Island centered inside dedicated status bar */}
          <div
            style={{
              width: islandWidth,
              height: islandHeight,
              borderRadius: 999,
              backgroundColor: '#09090B',
            }}
          />

          {/* Crisp minimal battery / signal indicator */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <div
              style={{
                width: Math.max(14, Math.round(width * 0.046)),
                height: Math.max(8, Math.round(width * 0.024)),
                borderRadius: 3,
                border: '1.5px solid #09090B',
                padding: 1.5,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: 1.5,
                  backgroundColor: '#09090B',
                }}
              />
            </div>
          </div>
        </div>

        {/* App Viewport cleanly below status bar */}
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden', backgroundColor: '#FFFFFF' }}>
          <Img
            src={staticFile(imagePath)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'top center',
              display: 'block',
              transform: `translateY(${scrollY}px)`,
            }}
          />
          {nextImagePath && nextImageOpacity > 0 && (
            <Img
              src={staticFile(nextImagePath)}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'top center',
                opacity: nextImageOpacity,
                transform: `translateY(${scrollY}px)`,
              }}
            />
          )}
          {children}
        </div>
      </div>
    </div>
  );
};

interface BrowserFrameProps {
  imagePath: string;
  url?: string;
  width?: number;
  height?: number;
  scale?: number;
  rotateY?: number;
  rotateX?: number;
  translateY?: number;
  translateX?: number;
  imageScale?: number;
  imageOffsetY?: number;
  imageOffsetX?: number;
  children?: React.ReactNode;
}

export const BrowserFrame: React.FC<BrowserFrameProps> = ({
  imagePath,
  url = 'printr.ruthwikreddy.live',
  width = 960,
  height = 640,
  scale = 1,
  translateY = 0,
  translateX = 0,
  imageScale = 1,
  imageOffsetY = 0,
  imageOffsetX = 0,
  children,
}) => {
  return (
    <div
      style={{
        width,
        height,
        borderRadius: 22,
        backgroundColor: '#FFFFFF',
        border: '1.5px solid #E4E4E7',
        overflow: 'hidden',
        boxShadow:
          '0 32px 76px -14px rgba(9,9,11,0.18), 0 12px 26px -6px rgba(9,9,11,0.08)',
        transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale})`,
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        isolation: 'isolate',
      }}
    >
      {/* Browser Chrome */}
      <div
        style={{
          height: 44,
          backgroundColor: '#FAFAFA',
          borderBottom: '1px solid #E4E4E7',
          display: 'flex',
          alignItems: 'center',
          padding: '0 18px',
          gap: 10,
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', gap: 7 }}>
          <span style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#E4E4E7' }} />
          <span style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#E4E4E7' }} />
          <span style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#E4E4E7' }} />
        </div>
        <div
          style={{
            marginLeft: 12,
            flex: 1,
            maxWidth: 420,
            height: 26,
            borderRadius: 999,
            backgroundColor: '#FFFFFF',
            border: '1px solid #E4E4E7',
            display: 'flex',
            alignItems: 'center',
            padding: '0 14px',
            fontFamily: mono.fontFamily,
            fontSize: 12,
            color: COLORS.inkSecondary,
          }}
        >
          {url}
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflow: 'hidden', position: 'relative', backgroundColor: '#FFF' }}>
        <Img
          src={staticFile(imagePath)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'top left',
            transform: `translate(${imageOffsetX}px, ${imageOffsetY}px) scale(${imageScale})`,
            transformOrigin: 'top center',
          }}
        />
        {children}
      </div>
    </div>
  );
};

export const TapRipple: React.FC<{
  x: number | string;
  y: number | string;
  triggerFrame: number;
  color?: string;
}> = ({ x, y, triggerFrame, color = COLORS.ink }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rel = frame - triggerFrame;
  if (rel < 0 || rel > 26) return null;

  const p = spring({ frame: rel, fps, config: { damping: 18, stiffness: 160 } });
  const ringScale = interpolate(p, [0, 1], [0.25, 2.2]);
  const ringOpacity = interpolate(rel, [0, 6, 26], [0, 0.85, 0], {
    extrapolateRight: 'clamp',
  });
  const dotScale = interpolate(rel, [0, 4, 14], [0.6, 1.15, 0], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: '50%',
          border: `3px solid ${color}`,
          opacity: ringOpacity,
          transform: `scale(${ringScale})`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: 18,
          height: 18,
          borderRadius: '50%',
          backgroundColor: color,
          opacity: ringOpacity,
          transform: `translate(-50%, -50%) scale(${dotScale})`,
        }}
      />
    </div>
  );
};

export interface PointerKeyframe {
  frame: number;
  x: number;
  y: number;
  click?: boolean;
}

export const AnimatedCursor: React.FC<{
  keyframes: PointerKeyframe[];
}> = ({ keyframes }) => {
  const frame = useCurrentFrame();
  if (keyframes.length === 0) return null;

  const frames = keyframes.map((k) => k.frame);
  const xs = keyframes.map((k) => k.x);
  const ys = keyframes.map((k) => k.y);

  const curX =
    keyframes.length === 1
      ? xs[0]
      : interpolate(frame, frames, xs, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const curY =
    keyframes.length === 1
      ? ys[0]
      : interpolate(frame, frames, ys, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  let pressScale = 1;
  for (const kf of keyframes) {
    if (kf.click && Math.abs(frame - kf.frame) <= 5) {
      pressScale = interpolate(Math.abs(frame - kf.frame), [0, 5], [0.82, 1], {
        extrapolateRight: 'clamp',
      });
    }
  }

  const fadeIn = interpolate(frame, [keyframes[0].frame - 6, keyframes[0].frame + 4], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        left: `${curX}%`,
        top: `${curY}%`,
        transform: `translate(-6px, -4px) scale(${pressScale})`,
        opacity: fadeIn,
        zIndex: 60,
        pointerEvents: 'none',
        filter: 'drop-shadow(0 8px 14px rgba(0,0,0,0.28))',
      }}
    >
      <svg width="40" height="40" viewBox="0 0 28 28" fill="none">
        <path
          d="M5.5 3.5L22.5 13.5L14.5 16L11 23.5L5.5 3.5Z"
          fill="#09090B"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export const FloatingBadge: React.FC<{
  label: string;
  sub?: string;
  delay?: number;
  tone?: 'dark' | 'light' | 'emerald' | 'cobalt';
  style?: React.CSSProperties;
}> = ({ label, sub, delay = 0, tone = 'light', style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({ frame: frame - delay, fps, config: SPRINGS.bouncy });
  const floatY = Math.sin((frame - delay) * 0.08) * 4;
  const opacity = interpolate(pop, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' });
  const scale = interpolate(pop, [0, 1], [0.6, 1]);

  const bg =
    tone === 'dark'
      ? COLORS.ink
      : tone === 'emerald'
      ? COLORS.emeraldSoft
      : tone === 'cobalt'
      ? COLORS.cobaltSoft
      : '#FFFFFF';
  const fg =
    tone === 'dark'
      ? '#FFFFFF'
      : tone === 'emerald'
      ? '#065F46'
      : tone === 'cobalt'
      ? COLORS.cobalt
      : COLORS.ink;
  const border =
    tone === 'dark'
      ? COLORS.ink
      : tone === 'emerald'
      ? '#A7F3D0'
      : tone === 'cobalt'
      ? '#C7D2FE'
      : COLORS.border;

  return (
    <div
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 2,
        padding: '12px 18px',
        borderRadius: 16,
        backgroundColor: bg,
        color: fg,
        border: `1.5px solid ${border}`,
        boxShadow: '0 14px 34px rgba(9,9,11,0.1)',
        fontFamily: jakarta.fontFamily,
        opacity,
        transform: `translateY(${floatY}px) scale(${scale})`,
        ...style,
      }}
    >
      <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: '-0.02em' }}>{label}</span>
      {sub && (
        <span style={{ fontSize: 13, fontWeight: 500, opacity: 0.72 }}>{sub}</span>
      )}
    </div>
  );
};
