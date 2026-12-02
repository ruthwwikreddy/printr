import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, jakarta, mono, SPRINGS } from '../components/DesignTokens';
import { BrowserFrame, EditorialCanvas, FloatingBadge } from '../components/DeviceFrames';
import { KineticHeadline } from '../components/KineticText';

const ADMIN_TABS = [
  { id: 'lock', label: 'Password Gate', image: 'screens/admin-lock.png', metric: 'Session Auth', duration: 24 },
  { id: 'overview', label: 'Live Overview', image: 'screens/admin-overview.png', metric: '₹150 · Printer Ready', duration: 34 },
  { id: 'queue', label: 'Print Queue', image: 'screens/admin-queue.png', metric: 'Retry / Cancel Jobs', duration: 30 },
  { id: 'rates', label: 'Rates & UPI', image: 'screens/admin-rates.png', metric: 'Custom VPA & ₹/pg', duration: 27 },
  { id: 'agent', label: 'Counter Agent', image: 'screens/admin-agent.png', metric: 'Win · Mac · Linux', duration: 25 },
  { id: 'standee', label: 'QR Standee', image: 'screens/admin-standee.png', metric: '1-Click A4 Printout', duration: 25 },
];

export const Scene5AdminSuite: React.FC<{ isLandscape?: boolean }> = ({
  isLandscape = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Determine active tab from cumulative durations (total 195 frames)
  let acc = 0;
  let activeIdx = 0;
  let frameInTab = frame;
  for (let i = 0; i < ADMIN_TABS.length; i++) {
    if (frame < acc + ADMIN_TABS[i].duration || i === ADMIN_TABS.length - 1) {
      activeIdx = i;
      frameInTab = frame - acc;
      break;
    }
    acc += ADMIN_TABS[i].duration;
  }

  const currentTab = ADMIN_TABS[activeIdx];
  const cardPop = spring({ frame: frameInTab, fps, config: SPRINGS.snappy });
  const slideOffset = interpolate(cardPop, [0, 1], [28, 0]);

  const enter = spring({ frame: frame - 4, fps, config: SPRINGS.smooth });
  const browserScale = interpolate(enter, [0, 1], [0.88, 1]);

  return (
    <EditorialCanvas>
      <AbsoluteFill
        style={{
          padding: isLandscape ? '48px 80px' : '210px 96px 320px 48px',
          alignItems: 'center',
          justifyContent: 'center',
          gap: isLandscape ? 28 : 34,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div
            style={{
              fontFamily: mono.fontFamily,
              fontSize: 15,
              fontWeight: 700,
              color: COLORS.inkSecondary,
              letterSpacing: '0.08em',
              marginBottom: 14,
            }}
          >
            SHOP CONTROL CENTER · /ADMIN
          </div>

          <KineticHeadline
            words={[
              { text: 'Every order.', muted: true },
              { text: 'Every rate.', muted: true },
              { text: 'One', breakBefore: !isLandscape },
              { text: 'dashboard.', bold: true, accent: 'pill' },
            ]}
            fontSize={isLandscape ? 60 : 66}
            staggerFrames={3}
            maxWidth={isLandscape ? 1400 : 960}
          />

          {/* Animated Tab Pill Bar */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: 10,
              marginTop: isLandscape ? 24 : 30,
            }}
          >
            {ADMIN_TABS.slice(1).map((tab, idx) => {
              const isActive = idx + 1 === activeIdx;
              return (
                <div
                  key={tab.id}
                  style={{
                    padding: '10px 18px',
                    borderRadius: 999,
                    backgroundColor: isActive ? COLORS.ink : '#FFFFFF',
                    color: isActive ? '#FFFFFF' : COLORS.inkSecondary,
                    border: `1.5px solid ${isActive ? COLORS.ink : COLORS.border}`,
                    fontFamily: jakarta.fontFamily,
                    fontSize: 15,
                    fontWeight: 700,
                    boxShadow: isActive ? '0 10px 24px rgba(9,9,11,0.18)' : 'none',
                    transform: `scale(${isActive ? 1.06 : 1})`,
                  }}
                >
                  {tab.label}
                </div>
              );
            })}
          </div>
        </div>

        {/* Main Panoramic Browser Showcase */}
        <div
          style={{
            position: 'relative',
            transform: `scale(${browserScale}) translateY(${slideOffset}px)`,
          }}
        >
          <BrowserFrame
            imagePath={currentTab.image}
            url={`myshop.com/admin#${currentTab.id}`}
            width={isLandscape ? 1240 : 840}
            height={isLandscape ? 700 : 560}
            rotateX={2}
            rotateY={interpolate(frame, [0, 165], [-4, 4])}
          />

          <FloatingBadge
            label={currentTab.label}
            sub={currentTab.metric}
            tone="dark"
            delay={0}
            style={{
              position: 'absolute',
              right: isLandscape ? -32 : 24,
              bottom: isLandscape ? 32 : -44,
              zIndex: 25,
            }}
          />
        </div>
      </AbsoluteFill>
    </EditorialCanvas>
  );
};
