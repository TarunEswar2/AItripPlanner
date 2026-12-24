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
  { id: 'food', name: 'Who eats what?', say: `2 veg, 4 non veg. ${ROOM_LINE}` },
  { id: 'rooms', name: 'Who shares a room?', say: SWAP, chat: ['Girls in one room, boys in the other', 'Two rooms, three beds in each'] },
  { id: 'swap', name: 'The food changes', say: MONEY, chat: ['Change the food to 4 non-veg and 1 veg', 'Only places that serve both. One of you is still open'] },
  { id: 'tight', name: 'Checking ₹6,000', say: 'and what does 6k get us?' },
  { id: 'six', name: 'What ₹6,000 gets you', say: 'hmm. what if we go a bit higher?', chat: ['Can we do ₹6,000 each?', 'Chennai only. No car, so no Pondicherry'] },
  { id: 'budget', name: 'What the money buys', say: 'lets go with 8k. ask everyone if thats okay' },
  { id: 'group', name: 'Okay for everyone?', say: 'one of them said no. what now?' },
  { id: 'nope', name: 'One says it’s too much', say: WISHES, chat: ['₹8,000 each. Is everyone okay with it?', 'One isn’t, so I aim for ₹7,500 and never go above ₹8,000'] },
  { id: 'look', name: 'Checking stays', say: 'did it stop?' },
  { id: 'lost', name: 'Connection lost', say: 'try again' },
  { id: 'again', name: 'Checking again', say: 'show me the stays' },
  { id: 'stays', name: 'Three stays', say: 'is it okay to walk back to the homestay at night?', chat: ['Kabir wants a resort, but we said ₹8,000', 'No resort fits. A homestay does, at ₹7,500'] },
  { id: 'stay', name: 'Is it safe?', say: SAND, chat: ['Is it okay to walk back at night?', 'Mostly yes. Two of three guests said so'] },
  { id: 'beach', name: 'One on the beach', say: 'i like this one', chat: ['Find a homestay with a beach', 'One on the sand for the same ₹7,500, further from the city'] },
  { id: 'decide', name: 'Who decides?', say: 'ill just decide myself' },
  { id: 'locked', name: 'Stay locked', say: 'i told the group. one of them says its too far from the city', chat: ['I’ll just decide myself', 'Homestay on the beach, locked. Nothing is paid'] },
  { id: 'unhappy', name: 'One friend isn’t happy', say: 'keep it, now flights. im in bengaluru, ananya pune, meera hyderabad, arjun kochi, kabir mumbai, dev delhi', chat: ['One of them says it’s too far', 'The first homestay is closer. You kept the one on the beach'] },
  { id: 'cities', name: 'Starting points', say: 'find flights that land together' },
  { id: 'flights', name: 'Landing together', say: 'use these', chat: ['Find flights that land together', 'Five land by 5:35 pm. Dev’s closest is 9:10 pm'] },
  { id: 'soldout', name: 'A flight sells out', say: 'take the next one. what does each of us pay?', chat: ['Use these flights', 'Meera’s sold out. The next one lands 50 minutes later'] },
  { id: 'totals', name: 'What each one pays', say: 'can u reduce the budget in any way?', chat: ['What does each person pay?', '₹7,500 shared, plus their own flights'] },
  { id: 'save', name: 'Bring it down', say: 'ok take the rental car. what can we do there?', chat: ['Can you reduce the budget?', 'A rental car, no driver. ₹7,100 each'] },
  { id: 'acts', name: 'Things to do', say: 'a beach walk, the french quarter, cycling and a pool afternoon. ill ask who wants what', chat: ['What can we do there?', 'You picked four things. Nothing is added by itself'] },
  { id: 'who', name: 'Who’s in for what', say: 'ok, put it all into a plan', chat: ['Who wants what?', 'All six for the walk and the French Quarter, three for cycling, four for the pool'] },
  { id: 'days', name: 'Three days', say: 'where do we eat on friday?', chat: ['Put it all into a plan', 'Beach on Friday, Pondicherry on Saturday, slow Sunday'] },
  { id: 'dinner', name: 'Food for both', say: 'three of them say cycling is too physical, anything easier?', chat: ['Where do we eat on Friday?', 'Veranda kitchen, 3 minutes away, veg and non-veg'] },
  { id: 'easier', name: 'Something easier', say: 'swap in pottery. two of them also want some time on their own', chat: ['Three of them find cycling too physical', 'A pottery class instead, ₹300'] },
  { id: 'lanes', name: 'Time apart', say: 'anything im missing for saturday?', chat: ['Two of them want time on their own', 'Four at pottery, two free, dinner together at 7:30 pm'] },
  { id: 'marathon', name: 'The marathon', say: 'and if it rains?', chat: ['Anything I’m missing for Saturday?', 'A marathon shuts the road. Leave at 10:30, not 8:00'] },
  { id: 'rain', name: 'If it rains', say: 'i shared the plan with everyone. are we actually good?', chat: ['And if it rains?', 'A covered café, 5 minutes away'] },
  { id: 'ready', name: 'Ready to approve', say: 'approve it', chat: ['Are we actually good?', 'Prices rechecked. ₹7,100 each, and all six are fine'] },
  { id: 'approved', name: 'Approved', say: 'wait, dev just called. he cant come', chat: ['Approve it', 'One thing to book for each person'] },
  { id: 'dropout', name: 'Dev drops out', say: 'can you get us back under 8k each?' },
  { id: 'smaller', name: 'A smaller car', say: 'take the smaller car. meera also has to leave on sunday at noon', chat: ['Dev can’t come. Get us back under ₹8,000', 'A smaller car. ₹7,700 each, still under ₹8,000'] },
  { id: 'early', name: 'Meera leaves early', say: 'ok, what does each of us pay in the end?', chat: ['Meera has to leave on Sunday at noon', 'An earlier flight for her. Nothing changes for the rest'] },
  { id: 'final', name: 'Final cost, with flights', say: 'ok, i sent the new plan to everyone', chat: ['What does each of us pay in the end?', '₹13,500 to ₹16,300 in all, flights included'] },
  { id: 'message', name: 'One message', say: 'book the homestay', chat: ['Tell everyone', 'One update. All four friends are fine with it'] },
  { id: 'book', name: 'Back to MakeMyTrip', say: 'start again', to: 'start', chat: ['Book the homestay', 'Filled in on MakeMyTrip: five people, two rooms, ₹21,000'] },
];
export const at = id => SCENES.findIndex(scene => scene.id === id);
// The scenes, each with its first step. Steps are numbered inside their scene: 9.4 is the fourth step of scene 9.
export const CHAPTERS = [['First request', 'start'], ['Friends and dates', 'poll'], ['Group and budget', 'food'], ['A stay that fits', 'look'], ['Riya decides', 'decide'],
  ['Everyone’s flights', 'cities'], ['The weekend', 'acts'], ['Ready to approve', 'ready'], ['Dev drops out', 'dropout'], ['Tell everyone, then book', 'message']];
for (const [i, scene] of SCENES.entries()) {
  scene.chapter = CHAPTERS.findLastIndex(([, id]) => at(id) <= i);
  scene.no = `${scene.chapter + 1}.${i - at(CHAPTERS[scene.chapter][1]) + 1}`;
}
// The short route for reviewers: only these steps, and what Riya says there so that it leads to the next one.
export const SHORT = {
  start: REQUEST, request: REQUEST, three: 'i asked my friends. chennai and pondicherry won', dates: '5 to 7 february. i asked, and one of them says 8k is too much', nope: WISHES, stays: SAND,
  beach: 'i like this one, now flights. im in bengaluru, the others in pune, hyderabad, kochi, mumbai and delhi', flights: 'can u reduce the budget in any way?', save: 'ok take the rental car. what can we do there?',
  acts: 'a beach walk, the french quarter, cycling and a pool afternoon. ill ask who wants what', who: 'ok, put it all into a plan', days: 'three of them say cycling is too physical, anything easier?',
  easier: 'swap in pottery. anything im missing for saturday?', marathon: 'i shared the plan with everyone. are we actually good?', ready: 'wait, dev just called. he cant come', dropout: 'can you get us back under 8k each?',
  smaller: 'take the smaller car. meera also has to leave on sunday at noon. what does each of us pay?', final: 'book the homestay', book: 'start again',
};
// For whoever is watching: what is going on at each step, and why Riya says what she says. Shown in the bubble.
// At these steps the next thing is news only Riya has. No button may jump there: it puts her words in the prompt, for her to send.
export const NEWS = ['rooms', 'locked', 'dinner', 'easier', 'approved', 'smaller'];
export const WHY = {
  start: 'Riya wants a weekend away with five friends. She has no plan yet, so she starts with a loose question.',
  vague: '“Somewhere nice” is too little to go on. myriad asks for one real thing: a place, a photo or a budget.',
  request: 'Now she adds a beach photo and a rough budget. myriad works out a place from those.',
  three: 'Three beaches that look like her photo. Riya can’t choose for six people, so she’ll ask them.',
  listing: 'She opens one to see the good, the bad and the cost before asking anyone.',
  poll: 'She told myriad she can’t pick. It writes a poll that she sends herself.',
  votes: 'Her friends tap the link she sent. She sees how many voted, never who.',
  pair: 'Riya’s own vote. Two pictures at a time is easier than comparing three lists.',
  pair2: 'The winner meets the last picture. After this her vote is in.',
  dates: 'The friends picked the place. Only Riya knows when they’re free, so myriad asks.',
  set: 'Place and dates are the first two parts of the plan. Next, the people.',
  food: 'myriad can’t know who eats what, so it asks before it looks at stays or restaurants.',
  rooms: 'Riya asked for girls in one room and boys in the other. myriad won’t guess that from names, so she taps it in.',
  swap: 'Riya corrects herself. Only the food changes, and she isn’t asked anything twice.',
  tight: 'She says some friends are short on money and names ₹6,000. myriad checks before it answers.',
  six: 'An honest answer: ₹6,000 works, but Pondicherry drops out. So she asks about paying a bit more.',
  budget: 'She moves the slider and sees what each amount buys.',
  group: 'She picked ₹8,000 and asked everyone. The answers come in without names.',
  nope: 'One friend finds it too much. Riya also tells myriad that Kabir wants a resort, so two wishes now clash.',
  look: 'myriad looks for a stay that suits both the budget and the wishes she just named.',
  lost: 'The connection drops halfway. This shows that nothing she told myriad is lost.',
  again: 'It picks up where it stopped.',
  stays: 'No resort fits ₹8,000. A homestay does, with a pool afternoon she can add if she wants.',
  stay: 'She asks about walking back at night. The answer comes from guest reviews, good and bad.',
  beach: 'She wanted sand at the door, so myriad found a second homestay at the same price.',
  decide: 'She could share it or start a vote. Riya decides by herself this time.',
  locked: 'The stay is now part of the plan. Riya tells the others outside myriad.',
  unhappy: 'Riya reports back: one friend finds it too far. myriad shows the closer one, and she keeps hers.',
  cities: 'She just listed where everyone lives. myriad fills it in and lets her fix mistakes.',
  flights: 'It lines up six flights. Five land close together, and Dev gets the closest one there is.',
  soldout: 'myriad checked the seats again when she said “use these”. One was gone, so it offers the next.',
  totals: 'The trip costs the same for all, but flights don’t. Tap a name to see that person’s total.',
  save: 'She asks for a cheaper way. Driving themselves saves ₹400 each.',
  acts: 'No activities are planned yet. myriad only suggests what’s near, and Riya adds what she likes.',
  who: 'She asked the group about her four picks. These are their answers, as counts.',
  days: 'Her picks are laid out over three days. myriad points her to the full plan. Open it to see photos, reviews and who’s in.',
  dinner: 'She asks about Friday dinner. The food she told myriad earlier decides the places.',
  easier: 'Three friends told Riya cycling is too much, and she passed it on. Only that one slot changes.',
  lanes: 'She said two friends want time alone. Four go to pottery, two are free, and they meet for dinner.',
  marathon: 'She asks if she missed anything. A marathon shuts the road that morning.',
  rain: 'She asks about rain. Only the outdoor part needs a backup.',
  ready: 'She shared the plan and everyone said yes. myriad checks the prices again before she approves.',
  approved: 'Approved, but nothing is booked. If anything changes now, only Riya can tell myriad.',
  dropout: 'Riya says Dev can’t come. myriad pauses the booking and marks only what that touches.',
  smaller: 'She asked to get back under ₹8,000. With five people, a smaller car does it.',
  early: 'She also said Meera leaves on Sunday at noon. Only Meera’s flight and cost change.',
  final: 'Before telling anyone, Riya wants each person’s real cost, flights included.',
  message: 'She sent one update, and her four friends said yes. Now she can book.',
  book: 'The plan fills in the MakeMyTrip booking page. Paying isn’t part of this demo.',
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
