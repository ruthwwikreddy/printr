import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, jakarta, mono, SPRINGS } from '../components/DesignTokens';
import { AnimatedCursor, EditorialCanvas, FloatingBadge, PhoneFrame, TapRipple } from '../components/DeviceFrames';
import { KineticHeadline } from '../components/KineticText';

export const Scene4OptionSubmit: React.FC<{ isLandscape?: boolean }> = ({
  isLandscape = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timeline (156 frames = 5.2s):
  // 0..48: Default B&W (kiosk-2-configure-bw.png, ₹24) -> Cursor moves to "Full Color" & clicks at frame 38
  // 48..96: Full Color + Duplex + 2 Copies (kiosk-2-configure-color.png, ₹240) -> Cursor taps "Duplex" at 62, "+" Copies at 82
  // 96..156: Scrolls smoothly down to Submit button (kiosk-2-checkout.png) -> Cursor clicks "Pay ₹240.00 via UPI" at 128!

  // Smooth crossfade transitions between Optioning -> Color/Duplex -> Submit
  const bwToColorOpacity = interpolate(frame, [42, 50], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const colorToCheckoutOpacity = interpolate(frame, [92, 102], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const baseImage =
    frame < 92 ? 'screens/kiosk-2-configure-bw.png' : 'screens/kiosk-2-configure-color.png';
  const nextImage =
    frame < 92 ? 'screens/kiosk-2-configure-color.png' : 'screens/kiosk-2-checkout.png';
  const nextOpacity = frame < 92 ? bwToColorOpacity : colorToCheckoutOpacity;

  const enter = spring({ frame: frame - 4, fps, config: SPRINGS.smooth });
  const phoneY = interpolate(enter, [0, 1], [240, 0]);
  const submitPressed = frame >= 126 && frame <= 134;
  const pressScale = submitPressed ? 0.97 : 1;

  // Live Price Display Counter
  const livePrice = frame < 48 ? 24 : frame < 82 ? 120 : 240;
  const liveSpec =
    frame < 48 ? 'A4 · B&W · 12 pgs × 1' : frame < 82 ? 'A4 · Color · Duplex × 1' : 'A4 · Color · Duplex × 2';

  return (
    <EditorialCanvas>
      <AbsoluteFill
        style={{
          padding: isLandscape ? '0 80px' : '210px 96px 320px 48px',
          display: 'flex',
          flexDirection: isLandscape ? 'row' : 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: isLandscape ? 90 : 28,
        }}
      >
        <div
          style={{
            maxWidth: isLandscape ? 650 : 940,
            display: 'flex',
            flexDirection: 'column',
            alignItems: isLandscape ? 'flex-start' : 'center',
          }}
        >
          <div
            style={{
              fontFamily: mono.fontFamily,
              fontSize: 15,
              fontWeight: 700,
              color: COLORS.inkSecondary,
              letterSpacing: '0.08em',
              marginBottom: 14,
              textAlign: isLandscape ? 'left' : 'center',
            }}
          >
            STEP 02 · OPTIONS &amp; SUBMIT
          </div>

          <KineticHeadline
            words={[
              { text: 'Pick', muted: true },
              { text: 'options.', bold: true },
              { text: 'Price', muted: true, breakBefore: !isLandscape },
              { text: 'updates', bold: true },
              { text: 'live.', bold: true, accent: 'pill' },
              { text: 'Submit.', bold: true, accent: 'cobalt', breakBefore: isLandscape },
            ]}
            fontSize={isLandscape ? 68 : 66}
            align={isLandscape ? 'left' : 'center'}
            staggerFrames={3}
          />

          {/* Live Price Breakdown Card */}
          <div
            style={{
              marginTop: isLandscape ? 32 : 22,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 18,
              padding: '14px 22px',
              borderRadius: 18,
              backgroundColor: COLORS.ink,
              color: '#FFFFFF',
              boxShadow: '0 20px 44px rgba(9,9,11,0.18)',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontFamily: mono.fontFamily, fontSize: 12, color: '#A1A1AA' }}>
                {liveSpec}
              </span>
              <span style={{ fontFamily: jakarta.fontFamily, fontSize: 28, fontWeight: 800 }}>
                ₹{livePrice}.00
              </span>
            </div>
            <div
              style={{
                padding: '8px 14px',
                borderRadius: 12,
                backgroundColor: frame >= 126 ? COLORS.emerald : '#27272A',
                fontFamily: jakarta.fontFamily,
                fontSize: 14,
                fontWeight: 700,
              }}
            >
              {frame >= 126 ? 'Submitting Order →' : 'pdf-lib Verified'}
            </div>
          </div>
        </div>

        {/* Phone Mockup with Real Animated Cursor Tapping Options & Submit */}
        <div style={{ position: 'relative' }}>
          <PhoneFrame
            imagePath={baseImage}
            nextImagePath={nextImage}
            nextImageOpacity={nextOpacity}
            width={isLandscape ? 430 : 410}
            height={isLandscape ? 880 : 845}
            translateY={phoneY}
            scale={pressScale}
          >
            <TapRipple x="72%" y="49%" triggerFrame={38} color={COLORS.cobalt} />
            <TapRipple x="72%" y="59%" triggerFrame={62} color={COLORS.ink} />
            <TapRipple x="88%" y="68%" triggerFrame={82} color={COLORS.ink} />
            <TapRipple x="50%" y="95%" triggerFrame={128} color={COLORS.emerald} />

            <AnimatedCursor
              keyframes={[
                { frame: 10, x: 30, y: 35 },
                { frame: 38, x: 72, y: 49, click: true },
                { frame: 62, x: 72, y: 59, click: true },
                { frame: 82, x: 88, y: 68, click: true },
                { frame: 108, x: 52, y: 92 },
                { frame: 128, x: 50, y: 95, click: true },
              ]}
            />
          </PhoneFrame>

          {!isLandscape && (
            <FloatingBadge
              label="12 Pages Detected"
              sub="BTech_Thesis_Final.pdf"
              tone="light"
              delay={18}
              style={{ position: 'absolute', left: -115, top: 200, zIndex: 30 }}
            />
          )}
        </div>
      </AbsoluteFill>
    </EditorialCanvas>
  );
};

