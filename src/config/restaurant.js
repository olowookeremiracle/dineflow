/**
 * Restaurant identity and contact details.
 *
 * This is the ONLY file allowed to contain the phone number, address or hours.
 * Anything marked PLACEHOLDER is safe to ship but should be replaced with the
 * real detail before the site goes live.
 */
export const restaurant = {
  name: 'DineFlow',
  legalName: 'DineFlow Kitchen',
  tagline: 'Seasonal plates, slow mornings, long dinners.',
  description:
    'An all-day kitchen and dining room. Breakfast from seven, dinner until late, everything made in-house.',

  // International format, digits only. Used by buildWhatsAppMessage.
  whatsapp: '2349039579399',
  phoneDisplay: '+234 903 957 9399',
  email: 'hello@dineflow.com', // PLACEHOLDER

  address: {
    line1: '14 Akin Adesola Street', // PLACEHOLDER
    line2: 'Victoria Island, Lagos', // PLACEHOLDER
    country: 'Nigeria',
    mapsUrl: 'https://maps.google.com/?q=14+Akin+Adesola+Street+Lagos', // PLACEHOLDER
  },

  hours: [
    { days: 'Monday – Thursday', open: '07:00', close: '22:00' },
    { days: 'Friday – Saturday', open: '07:00', close: '23:30' },
    { days: 'Sunday', open: '08:00', close: '21:00' },
  ],

  socials: [
    { label: 'Instagram', href: 'https://instagram.com/' }, // PLACEHOLDER
    { label: 'TikTok', href: 'https://tiktok.com/' }, // PLACEHOLDER
  ],

  currency: 'NGN',
  locale: 'en-NG',
}

export const categories = [
  { id: 'breakfast', label: 'Breakfast' },
  { id: 'lunch', label: 'Lunch' },
  { id: 'dinner', label: 'Dinner' },
  { id: 'drinks', label: 'Drinks' },
  { id: 'desserts', label: 'Desserts' },
]
