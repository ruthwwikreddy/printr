import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, jakarta, mono, SPRINGS } from '../components/DesignTokens';
import { EditorialCanvas, FloatingBadge } from '../components/DeviceFrames';
import { KineticHeadline } from '../components/KineticText';

const CHAOS_NODES = [
  { label: 'WhatsApp PDF', sub: '"Bro print this"', x: -330, y: -230, delay: 16, tone: 'light' as const },
  { label: 'USB Pendrive', sub: 'Virus / Not detected', x: 320, y: -200, delay: 20, tone: 'light' as const },
  { label: 'Manual Cash', sub: 'Change? ₹14?', x: -350, y: 20, delay: 24, tone: 'light' as const },
  { label: 'Wrong Pages', sub: 'Pages 3–9 only!!', x: 340, y: 40, delay: 28, tone: 'light' as const },
  { label: 'Long Queue', sub: '12 people waiting', x: -240, y: 250, delay: 32, tone: 'dark' as const },
  { label: 'Zero Tracking', sub: 'Is it printed yet?', x: 250, y: 260, delay: 36, tone: 'light' as const },
];

export const Scene1Hook: React.FC<{ isLandscape?: boolean }> = ({ isLandscape = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phone / counter card rises from bottom like reference frames 1-6
  const phoneRise = spring({ frame: frame - 8, fps, config: SPRINGS.smooth });
  const phoneY = interpolate(phoneRise, [0, 1], [520, 0]);
  const phoneScale = interpolate(frame, [45, 105], [1, 1.08], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Subtle camera upward exit push at end of scene
  const exitLift = interpolate(frame, [90, 105], [0, -60], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <EditorialCanvas>
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          gap: isLandscape ? 56 : 36,
          padding: isLandscape ? '40px 80px' : '210px 96px 320px 48px',
          transform: `translateY(${exitLift}px)`,
        }}
      >
        <KineticHeadline
          words={[
            { text: 'Most', muted: true },
            { text: 'print', muted: true },
            { text: 'counters', muted: true },
            { text: 'still', breakBefore: !isLandscape },
            { text: 'run', bold: true },
            { text: 'on', muted: true },
            { text: 'chaos.', bold: true, accent: 'pill' },
          ]}
          fontSize={isLandscape ? 72 : 76}
          staggerFrames={3}
          maxWidth={isLandscape ? 1400 : 920}
        />

      {/* Center hero phone + radiating chaos badges (like reference frames 2-6) */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          transform: `translateY(${exitLift * 0.4}px) scale(${phoneScale})`,
        }}
      >
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {CHAOS_NODES.map((node) => {
            const spread = spring({ frame: frame - node.delay, fps, config: SPRINGS.bouncy });
            const nx = interpolate(spread, [0, 1], [0, isLandscape ? node.x * 1.45 : node.x]);
            const ny = interpolate(spread, [0, 1], [40, isLandscape ? node.y * 0.78 : node.y]);
            return (
              <div
                key={node.label}
                style={{
                  position: 'absolute',
                  transform: `translate(${nx}px, ${ny}px)`,
                  zIndex: 4,
                }}
              >
                <FloatingBadge label={node.label} sub={node.sub} delay={node.delay} tone={node.tone} />
              </div>
            );
          })}

          {/* Sleek Monochrome Counter Phone Silhouette */}
          <div
            style={{
              width: isLandscape ? 300 : 340,
              height: isLandscape ? 460 : 540,
              borderRadius: 48,
              backgroundColor: '#09090B',
              padding: 12,
              boxShadow: '0 40px 80px rgba(9,9,11,0.28)',
              transform: `translateY(${phoneY}px)`,
              zIndex: 10,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div
              style={{
                flex: 1,
                borderRadius: 38,
                backgroundColor: '#18181B',
                padding: 24,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                border: '1px solid #27272A',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: mono.fontFamily, fontSize: 13, color: '#A1A1AA' }}>COUNTER #1</span>
                <span
                  style={{
                    fontFamily: jakarta.fontFamily,
                    fontSize: 12,
                    fontWeight: 700,
                    color: '#FCA5A5',
                    backgroundColor: 'rgba(239,68,68,0.16)',
                    padding: '4px 10px',
                    borderRadius: 999,
                  }}
                >
                  14 UNREAD
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {['final_v2_PRINT.pdf', 'IMG_9482_front.jpg', 'notes_urgnt(1).pdf', 'resume_latest_final.pdf'].map(
                  (msg, idx) => {
                    const msgPop = spring({ frame: frame - (14 + idx * 5), fps, config: SPRINGS.snappy });
                    return (
                      <div
                        key={msg}
                        style={{
                          backgroundColor: '#27272A',
                          borderRadius: 14,
                          padding: '12px 14px',
                          color: '#FAFAFA',
                          fontFamily: jakarta.fontFamily,
                          fontSize: 14,
                          fontWeight: 600,
                          opacity: interpolate(msgPop, [0, 0.5], [0, 1], { extrapolateRight: 'clamp' }),
                          transform: `translateY(${interpolate(msgPop, [0, 1], [16, 0])}px)`,
                          display: 'flex',
                          justifyContent: 'space-between',
                        }}
                      >
                        <span>{msg}</span>
                        <span style={{ color: '#71717A', fontFamily: mono.fontFamily, fontSize: 12 }}>? pgs</span>
                      </div>
                    );
                  }
                )}
              </div>

              <div
                style={{
                  borderTop: '1px solid #27272A',
                  paddingTop: 14,
                  fontFamily: mono.fontFamily,
                  fontSize: 13,
                  color: '#71717A',
                  textAlign: 'center',
                }}
              >
                &quot;Wait 10 mins, checking mail...&quot;
              </div>
            </div>
          </div>
        </div>
      </div>
      </AbsoluteFill>
    </EditorialCanvas>
  );
};
