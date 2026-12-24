// Scene 2 rules: the friends' poll, Riya's vote on picture pairs, and the dates. Votes are made up and have no names.
export const FRIENDS = ['chennai', 'chennai', 'goa']; // two of the five never vote
export const SCRIPT = 'idk, they all look nice, ill ask my friends';
// The story in order. `say` is what Riya says there: whatever is typed or spoken, the demo uses this line.
// It leads to the next scene, or to `to`. The arrows visit every scene.
// `what` names its edge case, shown by the "What if" button.
const REQUEST = 'i wanna plan a trip somewhere like this? one weekend, maybe around 8k each for 6 people. not sure yet';
export const ROOM_LINE = 'we would prefer girls in one room and boys in the other. riya, ananya, meera, arjun, kabir, dev';
export const SWAP = 'wait, i want to change the food. its 4 non veg and 1 veg';
export const MONEY = 'some of them are tight on money. can we do 6k each without flights?';
export const WISHES = 'kabir wants a resort but arjun said 8k. can you find something that works for everyone?';
export const SAND = 'find a homestay with a beach this time';
export const SCENES = [
  { name: 'Start', say: REQUEST, what: 'myriad doesn’t understand' },
  { name: 'The request', say: REQUEST },
  { name: 'Three beaches', say: SCRIPT, to: 4 },
  { name: 'One beach up close', say: SCRIPT },
  { name: 'Ask your friends', say: 'share it with my friends' },
  { name: 'Friends vote', say: 'add my vote' },
  { name: 'Your vote, 1 of 2', say: 'cafés and quiet streets' },
  { name: 'Your vote, 2 of 2', say: 'cafés and quiet streets' },
  { name: 'Pick dates', say: '5 to 7 february' },
  { name: 'Place and dates set', say: 'ok, now the group' },
  { name: 'Who eats what?', say: '2 veg, 4 non veg' },
  { name: 'Who shares a room?', say: SWAP },
  { name: 'The food changes', say: MONEY },
  { name: 'Checking ₹6,000', say: MONEY },
  { name: 'What the money buys', say: 'lets go with 8k', what: 'she stays at ₹6,000' },
  { name: 'Okay for everyone?', say: WISHES, what: 'someone says no' },
  { name: 'Checking stays', say: WISHES, what: 'the check fails' },
  { name: 'Three stays', say: 'is it okay to walk back to the homestay at night?', what: 'nothing fits' },
  { name: 'Is it safe?', say: SAND },
  { name: 'One on the beach', say: 'i like this one' },
  { name: 'Who decides?', say: 'ill just decide myself' },
  { name: 'Stay locked', say: 'start again', to: 0, what: 'a friend doesn’t like it' },
];
export const WEEKEND = [Date.UTC(2027, 1, 5), Date.UTC(2027, 1, 7)]; // the dates the arrows fill in

// The picture that stands for each place, and what it says without naming the place.
export const PICTURES = { chennai: [3, 'Cafés and quiet streets'], goa: [8, 'Beach shacks and music'], gokarna: [5, 'Empty coves and cliffs'] };
// The winner of the first pair meets the last picture. "Not sure" keeps the first of the two.
export const pair = first => first ? [first, 'gokarna'] : ['chennai', 'goa'];

// Votes per place and who leads. A tie goes to Chennai and Pondicherry, the only one that fits the budget.
export function tally(mine, landed = FRIENDS.length) {
  const votes = { chennai: 0, gokarna: 0, goa: 0 };
  for (const id of [...FRIENDS.slice(0, landed), ...(mine ? [mine] : [])]) votes[id]++;
  const most = Math.max(...Object.values(votes));
  const top = Object.keys(votes).filter(id => votes[id] === most);
  return { votes, lead: top[0], tie: top.length > 1, most, total: landed + (mine ? 1 : 0) };
}

const DAY = 864e5;
export const day = (year, month, date) => Date.UTC(year, month, date);
const part = (time, options) => new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...options }).format(time);
export const nights = (from, to) => Math.round((to - from) / DAY);
export const monthName = time => part(time, { month: 'long', year: 'numeric' });
export const dayName = time => part(time, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
// "Fri 5 to Sun 7 February", or short "5 to 7 Feb"
export function spell(from, to, short) {
  const month = time => part(time, { month: short ? 'short' : 'long' });
  const one = time => `${short ? '' : `${part(time, { weekday: 'short' })} `}${new Date(time).getUTCDate()}`;
  return `${one(from)}${month(from) === month(to) ? '' : ` ${month(from)}`} to ${one(to)} ${month(to)}`;
}
// First tap is the start, second the end. A tap on or before the start, or after both are set, starts again.
export const tap = ([from, to], time) => from && !to && time > from ? [from, time] : [time];
