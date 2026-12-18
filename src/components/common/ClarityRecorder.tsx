import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Microsoft Clarity project (session recordings + heatmaps for the ad funnel).
const CLARITY_ID = 'zv4g9pao3f';

/**
 * Marketing pages only. Clarity replays a page by re-loading its images from
 * their URLs, so a recording of a gallery or guest page would show a couple's
 * and their guests' private wedding photos to whoever opens Clarity.
 *
 * Anything not on this list (galleries, guest pages, upload, admin, affiliate,
 * gift claims, payment return) is never recorded: the script is not loaded
 * when a visit starts there, and a visitor who walks from a listed page into
 * one stops the recording for the rest of that page load.
 *
 * "stop", not "pause": Clarity's pause only holds its task queue, and the
 * mutations it observed while paused are processed on resume — the private
 * page would still end up in the recording.
 */
const RECORDED = new Set([
  '/',
  '/start',
  '/here-i-am',
  '/register',
  '/gallery-showcase',
  '/help',
  '/terms',
  '/coupon',
]);

const isRecorded = (pathname: string) =>
  RECORDED.has(pathname.replace(/\/+$/, '') || '/');

let state: 'idle' | 'running' | 'stopped' = 'idle';

const stopClarity = () => {
  if (state !== 'running') return;
  try {
    (window as any).clarity?.('stop');
  } catch {
    /* recording is best-effort; never break the page */
  }
  state = 'stopped';
};

const loadClarity = () => {
  const w = window as any;
  w.clarity =
    w.clarity ||
    function (...args: any[]) {
      (w.clarity.q = w.clarity.q || []).push(args);
    };
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.clarity.ms/tag/' + CLARITY_ID;
  document.head.appendChild(s);
  state = 'running';
};

export const ClarityRecorder = () => {
  const { pathname } = useLocation();
  const recorded = isRecorded(pathname);

  // Stop during render, before the routes below commit the private page's DOM.
  // Idempotent, so a re-render or StrictMode double-render does no harm.
  if (!recorded) stopClarity();

  useEffect(() => {
    if (recorded && state === 'idle') loadClarity();
  }, [recorded]);

  return null;
};
