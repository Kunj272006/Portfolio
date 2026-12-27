import type { DetailedHTMLProps, HTMLAttributes } from 'react';
import type { HyperframesPlayer } from '@hyperframes/player';

export type HyperframesPlayerElement = HyperframesPlayer;

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'hyperframes-player': DetailedHTMLProps<
        HTMLAttributes<HyperframesPlayer>,
        HyperframesPlayer
      > & {
        src?: string;
        width?: number | string;
        height?: number | string;
        controls?: boolean;
        muted?: boolean;
        autoplay?: boolean;
        loop?: boolean;
        poster?: string;
        'playback-rate'?: number | string;
        'assets-loading-ui'?: 'player' | 'none';
        'runtime-src'?: string;
        'sandbox-origin'?: string;
        'disable-fullscreen'?: boolean;
        'disable-click-to-play'?: boolean;
      };
    }
  }
}
