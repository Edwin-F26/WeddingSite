/**
 * Names, the date, the venue, and links.
 * Guest-facing sentences live in copy.js so the site can switch to Spanish.
 */

export const couple = {
  first: 'Edwin',
  second: 'Maria',
};

export const event = {
  // Miami is on EDT (UTC-4) on September 30.
  dateISO: '2027-09-30T16:00:00-04:00',
  // Short stamp used on the invitation (like "02.27.27").
  dateStamp: '09.30.27',
  city: 'Miami, Florida',
};

export const venue = {
  name: 'Loveland Venue',
  address: '18905 SW 168th Street, Miami, FL 33187',
  websiteUrl: 'https://www.lovelandvenue.com/',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=Loveland+Venue+18905+SW+168th+Street+Miami+FL+33187',
};

export const schedule = [
  { icon: 'bouquet' },
  { icon: 'rings' },
  { icon: 'glasses' },
  { icon: 'dinner' },
  { icon: 'moon' },
];

export const rsvp = {
  url: 'https://www.zola.com/',
};
