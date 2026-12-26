import { useEffect, useState } from 'react';
import { packagesApi } from '@/services/api/packages.api';
import type { PackageItem } from '@/services/api/packages.api';
import { getPriceArm } from './priceTest';

// The three album packages. Other rows in /api/packages (פלאש+) are not albums.
const ALBUM_KEYS = ['morning_after', 'here_i_am', 'unlimited'];

/**
 * This visitor's album prices, from the server and in their price-test arm, so
 * a price shown outside the packages table always matches the table.
 * Null until they load, or if they can't be loaded: show no price then.
 */
export const useAlbumPrices = (): PackageItem[] | null => {
  const [albums, setAlbums] = useState<PackageItem[] | null>(null);
  useEffect(() => {
    let cancelled = false;
    packagesApi
      .getPublic(getPriceArm())
      .then((res) => {
        const found = (res.data ?? []).filter((p) => ALBUM_KEYS.includes(p.key) && p.price > 0);
        if (!cancelled && found.length) setAlbums(found);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);
  return albums;
};
