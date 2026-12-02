import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, jakarta, SPRINGS } from './DesignTokens';

export interface KineticWord {
  text: string;
  muted?: boolean;
  accent?: 'emerald' | 'cobalt' | 'pill';
  bold?: boolean;
  italic?: boolean;
  breakBefore?: boolean;
}

interface KineticHeadlineProps {
  words: KineticWord[];
  startFrame?: number;
  staggerFrames?: number;
  fontSize?: number;
  lineHeight?: number;
  align?: 'left' | 'center';
  maxWidth?: number;
}

export const KineticHeadline: React.FC<KineticHeadlineProps> = ({
  words,
  startFrame = 0,
  staggerFrames = 3,
  fontSize = 68,
  lineHeight = 1.06,
  align = 'center',
  maxWidth = 920,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        fontFamily: jakarta.fontFamily,
        fontSize,
        lineHeight,
        letterSpacing: '-0.04em',
        textAlign: align,
        maxWidth,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: align === 'center' ? 'center' : 'flex-start',
        alignItems: 'baseline',
        gap: `0px ${Math.round(fontSize * 0.24)}px`,
        color: COLORS.ink,
      }}
    >
      {words.map((word, idx) => {
        const delay = startFrame + idx * staggerFrames;
        const progress = spring({
          frame: frame - delay,
          fps,
          config: SPRINGS.snappy,
        });

        const translateY = interpolate(progress, [0, 1], [28, 0]);
        const opacity = interpolate(progress, [0, 0.45], [0, 1], {
          extrapolateRight: 'clamp',
        });

        const isPill = word.accent === 'pill';
        const color =
          word.accent === 'emerald'
            ? COLORS.emerald
            : word.accent === 'cobalt'
            ? COLORS.cobalt
            : isPill
            ? '#FFFFFF'
            : word.muted
            ? COLORS.inkMuted
            : COLORS.ink;

        return (
          <React.Fragment key={`${word.text}-${idx}`}>
            {word.breakBefore && <div style={{ flexBasis: '100%', height: 2 }} />}
            <span
              style={{
                display: 'inline-block',
                fontWeight: word.bold ? 800 : word.muted ? 500 : 700,
                fontStyle: word.italic ? 'italic' : 'normal',
                color,
                backgroundColor: isPill ? COLORS.ink : 'transparent',
                padding: isPill ? `${Math.round(fontSize * 0.06)}px ${Math.round(fontSize * 0.22)}px` : 0,
                borderRadius: isPill ? 16 : 0,
                opacity,
                transform: `translateY(${translateY}px)`,
              }}
            >
              {word.text}
            </span>
          </React.Fragment>
        );
      })}
    </div>
  );
};
