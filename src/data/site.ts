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
  // As they should be shown. All of them must be on WhatsApp. The first one is used by the Call button.
  phones: ['+91 90871 38050', '+91 86677 59624'],
  address: 'Sankaranpalayam, Vellore, Tamil Nadu 632001',
  mapUrl: 'https://www.google.com/maps?cid=13525816778887200807',
  hours: 'Every day, 8 am to 9 pm',
  instagram: 'https://www.instagram.com/vellore.bhairavapets.k9trainer/',
  // State Animal Welfare Board registration number
  registration: '',
  // The owner's own story, one string per paragraph
  about: ['Bhairava Pets is run by Balaji in Vellore. Call or message him about a puppy, training, grooming, breeding or boarding.'] as string[],
};

export const tel = (phone: string) => `tel:${phone.replace(/\s/g, '')}`;

/** WhatsApp link with a ready-typed message. Pass a phone to use that number instead of the main one. */
export const whatsapp = (message: string, phone = site.whatsapp) =>
  phone
    ? `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
    : '/contact/';
