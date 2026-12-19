import { useEffect, useRef } from 'react';

type OverlayHistoryState = {
  __spkOverlay?: string;
  [key: string]: unknown;
};

function getOverlayTag(): string | undefined {
  const st = window.history.state as OverlayHistoryState | null;
  return st?.__spkOverlay;
}

/**
 * Integrates an open overlay (BottomSheet, MobileDrawer, CommandPalette) with the
 * browser/mobile hardware Back button without changing the HashRouter URL.
 */
export function useOverlayBackHandler(isOpen: boolean, onClose: () => void, overlayId: string) {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const pushedRef = useRef(false);

  useEffect(() => {
    if (!isOpen) return;

    const currentState =
      window.history.state && typeof window.history.state === 'object'
        ? (window.history.state as Record<string, unknown>)
        : {};

    window.history.pushState(
      { ...currentState, __spkOverlay: overlayId },
      '',
      window.location.href,
    );
    pushedRef.current = true;

    const handlePopState = () => {
      if (!pushedRef.current) return;
      if (getOverlayTag() !== overlayId) {
        pushedRef.current = false;
        onCloseRef.current();
      }
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      if (pushedRef.current && getOverlayTag() === overlayId) {
        pushedRef.current = false;
        window.history.back();
      } else {
        pushedRef.current = false;
      }
    };
  }, [isOpen, overlayId]);
}
