import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, mono, SPRINGS } from '../components/DesignTokens';
import { BrowserFrame, EditorialCanvas, FloatingBadge, PhoneFrame } from '../components/DeviceFrames';
import { KineticHeadline } from '../components/KineticText';

export const Scene2Landing: React.FC<{ isLandscape?: boolean }> = ({ isLandscape = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const browserIn = spring({ frame: frame - 8, fps, config: SPRINGS.smooth });
  const browserY = interpolate(browserIn, [0, 1], [260, 0]);
  const browserRotateY = interpolate(frame, [0, 120], [-6, 4]);
  const browserScale = interpolate(frame, [20, 110], [0.97, 1.03], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Switch between landing-hero.png and landing-features.png smoothly mid-scene
  const showFeatures = frame >= 66;
  const scrollPan = interpolate(frame, [66, 115], [0, -40], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const mobileIn = spring({ frame: frame - 24, fps, config: SPRINGS.bouncy });
  const mobileX = interpolate(mobileIn, [0, 1], [220, 0]);

  return (
    <EditorialCanvas accentGlow="emerald">
      {isLandscape ? (
        <>
          <AbsoluteFill
            style={{
              padding: '0 80px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              justifyContent: 'center',
            }}
          >
            <div style={{ maxWidth: 580 }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 16px',
                  borderRadius: 999,
                  backgroundColor: COLORS.bgMuted,
                  border: `1px solid ${COLORS.border}`,
                  fontFamily: mono.fontFamily,
                  fontSize: 14,
                  fontWeight: 600,
                  color: COLORS.ink,
                  marginBottom: 22,
                }}
              >
                <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: COLORS.emerald }} />
                PRINTR · MIT OPEN SOURCE
              </div>

              <KineticHeadline
                words={[
                  { text: 'What if', muted: true },
                  { text: 'any printer', bold: true },
                  { text: 'ran', breakBefore: true },
                  { text: 'itself?', bold: true, accent: 'emerald' },
                ]}
                fontSize={70}
                align="left"
                staggerFrames={3}
              />

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 34 }}>
                <FloatingBadge label="< 2s Dispatch" sub="Self-hosted Next.js + Agent" delay={26} tone="dark" />
                <FloatingBadge label="0% Platform Fee" sub="MIT Licensed" delay={36} tone="emerald" />
              </div>
            </div>
          </AbsoluteFill>

          <AbsoluteFill
            style={{
              justifyContent: 'center',
              alignItems: 'flex-end',
              paddingRight: 110,
            }}
          >
            <div style={{ position: 'relative' }}>
              <BrowserFrame
                imagePath={showFeatures ? 'screens/landing-features.png' : 'screens/landing-hero.png'}
                url="printr.ruthwikreddy.live"
                width={940}
                height={610}
                translateY={browserY}
                scale={browserScale}
                rotateY={browserRotateY}
                rotateX={3}
                imageOffsetY={showFeatures ? scrollPan : 0}
              />

              <div
                style={{
                  position: 'absolute',
                  right: -28,
                  bottom: -34,
                  transform: `translateX(${mobileX}px)`,
                  zIndex: 20,
                }}
              >
                <PhoneFrame
                  imagePath="screens/landing-mobile.png"
                  width={236}
                  height={484}
                  rotateY={-10}
                  rotateX={4}
                />
              </div>
            </div>
          </AbsoluteFill>
        </>
      ) : (
        <AbsoluteFill
          style={{
            padding: '210px 100px 330px 48px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 42,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '8px 16px',
                borderRadius: 999,
                backgroundColor: COLORS.bgMuted,
                border: `1px solid ${COLORS.border}`,
                fontFamily: mono.fontFamily,
                fontSize: 14,
                fontWeight: 600,
                color: COLORS.ink,
                marginBottom: 18,
              }}
            >
              <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: COLORS.emerald }} />
              PRINTR · MIT OPEN SOURCE
            </div>

            <KineticHeadline
              words={[
                { text: 'What if', muted: true },
                { text: 'any printer', bold: true },
                { text: 'ran', breakBefore: true },
                { text: 'itself?', bold: true, accent: 'emerald' },
              ]}
              fontSize={68}
              align="center"
              staggerFrames={3}
            />
          </div>

          <div style={{ position: 'relative' }}>
            <BrowserFrame
              imagePath={showFeatures ? 'screens/landing-features.png' : 'screens/landing-hero.png'}
              url="printr.ruthwikreddy.live"
              width={820}
              height={530}
              translateY={browserY}
              scale={browserScale}
              rotateY={browserRotateY}
              rotateX={3}
              imageOffsetY={showFeatures ? scrollPan : 0}
            />

            <div
              style={{
                position: 'absolute',
                right: -24,
                bottom: -36,
                transform: `translateX(${mobileX}px)`,
                zIndex: 20,
              }}
            >
              <PhoneFrame
                imagePath="screens/landing-mobile.png"
                width={215}
                height={440}
                rotateY={-10}
                rotateX={4}
              />
            </div>

            <FloatingBadge
              label="< 2s Dispatch"
              sub="0% Platform Fee · Self-Hosted"
              tone="dark"
              delay={34}
              style={{
                position: 'absolute',
                left: 14,
                bottom: -32,
                zIndex: 25,
              }}
            />
          </div>
        </AbsoluteFill>
      )}
    </EditorialCanvas>
  );
};
