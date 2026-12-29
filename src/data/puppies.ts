export type Puppy = {
  breed: string;
  note: string;
  photo: string; // file goes in public/photos, best size 4:5
  photoAlt: string;
  videos?: string[]; // files go in public/videos
  status: 'Available' | 'Reserved' | 'Ask if available';
  sex?: 'Male' | 'Female';
  age?: string; // e.g. '9 weeks'
  price?: string; // leave out to show "Ask for price"
  confirm?: boolean; // breed not confirmed: tagged on the draft, hidden once the site is live
};

export const puppies: Puppy[] = [
  { breed: 'Labrador Retriever', status: 'Available',
    note: 'Friendly family dog that loves company and food.',
    photo: '/photos/labrador-puppies.jpg', photoAlt: 'Two fox-red Labrador puppies held side by side',
    videos: ['/videos/labrador.mp4'] },
  { breed: 'Golden Retriever', status: 'Ask if available',
    note: 'Gentle and easy to live with. The long coat needs regular brushing.',
    photo: '/photos/golden-retriever.jpg', photoAlt: 'Two Golden Retriever puppies with pink ribbons',
    videos: ['/videos/golden-retriever.mp4', '/videos/golden-retriever-2.mp4'] },
  { breed: 'German Shepherd', status: 'Ask if available',
    note: 'Quick learner. Best for owners who will train every day.',
    photo: '/photos/german-shepherd.jpg', photoAlt: 'A fluffy black and tan German Shepherd puppy',
    videos: ['/videos/german-shepherd.mp4', '/videos/german-shepherd-2.mp4'] },
  { breed: 'Doberman', status: 'Ask if available',
    note: 'Alert, loyal and full of energy. Needs exercise and early training.',
    photo: '/photos/doberman-puppies.jpg', photoAlt: 'A brown and a black Doberman puppy held side by side',
    videos: ['/videos/doberman.mp4', '/videos/doberman-2.mp4'] },
  { breed: 'Pomeranian and Spitz', status: 'Ask if available',
    note: 'Small, lively and fluffy. Good for flats, but they do bark.',
    photo: '/photos/spitz.jpg', photoAlt: 'Two fluffy white Spitz puppies',
    videos: ['/videos/spitz.mp4', '/videos/pomeranian.mp4'] },
  { breed: 'Rajapalayam', status: 'Ask if available', confirm: true,
    note: 'A Tamil Nadu breed. Loyal to its family and needs space to run.',
    photo: '/photos/rajapalayam.jpg', photoAlt: 'White puppies with pink noses',
    videos: ['/videos/rajapalayam.mp4'] },
  { breed: 'Cane Corso', status: 'Ask if available', confirm: true,
    note: 'Grows into a large, powerful guard dog. Best for experienced owners.',
    photo: '/photos/cane-corso.jpg', photoAlt: 'A dark grey puppy with a white chin',
    videos: ['/videos/cane-corso.mp4'] },
  { breed: 'Jack Russell Terrier', status: 'Ask if available', confirm: true,
    note: 'Small, clever and very energetic. Needs games and long walks.',
    photo: '/photos/jack-russell.jpg', photoAlt: 'A white and tan terrier being held',
    videos: ['/videos/jack-russell.mp4'] },
];
