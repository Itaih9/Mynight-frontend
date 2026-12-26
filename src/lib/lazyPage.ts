import { lazy } from 'react';
import type { ComponentType } from 'react';

const RELOADED_KEY = 'mn-chunk-reload';

/**
 * React.lazy for a route page, surviving a deploy.
 *
 * A deploy replaces every hashed file, so a tab opened before it asks for a
 * chunk that is gone. One reload fetches the new index.html and the page opens.
 * The flag stops a reload loop when the network itself is what failed.
 */
export const lazyPage = (load: () => Promise<{ default: ComponentType<any> }>) =>
  lazy(async () => {
    try {
      const mod = await load();
      try { sessionStorage.removeItem(RELOADED_KEY); } catch { /* storage blocked */ }
      return mod;
    } catch (err) {
      let reloaded = true;
      try {
        reloaded = sessionStorage.getItem(RELOADED_KEY) === '1';
        if (!reloaded) sessionStorage.setItem(RELOADED_KEY, '1');
      } catch { /* storage blocked: surface the error rather than risk a loop */ }
      if (reloaded) throw err;
      window.location.reload();
      return new Promise<never>(() => {}); // keep the spinner until the reload lands
    }
  });
