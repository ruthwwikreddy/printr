import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, jakarta, mono, SPRINGS } from '../components/DesignTokens';
import { EditorialCanvas } from '../components/DeviceFrames';
import { KineticHeadline } from '../components/KineticText';

const ORBIT_PILLS = [
  { label: 'PDF · JPG · PNG', x: -250, y: -190 },
  { label: 'Direct UPI QR', x: 240, y: -170 },
  { label: '0% Fee', x: -270, y: 20 },
  { label: 'CUPS + Win32', x: 265, y: 30 },
  { label: 'MIT Open Source', x: 0, y: -260 },
];

export const Scene6Finale: React.FC<{ isLandscape?: boolean }> = ({ isLandscape = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Mirrors reference frames 29-38:
  // 0..42: Orbit pills hover then get pulled into the open Printr Box/Printer icon
  // 42..58: Lid snaps shut (sfx_snap!) -> transforms into solid Printr mark
  // 58..135: Tagline + GitHub/Live URL CTA reveals cleanly

  const pullProgress = spring({ frame: frame - 18, fps, config: { damping: 18, stiffness: 120 } });
  const lidAngle = interpolate(
    spring({ frame: frame - 40, fps, config: SPRINGS.snappy }),
    [0, 1],
    [-46, 0]
  );
  const boxScale = spring({ frame: frame - 6, fps, config: SPRINGS.bouncy });
  const snapPulse =
    frame >= 44 && frame <= 62
      ? interpolate(frame, [44, 50, 62], [1, 1.12, 1], { extrapolateRight: 'clamp' })
      : 1;

  const ctaReveal = spring({ frame: frame - 64, fps, config: SPRINGS.smooth });
  const ctaY = interpolate(ctaReveal, [0, 1], [32, 0]);
  const ctaOpacity = interpolate(ctaReveal, [0, 0.5], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <EditorialCanvas accentGlow="emerald">
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: isLandscape ? 60 : '200px 96px 320px 48px',
          gap: 36,
        }}
      >
        {/* Tactile Printr Box / Printer Mark with Hinged Lid */}
        <div
          style={{
            position: 'relative',
            width: 240,
            height: 240,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${boxScale * snapPulse})`,
          }}
        >
          {/* Converging Feature Pills */}
          {ORBIT_PILLS.map((pill, i) => {
            const px = interpolate(pullProgress, [0, 1], [pill.x, 0]);
            const py = interpolate(pullProgress, [0, 1], [pill.y, -10]);
            const pScale = interpolate(pullProgress, [0, 0.75, 1], [1, 0.85, 0]);
            const pOpacity = interpolate(pullProgress, [0, 0.8, 1], [1, 0.9, 0]);
            return (
              <div
                key={pill.label}
                style={{
                  position: 'absolute',
                  padding: '10px 16px',
                  borderRadius: 14,
                  backgroundColor: i % 2 === 0 ? COLORS.ink : '#FFFFFF',
                  color: i % 2 === 0 ? '#FFFFFF' : COLORS.ink,
                  border: `1.5px solid ${COLORS.border}`,
                  fontFamily: jakarta.fontFamily,
                  fontSize: 15,
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                  boxShadow: '0 12px 28px rgba(9,9,11,0.12)',
                  transform: `translate(${px}px, ${py}px) scale(${pScale})`,
                  opacity: pOpacity,
                  zIndex: 5,
                }}
              >
                {pill.label}
              </div>
            );
          })}

          {/* Printr Logo Square Container */}
          <div
            style={{
              width: 176,
              height: 176,
              borderRadius: 42,
              backgroundColor: COLORS.ink,
              boxShadow: '0 32px 68px rgba(9,9,11,0.28)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              zIndex: 10,
            }}
          >
            {/* Hinged top cap */}
            <div
              style={{
                position: 'absolute',
                top: -8,
                left: 14,
                right: 14,
                height: 26,
                borderRadius: 14,
                backgroundColor: '#27272A',
                transformOrigin: 'left bottom',
                transform: `rotate(${lidAngle}deg)`,
                border: '1.5px solid rgba(255,255,255,0.15)',
              }}
            />

            {/* Crisp SVG Printer Icon */}
            <svg width="82" height="82" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 6 2 18 2 18 9" />
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
              <rect x="6" y="14" width="12" height="8" />
            </svg>
          </div>
        </div>

        {/* Brand Wordmark + Kinetic Tagline */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 20,
          }}
        >
          <div
            style={{
              fontFamily: jakarta.fontFamily,
              fontSize: isLandscape ? 88 : 96,
              fontWeight: 800,
              letterSpacing: '-0.05em',
              color: COLORS.ink,
              lineHeight: 1,
              opacity: interpolate(spring({ frame: frame - 48, fps, config: SPRINGS.snappy }), [0, 0.5], [0, 1], {
                extrapolateRight: 'clamp',
              }),
            }}
          >
            Printr
          </div>

          <KineticHeadline
            words={[
              { text: 'Autonomous', bold: true },
              { text: 'printing OS.', bold: true },
              { text: 'Open', muted: true, breakBefore: !isLandscape },
              { text: 'source.', muted: true },
            ]}
            startFrame={56}
            fontSize={isLandscape ? 46 : 48}
            staggerFrames={3}
          />
        </div>

        {/* Bottom CTA Pills */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 14,
            marginTop: 14,
            opacity: ctaOpacity,
            transform: `translateY(${ctaY}px)`,
          }}
        >
          <div
            style={{
              padding: '16px 28px',
              borderRadius: 999,
              backgroundColor: COLORS.ink,
              color: '#FFFFFF',
              fontFamily: mono.fontFamily,
              fontSize: 18,
              fontWeight: 600,
              boxShadow: '0 16px 36px rgba(9,9,11,0.2)',
            }}
          >
            github.com/ruthwwikreddy/printr
          </div>
          <div
            style={{
              padding: '16px 28px',
              borderRadius: 999,
              backgroundColor: '#FFFFFF',
              color: COLORS.ink,
              border: `1.5px solid ${COLORS.border}`,
              fontFamily: mono.fontFamily,
              fontSize: 18,
              fontWeight: 600,
            }}
          >
            printr.ruthwikreddy.live
          </div>
        </div>
      </AbsoluteFill>
    </EditorialCanvas>
  );
};
