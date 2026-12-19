// Trip.com (Global) hotels via CJ: advertiser 4368684, publisher site 101874517 (Samori World).
// These are the only copies of the click URLs. Use them through <TripComLink>.
// karibucongo.com has no CJ property yet, so these must not be used there.
export const TRIP_COM_URLS = {
  us: 'https://www.dpbolvw.net/click-101874517-11947208',
  uk: 'https://www.jdoqocy.com/click-101874517-13993401',
} as const;

/** UK click URL for British English browsers, US click URL for everyone else. */
export function tripComUrl(language: string | undefined): string {
  return language?.startsWith('en-GB') ? TRIP_COM_URLS.uk : TRIP_COM_URLS.us;
}
