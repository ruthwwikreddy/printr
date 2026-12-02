import React from 'react';
import { Composition } from 'remotion';
import { PrintrDemo, PrintrDemoProps, TOTAL_DURATION_FRAMES } from './PrintrDemo';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="PrintrReel"
        component={PrintrDemo}
        durationInFrames={TOTAL_DURATION_FRAMES}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ isLandscape: false } satisfies PrintrDemoProps}
      />
      <Composition
        id="PrintrLandscape"
        component={PrintrDemo}
        durationInFrames={TOTAL_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ isLandscape: true } satisfies PrintrDemoProps}
      />
    </>
  );
};
