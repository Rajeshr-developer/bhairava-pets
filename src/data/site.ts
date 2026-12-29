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
  // As they should be shown. The first one is used by the Call button.
  phones: ['+91 90871 38050', '+91 86677 59624'],
  address: 'Sankaranpalayam, Vellore, Tamil Nadu 632001',
  mapUrl: 'https://www.google.com/maps?cid=13525816778887200807',
  hours: 'Every day, 8 am to 9 pm',
  instagram: '',
  // State Animal Welfare Board registration number
  registration: '',
  // The owner's own story, one string per paragraph
  about: ['Bhairava Pets is run by Balaji in Vellore. Call or message him about a puppy, training, grooming or boarding.'] as string[],
};

export const tel = (phone: string) => `tel:${phone.replace(/\s/g, '')}`;

/** WhatsApp link with a ready-typed message. Falls back to the contact page. */
export const whatsapp = (message: string) =>
  site.whatsapp
    ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
    : '/contact/';
