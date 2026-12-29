// Edit this file first. Anything left empty is hidden or shown as "coming soon".
export const site = {
  name: 'Bhairava Pets',
  city: 'Vellore',
  state: 'Tamil Nadu',

  // Set to true when the details below are real. Until then the site shows a
  // draft bar and asks Google not to index it.
  live: false,

  // Digits only, with country code, e.g. '919876543210'
  whatsapp: '918667759624',
  // As it should be shown, e.g. '+91 98765 43210'
  phone: '+91 86677 59624',
  address: '',
  mapUrl: '',
  hours: '',
  instagram: '',
  // State Animal Welfare Board registration number
  registration: '',
  // The owner's own story, one string per paragraph
  about: [] as string[],
};

/** WhatsApp link with a ready-typed message. Falls back to the contact page. */
export const whatsapp = (message: string) =>
  site.whatsapp
    ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
    : '/contact/';
