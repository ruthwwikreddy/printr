import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, jakarta, mono, SPRINGS } from '../components/DesignTokens';
import { EditorialCanvas, FloatingBadge, PhoneFrame, TapRipple } from '../components/DeviceFrames';
import { KineticHeadline } from '../components/KineticText';

export const Scene3ScanQR: React.FC<{ isLandscape?: boolean }> = ({ isLandscape = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timeline (135 frames = 4.5s):
  // 0..55: Counter QR Standee sits on counter; Customer's phone rises up to scan QR
  // 22..52: Viewfinder brackets + Emerald laser sweep locks onto the standee QR
  // 52..68: "PRINTR KIOSK OPENED" toast pill pops -> Phone transitions to /app upload screen!
  // 68..135: Phone rotates forward showing Customer Kiosk Step 1 (/app) + TapRipple on "Choose File" at 104

  const standeeIn = spring({ frame: frame - 4, fps, config: SPRINGS.smooth });
  const standeeX = interpolate(standeeIn, [0, 1], [-180, 0]);
  const standeeFadeOut = interpolate(frame, [72, 92], [1, isLandscape ? 0.35 : 0.15], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const phoneIn = spring({ frame: frame - 14, fps, config: SPRINGS.bouncy });
  const phoneY = interpolate(phoneIn, [0, 1], [380, 0]);
  const phoneRotateZ = interpolate(frame, [14, 58, 86], [-7, -4, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const phoneScale = interpolate(frame, [58, 86], [0.86, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const scanBeamY = interpolate((frame - 22) % 28, [0, 28], [15, 85]);
  const scanned = frame >= 56;
  const uploadPhase = frame >= 76;

  return (
    <EditorialCanvas accentGlow={scanned ? 'emerald' : 'cobalt'}>
      <AbsoluteFill
        style={{
          padding: isLandscape ? '0 80px' : '210px 96px 320px 48px',
          display: 'flex',
          flexDirection: isLandscape ? 'row' : 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: isLandscape ? 60 : 28,
        }}
      >
        {/* Copy */}
        <div
          style={{
            maxWidth: isLandscape ? 600 : 940,
            flex: isLandscape ? '0 0 auto' : undefined,
          }}
        >
          <div
            style={{
              fontFamily: mono.fontFamily,
              fontSize: 15,
              fontWeight: 700,
              color: scanned ? COLORS.emerald : COLORS.cobalt,
              letterSpacing: '0.08em',
              marginBottom: 14,
              textAlign: isLandscape ? 'left' : 'center',
            }}
          >
            {uploadPhase ? 'STEP 01 · UPLOAD PDF OR PHOTO' : 'COUNTER EXPERIENCE · SCAN QR'}
          </div>

          <KineticHeadline
            words={[
              { text: 'Walk up.', muted: true },
              { text: 'Scan', bold: true },
              { text: 'the QR.', bold: true, accent: 'cobalt' },
              { text: 'Upload', bold: true, breakBefore: true },
              { text: 'in seconds.', muted: true },
            ]}
            fontSize={isLandscape ? 68 : 68}
            align={isLandscape ? 'left' : 'center'}
            staggerFrames={3}
          />

          {isLandscape && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 34 }}>
              <FloatingBadge label="No App Required" sub="Opens straight in phone browser" delay={26} tone="dark" />
              <FloatingBadge label="PDF · JPG · PNG" sub="Up to 50 MB · Auto page count" delay={78} tone="emerald" />
            </div>
          )}
        </div>

        {/* Interactive QR Standee + Customer Scanning Phone */}
        <div
          style={{
            position: 'relative',
            width: isLandscape ? 820 : 820,
            height: isLandscape ? 860 : 870,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flex: isLandscape ? 1 : undefined,
          }}
        >
          {/* Physical Acrylic Counter QR Standee */}
          <div
            style={{
              position: 'absolute',
              left: isLandscape ? 30 : 50,
              top: isLandscape ? 120 : 80,
              width: isLandscape ? 330 : 350,
              backgroundColor: '#FFFFFF',
              borderRadius: 28,
              border: `2px solid ${COLORS.ink}`,
              padding: 22,
              boxShadow: '0 28px 60px rgba(9,9,11,0.16)',
              transform: `translateX(${standeeX}px) rotate(-3deg)`,
              opacity: standeeFadeOut,
              zIndex: 5,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <span style={{ fontFamily: jakarta.fontFamily, fontSize: 16, fontWeight: 800, color: COLORS.ink }}>
                Quick Print Xerox
              </span>
              <span
                style={{
                  fontFamily: mono.fontFamily,
                  fontSize: 11,
                  fontWeight: 700,
                  padding: '3px 8px',
                  borderRadius: 999,
                  backgroundColor: COLORS.emeraldSoft,
                  color: '#065F46',
                }}
              >
                COUNTER 1
              </span>
            </div>

            {/* Real QR Standee Crop */}
            <div
              style={{
                borderRadius: 18,
                overflow: 'hidden',
                border: `1.5px solid ${COLORS.border}`,
                position: 'relative',
                backgroundColor: '#FFF',
                height: 280,
              }}
            >
              <Img
                src={staticFile('screens/admin-standee.png')}
                style={{
                  width: '195%',
                  maxWidth: 'none',
                  marginLeft: '-48%',
                  marginTop: '-28%',
                }}
              />
              {/* Scanning Laser Beam */}
              {frame >= 20 && !scanned && (
                <div
                  style={{
                    position: 'absolute',
                    left: 16,
                    right: 16,
                    top: `${scanBeamY}%`,
                    height: 4,
                    borderRadius: 99,
                    backgroundColor: COLORS.emerald,
                    boxShadow: `0 0 18px 4px ${COLORS.emerald}`,
                  }}
                />
              )}
            </div>

            <div
              style={{
                marginTop: 14,
                textAlign: 'center',
                fontFamily: mono.fontFamily,
                fontSize: 12,
                fontWeight: 700,
                color: COLORS.inkSecondary,
              }}
            >
              SCAN TO PRINT · NO APP NEEDED
            </div>
          </div>

          {/* Customer's Hand Holding Phone -> Scanning -> Opens /app Upload */}
          <div
            style={{
              position: 'relative',
              transform: `translate(${isLandscape ? 110 : 75}px, ${phoneY}px) rotate(${phoneRotateZ}deg) scale(${phoneScale})`,
              zIndex: 15,
            }}
          >
            {uploadPhase ? (
              <PhoneFrame
                imagePath="screens/kiosk-1-upload.png"
                width={isLandscape ? 420 : 410}
                height={isLandscape ? 860 : 845}
              >
                <TapRipple x="50%" y="44%" triggerFrame={104} color={COLORS.ink} />
              </PhoneFrame>
            ) : (
              /* Camera Viewfinder Mode Scanning Standee */
              <div
                style={{
                  width: isLandscape ? 420 : 410,
                  height: isLandscape ? 860 : 845,
                  borderRadius: 56,
                  backgroundColor: '#111114',
                  padding: 12,
                  boxShadow: '0 45px 90px -18px rgba(9,9,11,0.34)',
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: 44,
                    backgroundColor: '#09090B',
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 28,
                  }}
                >
                  {/* Simulated live camera preview of QR standee */}
                  <div
                    style={{
                      width: 260,
                      height: 260,
                      borderRadius: 24,
                      backgroundColor: '#FFFFFF',
                      padding: 18,
                      position: 'relative',
                      boxShadow: scanned ? `0 0 0 4px ${COLORS.emerald}` : 'none',
                      overflow: 'hidden',
                    }}
                  >
                    <Img
                      src={staticFile('screens/admin-standee.png')}
                      style={{
                        width: '260%',
                        maxWidth: 'none',
                        marginLeft: '-80%',
                        marginTop: '-64%',
                      }}
                    />
                    {!scanned && (
                      <div
                        style={{
                          position: 'absolute',
                          left: 12,
                          right: 12,
                          top: `${scanBeamY}%`,
                          height: 3,
                          backgroundColor: COLORS.emerald,
                          boxShadow: `0 0 14px 3px ${COLORS.emerald}`,
                        }}
                      />
                    )}
                  </div>

                  {/* Camera Corner Reticles */}
                  <div
                    style={{
                      position: 'absolute',
                      width: 290,
                      height: 290,
                      border: `2.5px dashed ${scanned ? COLORS.emerald : 'rgba(255,255,255,0.45)'}`,
                      borderRadius: 30,
                      pointerEvents: 'none',
                    }}
                  />

                  {/* Detected Link Pill */}
                  <div
                    style={{
                      marginTop: 42,
                      padding: '14px 22px',
                      borderRadius: 999,
                      backgroundColor: scanned ? COLORS.emerald : 'rgba(255,255,255,0.12)',
                      color: '#FFFFFF',
                      fontFamily: mono.fontFamily,
                      fontSize: 15,
                      fontWeight: 700,
                      transform: `scale(${scanned ? 1.06 : 1})`,
                    }}
                  >
                    {scanned ? '↗ printr.shop/app · Opening...' : 'Point camera at QR code'}
                  </div>
                </div>
              </div>
            )}

            {!isLandscape && uploadPhase && (
              <FloatingBadge
                label="No App · Instant Web"
                sub="Select PDF / JPG / PNG"
                tone="dark"
                delay={84}
                style={{ position: 'absolute', left: -120, bottom: 180, zIndex: 30 }}
              />
            )}
          </div>
        </div>
      </AbsoluteFill>
    </EditorialCanvas>
  );
};

