'use client';

import { useSyncExternalStore } from 'react';
import { SITE_ID } from '@/lib/site-config';
import { TRIP_COM_URLS, tripComUrl } from '@/lib/trip-com';

const subscribe = () => () => {};

/* Plain Trip.com text link for samori.net. The static HTML has the US link; British English
   browsers get the UK link once the page loads. Nothing is stored and no script is loaded. */
export default function TripComLink() {
  const href = useSyncExternalStore(
    subscribe,
    () => tripComUrl(navigator.language),
    () => TRIP_COM_URLS.us,
  );
  if (SITE_ID !== 'samori-net') return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="sponsored noopener"
      className="font-semibold text-teal-700 underline hover:text-teal-800 dark:text-teal-400"
    >
      Search hotels on Trip.com
    </a>
  );
}
