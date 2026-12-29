export type Programme = { name: string; forWhom: string; learns: string[] };

// Draft programmes. Edit to match what the trainer really offers.
export const programmes: Programme[] = [
  { name: 'Puppy basics', forWhom: 'Puppies settling into a new home',
    learns: ['Toilet routine', 'Name and recall', 'Gentle mouth, no biting', 'Calm around visitors'] },
  { name: 'Everyday obedience', forWhom: 'Dogs that pull, jump or ignore you',
    learns: ['Sit, down and stay', 'Walking on a loose lead', 'Coming when called', 'Waiting at doors and gates'] },
  { name: 'Behaviour help', forWhom: 'Dogs with a habit that worries you',
    learns: ['Finding the trigger', 'Barking and chewing', 'Fear of people or traffic', 'A plan the family can keep up'] },
];
