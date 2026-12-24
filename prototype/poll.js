// Scene 2 rules: the friends' poll, Riya's vote on picture pairs, and the dates. Votes are made up and have no names.
export const FRIENDS = ['chennai', 'chennai', 'goa']; // two of the five never vote
export const SCRIPT = 'idk, they all look nice, ill ask my friends';
// The story in order. `say` is what Riya says there: whatever is typed or spoken, the demo uses this line.
// It leads to the next scene, or to `to`. The arrows visit every scene. Edge cases are ordinary steps of the story.
// `chat` is the card in the chat history: what she asked, and what came out of it.
const REQUEST = 'i wanna plan a trip somewhere like this? one weekend, maybe around 8k each for 6 people. not sure yet';
export const ROOM_LINE = 'we would prefer girls in one room and boys in the other. riya, ananya, meera, arjun, kabir, dev';
export const SWAP = 'wait, i want to change the food. its 4 non veg and 1 veg';
export const MONEY = 'some of them are tight on money. can we do 6k each without flights?';
export const WISHES = 'kabir wants a resort but arjun said 8k. can you find something that works for everyone?';
export const SAND = 'find a homestay with a beach this time';
export const VAGUE = 'somewhere nice for all of us?';
export const SCENES = [
  { id: 'start', name: 'Start', say: VAGUE },
  { id: 'vague', name: 'Too vague', say: REQUEST },
  { id: 'request', name: 'The request', say: REQUEST },
  { id: 'three', name: 'Three beaches', say: SCRIPT, to: 'poll', chat: ['A beach like my photo. One weekend, six people, about ₹8,000 each', 'Three beaches match. Chennai and Pondicherry fits your budget'] },
  { id: 'listing', name: 'One beach up close', say: SCRIPT },
  { id: 'poll', name: 'Ask your friends', say: 'share it with my friends' },
  { id: 'votes', name: 'Friends vote', say: 'add my vote' },
  { id: 'pair', name: 'Your vote, 1 of 2', say: 'cafés and quiet streets' },
  { id: 'pair2', name: 'Your vote, 2 of 2', say: 'cafés and quiet streets' },
  { id: 'dates', name: 'Pick dates', say: '5 to 7 february', chat: ['I can’t pick, let my friends vote', 'Chennai and Pondicherry leads, 3 of 4 votes'] },
  { id: 'set', name: 'Place and dates set', say: 'ok, now the group', chat: ['5 to 7 February', 'Friday to Sunday, two nights'] },
  { id: 'food', name: 'Who eats what?', say: '2 veg, 4 non veg' },
  { id: 'rooms', name: 'Who shares a room?', say: SWAP, chat: ['Girls in one room, boys in the other', 'Two rooms, three beds in each'] },
  { id: 'swap', name: 'The food changes', say: MONEY, chat: ['Change the food to 4 non-veg and 1 veg', 'Only places that serve both. One of you is still open'] },
  { id: 'tight', name: 'Checking ₹6,000', say: 'and what does 6k get us?' },
  { id: 'six', name: 'What ₹6,000 gets you', say: 'hmm. what if we go a bit higher?', chat: ['Can we do ₹6,000 each?', 'Chennai only. No car, so no Pondicherry'] },
  { id: 'budget', name: 'What the money buys', say: 'lets go with 8k' },
  { id: 'group', name: 'Okay for everyone?', say: 'one of them said no. what now?' },
  { id: 'nope', name: 'One says it’s too much', say: WISHES, chat: ['₹8,000 each. Is everyone okay with it?', 'One isn’t, so I aim for ₹7,500 and never go above ₹8,000'] },
  { id: 'look', name: 'Checking stays', say: 'did it stop?' },
  { id: 'lost', name: 'Connection lost', say: 'try again' },
  { id: 'again', name: 'Checking again', say: 'show me the stays' },
  { id: 'stays', name: 'Three stays', say: 'is it okay to walk back to the homestay at night?', chat: ['Kabir wants a resort, but we said ₹8,000', 'No resort fits. A homestay does, at ₹7,500'] },
  { id: 'stay', name: 'Is it safe?', say: SAND, chat: ['Is it okay to walk back at night?', 'Mostly yes. Two of three guests said so'] },
  { id: 'beach', name: 'One on the beach', say: 'i like this one', chat: ['Find a homestay with a beach', 'One on the sand for the same ₹7,500, further from the city'] },
  { id: 'decide', name: 'Who decides?', say: 'ill just decide myself' },
  { id: 'locked', name: 'Stay locked', say: 'tell the group', chat: ['I’ll just decide myself', 'Homestay on the beach, locked. Nothing is paid'] },
  { id: 'unhappy', name: 'One friend isn’t happy', say: 'keep it. now everyones flights', chat: ['Tell the group', 'One finds it too far from the city. You kept it'] },
  { id: 'cities', name: 'Starting points', say: 'find flights that land together' },
  { id: 'flights', name: 'Landing together', say: 'use these', chat: ['Find flights that land together', 'Five land by 5:35 pm. Dev’s closest is 9:10 pm'] },
  { id: 'soldout', name: 'A flight sells out', say: 'take the next one', chat: ['Use these flights', 'Meera’s sold out. The next one lands 50 minutes later'] },
  { id: 'totals', name: 'What each one pays', say: 'can u reduce the budget in any way?', chat: ['What does each person pay?', '₹7,500 shared, plus their own flights'] },
  { id: 'save', name: 'Bring it down', say: 'ok take the rental car', chat: ['Can you reduce the budget?', 'A rental car, no driver. ₹7,100 each'] },
  { id: 'days', name: 'Three days', say: 'where do we eat on friday?', chat: ['Lay out the weekend', 'Beach on Friday, Pondicherry on Saturday, slow Sunday'] },
  { id: 'dinner', name: 'Food for both', say: 'cycling is too physical, anything easier?', chat: ['Where do we eat on Friday?', 'Veranda kitchen, 3 minutes away, veg and non-veg'] },
  { id: 'easier', name: 'Something easier', say: 'two of them want some time on their own', chat: ['Cycling is too physical', 'A pottery class instead, ₹300'] },
  { id: 'lanes', name: 'Time apart', say: 'anything im missing for saturday?', chat: ['Two of them want time on their own', 'Four at pottery, two free, dinner together at 7:30 pm'] },
  { id: 'marathon', name: 'The marathon', say: 'and if it rains?', chat: ['Anything I’m missing for Saturday?', 'A marathon shuts the road. Leave at 10:30, not 8:00'] },
  { id: 'rain', name: 'If it rains', say: 'are we actually good?', chat: ['And if it rains?', 'A covered café, 5 minutes away'] },
  { id: 'ready', name: 'Ready to approve', say: 'approve it', chat: ['Are we actually good?', 'Prices rechecked. ₹7,100 each, and all six are fine'] },
  { id: 'approved', name: 'Approved', say: 'book the homestay', chat: ['Approve it', 'One thing to book for each person'] },
  { id: 'dropout', name: 'Dev drops out', say: 'oh no. what do i do now?' },
  { id: 'smaller', name: 'A smaller car', say: 'take the smaller car. meera also has to leave early on sunday', chat: ['Dev can’t come. What do I do now?', 'A smaller car. ₹7,700 each, still under ₹8,000'] },
  { id: 'early', name: 'Meera leaves early', say: 'ok, what does each of us pay in the end?', chat: ['Meera has to leave on Sunday at noon', 'An earlier flight for her. Nothing changes for the rest'] },
  { id: 'final', name: 'Final cost, with flights', say: 'ok, tell everyone', chat: ['What does each of us pay in the end?', '₹13,500 to ₹16,300 in all, flights included'] },
  { id: 'message', name: 'One message', say: 'book the homestay', chat: ['Tell everyone', 'One update. All four friends are fine with it'] },
  { id: 'book', name: 'Back to MakeMyTrip', say: 'start again', to: 'start', chat: ['Book the homestay', 'Filled in on MakeMyTrip: five people, two rooms, ₹21,000'] },
];
export const at = id => SCENES.findIndex(scene => scene.id === id);
// The scenes, each with its first step. Steps are numbered inside their scene: 9.4 is the fourth step of scene 9.
export const CHAPTERS = [['First request', 'start'], ['Friends and dates', 'poll'], ['Group and budget', 'food'], ['A stay that fits', 'look'], ['Riya decides', 'decide'],
  ['Everyone’s flights', 'cities'], ['The weekend', 'days'], ['Ready to approve', 'ready'], ['Dev drops out', 'dropout'], ['Tell everyone, then book', 'message']];
for (const [i, scene] of SCENES.entries()) {
  scene.chapter = CHAPTERS.findLastIndex(([, id]) => at(id) <= i);
  scene.no = `${scene.chapter + 1}.${i - at(CHAPTERS[scene.chapter][1]) + 1}`;
}
// The short route for reviewers: only these steps, and what Riya says there so that it leads to the next one.
export const SHORT = {
  start: REQUEST, request: REQUEST, three: 'cant pick, let my friends vote', dates: '5 to 7 february. is 8k each okay for everyone?', nope: WISHES, stays: SAND,
  beach: 'i like this one. find flights that land together', flights: 'can u reduce the budget in any way?', save: 'ok take the rental car. whats the plan?', days: 'anything im missing for saturday?',
  marathon: 'are we actually good?', ready: 'approve it', dropout: 'oh no. what do i do now?', smaller: 'take the smaller car. meera also leaves early on sunday. what does each of us pay?', final: 'book the homestay', book: 'start again',
};
// The nearest step on the route, looking forward, or backward when going back.
export function onRoute(i, back, short) {
  while (short && SCENES[i] && !(SCENES[i].id in SHORT)) i += back ? -1 : 1;
  return i;
}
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
