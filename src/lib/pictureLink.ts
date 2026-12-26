import type { KeyboardEvent } from 'react';
import { trackSampleGalleryTap } from './track';

/**
 * Props that turn a picture into a link to the sample gallery.
 *
 * Recordings showed phone visitors tapping the photos more than any button, and
 * nothing happened. The tap highlight is off so the picture looks as it did.
 */
export const pictureLink = (source: string, open: () => void) => {
  const go = () => {
    trackSampleGalleryTap(source);
    open();
  };
  return {
    role: 'link',
    tabIndex: 0,
    'aria-label': 'לגלריה לדוגמה',
    onClick: go,
    onKeyDown: (e: KeyboardEvent) => {
      if (e.key === 'Enter') go();
    },
  } as const;
};

export const PICTURE_LINK_STYLE = { cursor: 'pointer', WebkitTapHighlightColor: 'transparent' } as const;
