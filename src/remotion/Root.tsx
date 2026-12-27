import React from 'react';
import { Composition } from 'remotion';
import { KunjShowreel } from './KunjShowreel';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="KunjShowreel"
      component={KunjShowreel}
      durationInFrames={600}
      fps={60}
      width={1920}
      height={1080}
      defaultProps={{
        lutMode: 'grade' as const,
      }}
    />
  );
};
