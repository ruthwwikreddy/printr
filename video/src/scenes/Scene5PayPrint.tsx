import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, jakarta, mono, SPRINGS } from '../components/DesignTokens';
import { AnimatedCursor, EditorialCanvas, FloatingBadge, PhoneFrame, TapRipple } from '../components/DeviceFrames';
import { KineticHeadline } from '../components/KineticText';

export const Scene5PayPrint: React.FC<{ isLandscape?: boolean }> = ({
  isLandscape = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timeline (150 frames = 5.0s):
  // 0..72: Step 3 Dynamic UPI QR (kiosk-3-payment.png) + animated UPI scan beam + cursor clicks "I Have Completed Payment" at frame 60
  // 72..106: Step 4 Paid & Queued (kiosk-4-status-paid.png)
  // 106..150: Step 4 Printing Completed! (kiosk-4-status-done.png) + animated paper sheet ejecting from printer!

  const payToPaidOpacity = interpolate(frame, [68, 76], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const paidToDoneOpacity = interpolate(frame, [102, 110], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const baseImage =
    frame < 102 ? 'screens/kiosk-3-payment.png' : 'screens/kiosk-4-status-paid.png';
  const nextImage =
    frame < 102 ? 'screens/kiosk-4-status-paid.png' : 'screens/kiosk-4-status-done.png';
  const nextOpacity = frame < 102 ? payToPaidOpacity : paidToDoneOpacity;

  const isPaid = frame >= 72;
  const isPrinted = frame >= 106;

  const circlePop = spring({ frame: frame - 6, fps, config: SPRINGS.smooth });
  const circleScale = interpolate(circlePop, [0, 1], [0.4, 1]);

  const phoneSlide = spring({ frame: frame - 6, fps, config: SPRINGS.snappy });
  const phoneY = interpolate(phoneSlide, [0, 1], [220, 0]);

  const scanBeamY = interpolate((frame % 32), [0, 32], [24, 52]);
  const paperEject = spring({ frame: frame - 106, fps, config: SPRINGS.bouncy });
  const paperOffsetY = interpolate(paperEject, [0, 1], [-36, 14]);

  return (
    <EditorialCanvas accentGlow={isPaid ? 'emerald' : 'cobalt'}>
      {/* Geometric Backdrop Circle */}
      <div
        style={{
          position: 'absolute',
          width: isLandscape ? 640 : 760,
          height: isLandscape ? 640 : 760,
          borderRadius: '50%',
          backgroundColor: isPaid ? COLORS.emerald : COLORS.cobalt,
          opacity: 0.1,
          right: isLandscape ? 100 : '50%',
          top: isLandscape ? '50%' : '62%',
          transform: isLandscape
            ? `translateY(-50%) scale(${circleScale})`
            : `translate(50%, -50%) scale(${circleScale})`,
        }}
      />

      <AbsoluteFill
        style={{
          padding: isLandscape ? '0 80px' : '210px 96px 320px 48px',
          display: 'flex',
          flexDirection: isLandscape ? 'row' : 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: isLandscape ? 90 : 30,
        }}
      >
        {/* Copy */}
        <div style={{ maxWidth: isLandscape ? 660 : 940 }}>
          <div
            style={{
              fontFamily: mono.fontFamily,
              fontSize: 15,
              fontWeight: 700,
              color: isPaid ? COLORS.emerald : COLORS.cobalt,
              letterSpacing: '0.08em',
              marginBottom: 14,
              textAlign: isLandscape ? 'left' : 'center',
            }}
          >
            {isPaid ? 'STEP 04 · PAID → PRINTED IN < 2s' : 'STEP 03 · SCAN & PAY VIA UPI'}
          </div>

          <KineticHeadline
            words={[
              { text: 'Pay', muted: true },
              { text: 'direct', bold: true },
              { text: 'via UPI.', bold: true, accent: 'cobalt' },
              { text: 'Prints', bold: true, accent: 'emerald', breakBefore: true },
              { text: 'automatically.', bold: true },
            ]}
            fontSize={isLandscape ? 68 : 66}
            align={isLandscape ? 'left' : 'center'}
            staggerFrames={3}
          />

          {isLandscape && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 34 }}>
              <FloatingBadge label="GPay · PhonePe · Paytm" sub="0% fee · Direct to shop VPA" delay={18} tone="cobalt" />
              <FloatingBadge label="Auto-Dispatched" sub="Canon_LBP2900 · Completed" delay={76} tone="emerald" />
            </div>
          )}
        </div>

        {/* Phone + Animated UPI Scan + Paper Eject */}
        <div style={{ position: 'relative' }}>
          <PhoneFrame
            imagePath={baseImage}
            nextImagePath={nextImage}
            nextImageOpacity={nextOpacity}
            width={isLandscape ? 430 : 410}
            height={isLandscape ? 880 : 845}
            translateY={phoneY}
          >
            {/* Active UPI QR scan laser before payment */}
            {!isPaid && frame >= 12 && (
              <div
                style={{
                  position: 'absolute',
                  left: '24%',
                  right: '24%',
                  top: `${scanBeamY}%`,
                  height: 3,
                  backgroundColor: COLORS.cobalt,
                  boxShadow: `0 0 16px 3px ${COLORS.cobalt}`,
                  zIndex: 25,
                }}
              />
            )}

            <TapRipple x="50%" y="85%" triggerFrame={60} color={COLORS.emerald} />

            {frame < 74 && (
              <AnimatedCursor
                keyframes={[
                  { frame: 18, x: 50, y: 40 },
                  { frame: 46, x: 50, y: 76 },
                  { frame: 60, x: 50, y: 85, click: true },
                ]}
              />
            )}
          </PhoneFrame>

          {/* Left UPI Pill */}
          {!isLandscape && (
            <FloatingBadge
              label="Direct UPI QR"
              sub="GPay · PhonePe · Paytm"
              delay={16}
              tone="cobalt"
              style={{ position: 'absolute', left: -115, top: 200, zIndex: 30 }}
            />
          )}

          {/* Printed Sheet Ejecting Card on Completion */}
          {isPrinted && (
            <div
              style={{
                position: 'absolute',
                right: isLandscape ? -65 : -90,
                bottom: isLandscape ? 70 : 170,
                backgroundColor: '#FFFFFF',
                border: `2px solid ${COLORS.ink}`,
                borderRadius: 20,
                padding: '16px 20px',
                boxShadow: '0 24px 50px rgba(9,9,11,0.18)',
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                zIndex: 35,
                transform: `translateY(${paperOffsetY}px)`,
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  backgroundColor: COLORS.emerald,
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 22,
                  fontWeight: 800,
                }}
              >
                ✓
              </div>
              <div>
                <div style={{ fontFamily: jakarta.fontFamily, fontSize: 16, fontWeight: 800, color: COLORS.ink }}>
                  12 Pages Printed!
                </div>
                <div style={{ fontFamily: mono.fontFamily, fontSize: 12, color: COLORS.inkSecondary }}>
                  Canon_LBP2900 · Collect
                </div>
              </div>
            </div>
          )}
        </div>
      </AbsoluteFill>
    </EditorialCanvas>
  );
};

