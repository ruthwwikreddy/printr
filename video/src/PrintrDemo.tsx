import React from 'react';
import { AbsoluteFill, Sequence, interpolate, staticFile, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { TransitionSeries, linearTiming, springTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide } from '@remotion/transitions/slide';

import { Scene1Hook } from './scenes/Scene1Hook';
import { Scene2Landing } from './scenes/Scene2Landing';
import { Scene3ScanQR } from './scenes/Scene3ScanQR';
import { Scene4OptionSubmit } from './scenes/Scene4OptionSubmit';
import { Scene5PayPrint } from './scenes/Scene5PayPrint';
import { Scene5AdminSuite } from './scenes/Scene5AdminSuite';
import { Scene6Finale } from './scenes/Scene6Finale';

export type PrintrDemoProps = {
  isLandscape: boolean;
};

// Scene durations:
// S1 Hook: 96
// T1 (slide up): -14 => S2 starts at 82
// S2 Landing: 108
// T2 (slide up): -14 => S3 starts at 176
// S3 Scan QR: 135
// T3 (slide right): -14 => S4 starts at 297
// S4 Options & Submit: 156
// T4 (slide right): -14 => S5 starts at 439
// S5 Pay & Print: 150
// T5 (slide up): -14 => S6 starts at 575
// S6 Admin Suite: 165
// T6 (fade): -14 => S7 starts at 726
// S7 Finale: 126
// Total = 852 frames (28.40s @ 30fps)
export const TOTAL_DURATION_FRAMES = 852;

const WHOOSH_FRAMES = [82, 176, 297, 439, 575, 726];
const POP_FRAMES = [16, 20, 24, 28, 32, 36, 106, 232, 545];
const CLICK_FRAMES = [280, 335, 359, 379, 425, 499, 599, 633, 663, 691, 716];

export const PrintrDemo: React.FC<PrintrDemoProps> = ({ isLandscape }) => {
  const { durationInFrames } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: '#FFFFFF' }}>
      {/* Master Beat-Synced SaaS Audio Bed */}
      <Audio
        src={staticFile('audio/bgm.wav')}
        volume={(f) => {
          const fadeOut = interpolate(
            f,
            [durationInFrames - 24, durationInFrames],
            [0.65, 0],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          );
          const fadeIn = interpolate(f, [0, 12], [0.2, 0.65], {
            extrapolateRight: 'clamp',
          });
          return Math.min(fadeIn, fadeOut);
        }}
      />

      {/* Transition Whooshes */}
      {WHOOSH_FRAMES.map((frame) => (
        <Sequence key={`w-${frame}`} from={frame} durationInFrames={15}>
          <Audio src={staticFile('audio/sfx_whoosh.wav')} volume={0.42} />
        </Sequence>
      ))}

      {/* Icon & Badge Pops */}
      {POP_FRAMES.map((frame) => (
        <Sequence key={`p-${frame}`} from={frame} durationInFrames={10}>
          <Audio src={staticFile('audio/sfx_pop.wav')} volume={0.28} />
        </Sequence>
      ))}

      {/* UI Tap & Tab Clicks */}
      {CLICK_FRAMES.map((frame) => (
        <Sequence key={`c-${frame}`} from={frame} durationInFrames={8}>
          <Audio src={staticFile('audio/sfx_click.wav')} volume={0.35} />
        </Sequence>
      ))}

      {/* UPI Payment Success Chime (S5 starts at 439, paid at +72 = 511) */}
      <Sequence from={511} durationInFrames={25}>
        <Audio src={staticFile('audio/sfx_chime.wav')} volume={0.68} />
      </Sequence>

      {/* Finale Printr Box Snap (S7 starts at 726, snap at +42 = 768) */}
      <Sequence from={768} durationInFrames={15}>
        <Audio src={staticFile('audio/sfx_snap.wav')} volume={0.58} />
      </Sequence>

      {/* Visual Scene Timeline */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={96}>
          <Scene1Hook isLandscape={isLandscape} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-bottom' })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: 14 })}
        />

        <TransitionSeries.Sequence durationInFrames={108}>
          <Scene2Landing isLandscape={isLandscape} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-bottom' })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: 14 })}
        />

        <TransitionSeries.Sequence durationInFrames={135}>
          <Scene3ScanQR isLandscape={isLandscape} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: 14 })}
        />

        <TransitionSeries.Sequence durationInFrames={156}>
          <Scene4OptionSubmit isLandscape={isLandscape} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: 14 })}
        />

        <TransitionSeries.Sequence durationInFrames={150}>
          <Scene5PayPrint isLandscape={isLandscape} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-bottom' })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: 14 })}
        />

        <TransitionSeries.Sequence durationInFrames={165}>
          <Scene5AdminSuite isLandscape={isLandscape} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 14 })}
        />

        <TransitionSeries.Sequence durationInFrames={126}>
          <Scene6Finale isLandscape={isLandscape} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
