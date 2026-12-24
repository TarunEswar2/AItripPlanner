// Scenes 6 to 10: flights, what each person pays, the weekend, approval, and the change of plan at the end.
// Everything here is made up. Distances and times are estimates.
import { spellTime } from './stays.js?v=my1hfza3';
import { at } from './poll.js?v=my1hfza3';
import { PHOTOS, answers, band, button, crowd, ico, photo, rating, rows, rupees, stars } from './ui.js?v=my1hfza3';

const time = (hour, min) => (hour + 12) * 60 + min; // afternoon times, as minutes in the day
export const clock = min => `${(Math.floor(min / 60) + 11) % 12 + 1}:${String(min % 60).padStart(2, '0')} ${min < 720 ? 'am' : 'pm'}`;
// Friday's flight there, Sunday's flight back, and what both cost together.
export const PEOPLE = [
  { name: 'Riya', city: 'Bengaluru', no: 'MY 512', leaves: time(4, 30), lands: time(5, 30), fare: 5800, back: ['MY 513', time(6, 20), time(7, 25)] },
  { name: 'Ananya', city: 'Pune', no: 'MY 214', leaves: time(3, 35), lands: time(5, 20), fare: 8200, back: ['MY 215', time(6, 40), time(8, 30)] },
  { name: 'Meera', city: 'Hyderabad', no: 'MY 336', leaves: time(4, 10), lands: time(5, 25), fare: 6000, back: ['MY 337', time(6, 30), time(7, 45)] },
  { name: 'Arjun', city: 'Kochi', no: 'MY 408', leaves: time(4, 20), lands: time(5, 35), fare: 6400, back: ['MY 409', time(6, 10), time(7, 20)] },
  { name: 'Kabir', city: 'Mumbai', no: 'MY 120', leaves: time(3, 15), lands: time(5, 10), fare: 8600, back: ['MY 121', time(7, 0), time(8, 55)] },
  { name: 'Dev', city: 'Delhi', no: 'MY 601', leaves: time(6, 20), lands: time(9, 10), fare: 10800, late: true, back: ['MY 602', time(7, 15), time(10, 5)] },
];
// Meera's flight sells out, and this one takes its place.
export const NEXT = { no: 'MY 338', leaves: time(5, 0), lands: time(6, 15) };
export const PICKUP = time(6, 30);
export const CITIES = PEOPLE.map(({ city }) => city);

// The shared cost, excluding flights. The stay, the car and the local rides are split, food is per person.
const STAY = 21000, RIDES = 3600, FOOD = 2000;
export const shared = (people, car) => (STAY + RIDES + car) / people + FOOD;
export const CARS = { driver: 8400, big: 6000, small: 3900 };
export const COST = { driver: shared(6, CARS.driver), rental: shared(6, CARS.big), five: shared(5, CARS.big), small: shared(5, CARS.small) };
export const POTTERY = 300;
export const EARLY = { no: 'MY 334', leaves: time(2, 30), lands: time(3, 45), fare: 6500 };
// The five who go, with the flights they end up on.
export const FINAL = PEOPLE.filter(({ name }) => name !== 'Dev').map(each => each.name === 'Meera' ? { ...each, ...NEXT, fare: EARLY.fare, back: [EARLY.no, EARLY.leaves, EARLY.lands] } : each);

// What is around Pondicherry's French Quarter, for the left column on Saturday.
export const PONDY = { title: 'Around the French Quarter',
  list: [['Pottery studio', 'walk', .6, 8, 12, 2], ['Promenade Beach', 'walk', .4, 5, 10, 5], ['Covered café', 'walk', .4, 5, 8, 3], ['Boat jetty', 'car', 8, 20, 40, 4]],
  quotes: [['The pottery class is relaxed. You can sit the whole time.', 'MakeMyTrip', 'Nov 2026', 5], ['Promenade is packed after five on Saturdays.', 'Reddit', 'Oct 2026']] };

// What Riya can add. Nobody has any of it until she picks it, and `yes` is how many of the six then say they're in.
export const THINGS = [
  { id: 'walk', name: 'Walk on the beach', when: 'Friday evening', note: '0.1 km, calm at night', icon: 'walk', price: 0, yes: 6 },
  { id: 'french', name: 'French Quarter', when: 'Saturday afternoon', note: 'On foot, busy after 5', icon: 'map-pin', price: 0, yes: 6 },
  { id: 'cycling', name: 'Cycling in Pondicherry', when: 'Saturday, 4 pm', note: '12 km, medium effort', icon: 'star', price: 300, yes: 3 },
  { id: 'pool', name: 'Pool afternoon', when: 'Sunday, 12:30 pm', note: 'At a resort nearby', icon: 'pool', price: 900, yes: 4 },
  { id: 'museum', name: 'DakshinaChitra museum', when: 'Sunday morning', note: '18 km, 1 h when packed', icon: 'heart', price: 200 },
];
const paid = n => n ? `${rupees(n)} each` : 'Free';

// Each day: time, what, note, icon, and "fixed" or who is in.
const DAYS = [
  ['Friday', 'Land and settle in', [['6:30 pm', 'Cab from the airport', '15 km, 1 h 10 when packed', 'car', 'fixed'], ['7:45 pm', 'Check in', 'Two rooms, by the sand', 'lock', 'fixed'], ['8:15 pm', 'Walk on the beach', '0.1 km, calm at night', 'walk'], ['9:15 pm', 'Dinner by the stay', 'Dev joins about 10', 'food']]],
  ['Saturday', 'Pondicherry', [['8:00 am', 'Drive down the coast', '145 km, 3 h 50 when packed', 'car', 'fixed'], ['12:30 pm', 'Lunch, then the French Quarter', 'On foot, busy after 5', 'walk'], ['4:00 pm', 'Cycling', '12 km, medium effort', 'star', '3 of 6 in, ₹300'], ['7:30 pm', 'Dinner, then drive back', '2 h 50 at night', 'food']]],
  ['Sunday', 'Slow morning, fly home', [['9:30 am', 'Breakfast at the stay', 'No alarm', 'food'], ['11:00 am', 'Beach', '0.1 km, calm', 'walk'], ['12:30 pm', 'Pool afternoon', 'Only for those who want it', 'pool', '4 of 6 in, ₹900'], ['3:30 pm', 'Cab to the airport', '15 km, 1 h 10 when packed', 'car', 'fixed']]],
];
const DINNERS = [
  { name: 'Veranda kitchen', recommended: true, how: ['walk', .2, 3, 5], score: ['Very Good', 4.4], menu: [['veg', 'Vegetable stew and appam', 260], ['veg', 'Paneer tikka', 280], ['nonveg', 'Fish curry meal', 340], ['nonveg', 'Chicken 65', 290]] },
  { name: 'Lighthouse grill', how: ['car', 2, 8, 20], score: ['Very Good', 4.3], menu: [['veg', 'Mushroom pepper fry', 270], ['nonveg', 'Grilled prawns', 480], ['nonveg', 'Mutton biryani', 380]] },
];
const EASIER = [
  { name: 'Pottery class', price: POTTERY, effort: 'Easy, you sit', where: ['walk', .6, 8, 12], score: 4.6, from: 'MakeMyTrip', icon: 'heart', recommended: true },
  { name: 'Sunset boat ride', price: 350, effort: 'Easy, a few steps', where: ['car', 8, 20, 40], score: 4.3, from: 'MakeMyTrip', icon: 'pool' },
  { name: 'Food walk', price: 250, effort: 'Light, 1.5 km', where: ['walk', .3, 4, 6], score: 4.4, from: 'Reddit', icon: 'food' },
];
const OPENS = 15 * 60, CLOSES = 21.5 * 60; // the flight chart runs from 3 pm to 9:30 pm
const along = min => `${((min - OPENS) / (CLOSES - OPENS) * 100).toFixed(1)}%`;

export function tripViews(g, { view, side }) {
  const now = () => at(view());
  // Shared cost each at this point of the story.
  const each = () => now() < at('acts') ? COST.driver : now() < at('dropout') ? COST.rental : now() < at('early') ? COST.five : COST.small;
  const person = () => PEOPLE.find(({ name }) => name === g.who);
  const price = n => `<strong>${rupees(n)} each</strong><small>Excluding flights</small>`;
  const tag = '<b class="tagged yes">Recommended</b>';
  const pick = (list, add) => `<div class="people">${list.map(({ name, city, fare }) => `<button type="button" data-who="${name}" aria-pressed="${name === g.who}"><b>${name}</b><small>${city}</small><strong>${rupees(add + fare)}</strong><small>In all</small></button>`).join('')}</div>`;
  const box = (kind, title, icon, body) => `<section class="box ${kind}"><h3>${ico(icon)}${title}</h3>${body}</section>`;
  const idea = (icon, title, text, act = '') => `<p class="idea">${ico(icon)}<span><b>${title}</b>${text}</span>${act}</p>`;
  const other = (what, label) => button(`else:${what}`, label, 'line');
  const trip = (title, no, leaves, lands) => `<p class="fact">${ico('plane')}<span><b>${title}</b> ${clock(leaves)} to ${clock(lands)}, ${no}</span></p>`;
  const chart = list => `<ol class="flights">${list.map(({ name, city, no, leaves, lands, fare, late }) => `<li${late ? ' class="late"' : ''}><p><b>${name}</b><small>${city}, ${no}</small></p>
    <span class="track"><i style="left:${along(leaves)};right:calc(100% - ${along(lands)})"></i></span><p><b>${clock(lands)}</b><small>${late ? 'Closest I found' : `Left ${clock(leaves)}`}</small></p><p><b>${rupees(fare)}</b><small>Return</small></p></li>`).join('')}</ol>`;

  const VIEWS = {
    cities: () => `${band('Got it, six starting points', 'Fix any that’s wrong')}<ul class="cities">${PEOPLE.map(({ name, city }) => `<li><label><b>${name}</b>
      <select data-city="${name}">${CITIES.map(each => `<option${each === (g.city[name] ?? city) ? ' selected' : ''}>${each}</option>`).join('')}</select></label></li>`).join('')}</ul>
      ${idea('lock', 'Each person books their own flight', 'I only line them up. You can skip anyone who comes by train.')}`,
    flights: () => `${band('Five of you land within 25 minutes', 'Dev can’t, so here is his closest')}${chart([...PEOPLE].sort((a, b) => a.lands - b.lands))}
      ${idea('info', 'Nothing from Delhi lands before 9:10 pm', 'So dinner is next to the stay, and Dev can join late.', other('Dev on the 9:10 pm flight', 'Land at 11:40 am'))}`,
    soldout: () => `${band('I checked the seats again. Meera’s flight just sold out', 'The next one lands 50 minutes later')}<div class="ways">
      ${box('was', 'Sold out', 'close', trip('Hyderabad', 'MY 336', PEOPLE[2].leaves, PEOPLE[2].lands) + `<strong>${rupees(PEOPLE[2].fare)} return</strong>`)}
      ${box('now', 'Next one', 'tick', trip('Hyderabad', NEXT.no, NEXT.leaves, NEXT.lands) + `<strong>${rupees(PEOPLE[2].fare)} return</strong>`)}</div>
      ${idea('car', `Airport pick-up moves to ${clock(PICKUP)}`, `Kabir waits longest, ${spellTime(PICKUP - PEOPLE[4].lands)}. Nobody else’s flight changes.`)}`,
    totals: () => `${band(`${rupees(COST.driver)} is the same for everyone`, 'Flights are not')}${pick(PEOPLE, COST.driver)}
      <div class="ways"><section class="box now"><h3>${ico('user')}What ${g.who} pays</h3>${rows([['Shared trip', rupees(COST.driver), '', 'users'], ['Return flights', rupees(person().fare), '', 'plane'], ['Total, including flights', rupees(COST.driver + person().fare), 'next', 'check']])}</section>
      <section class="box"><h3>${ico('plane')}${g.who}’s flights</h3>${g.who === 'Meera' ? trip('Friday', NEXT.no, NEXT.leaves, NEXT.lands) : trip('Friday', person().no, person().leaves, person().lands)}${trip('Sunday', ...person().back)}</section></div>`,
    save: () => `${band('Yes. Drive yourselves', '₹400 less each')}<div class="ways">
      ${box('now', 'Rental car', 'car', `${tag}${rows([['Car, each', rupees(CARS.big / 6)], ['Who drives', 'One of you']])}${price(COST.rental)}${button('next', 'Take the rental')}`)}
      ${box('', 'Car with driver', 'user', `${rows([['Car, each', rupees(CARS.driver / 6)], ['Who drives', 'The driver']])}${price(COST.driver)}${other('the rental car', 'Keep the driver')}`)}</div>
      ${idea('check', 'The stay, the food and the days stay the same', 'The rental asks for a deposit. You get it back.')}`,
    acts: () => `${band('Things to do near your stay', 'Nothing is in the plan until you add it')}${THINGS.map(({ id, name, when, note, icon, price }) =>
      `<p class="idea">${ico(icon)}<span><b>${name}</b>${when}. ${note}<br>${paid(price)}</span><button type="button" class="line" data-thing="${id}" aria-pressed="${g.things.includes(id)}">${g.things.includes(id) ? 'Added' : 'Add'}</button></p>`).join('')}`,
    who: () => `${band('Your friends answered', 'Counts, never names')}<div class="ways">${THINGS.filter(({ yes }) => yes).map(({ name, when, icon, price, yes }) =>
      `<section class="box"><h3>${ico(icon)}${name}</h3><p>${when}, ${paid(price).toLowerCase()}</p><p class="count">${answers(yes, 6)}</p><b>${yes} of 6 are in</b></section>`).join('')}</div>
      ${idea('info', 'Nobody has to join', 'Paid things cost only the people who are in.')}`,
    days: () => `${band(`Your weekend, ${rupees(COST.rental)} each`, 'excluding flights')}
      <section class="guide"><span class="shot">${photo(10)}${photo(6)}${photo(17)}</span><div><h3>Your plan is ready. Have a look</h3><p>Photos, reviews and who’s in, day by day. You can try other options there.</p>${button('plan', 'Open the plan')}</div></section><div class="ways three days">${DAYS.map(([day, title, list]) => `<section class="box"><h3>${day}</h3><p>${title}</p><ol>${list.map(([when, what, note, icon, kind]) => `<li>${ico(icon)}<span><small>${when}</small><b>${what}</b><small>${note}</small>${kind === 'fixed' ? `<small class="pin">${ico('lock')}Fixed</small>` : kind ? `<small class="pin extra">${kind}</small>` : ''}</span></li>`).join('')}</ol></section>`).join('')}</div>`,
    dinner: () => `${band('Friday dinner, for one veg and four non-veg', 'Both places serve both')}<p class="filter" role="group" aria-label="Show dishes">${[['', 'All dishes'], ['veg', 'Only veg'], ['nonveg', 'Only non-veg']].map(([id, label]) => `<button type="button" data-diet="${id}" aria-pressed="${g.diet === id}">${label}</button>`).join('')}</p>
      <div class="ways">${DINNERS.map(({ name, recommended, how: [by, km, quick, worst], score, menu }) => `<section class="box${recommended ? ' now' : ''}"><h3>${ico('food')}${name}</h3>${recommended ? tag : ''}${rating(score)}<p class="fact">${ico(by)}${km} km, ${spellTime(quick)}, ${spellTime(worst)} when packed</p>
      ${rows(menu.filter(([kind]) => !g.diet || kind === g.diet).map(([kind, dish, cost]) => [`<i class="${kind}" role="img" aria-label="${kind === 'veg' ? 'Veg' : 'Non-veg'}"></i>${dish}`, rupees(cost)]))}${recommended ? button('next', 'Keep this one') : other('the Veranda kitchen', 'Swap to this')}</section>`).join('')}</div>`,
    easier: () => `${band('Three easier things for the same slot', 'Saturday, 4 pm')}<div class="ways three">${EASIER.map(({ name, price, effort, where: [by, km, quick, worst], score, from, icon, recommended }) => `<section class="box${recommended ? ' now' : ''}"><h3>${ico(icon)}${name}</h3>${recommended ? tag : ''}
      <p class="fact">${stars(score)}${score}, ${from}</p><p class="fact">${ico('user')}${effort}</p><p class="fact">${ico(by)}${km} km, ${spellTime(worst)} when packed</p><strong>${rupees(price)} each</strong>${recommended ? button('next', 'Swap it in') : other('the pottery class', 'Pick this')}</section>`).join('')}</div>
      ${idea('check', 'Only this slot changes', 'The rest of Saturday stays as it was.')}`,
    lanes: () => `${band('Saturday, 4 to 7 pm, in two groups', 'Nobody has to say why')}<div class="ways">
      ${box('now', 'Pottery class', 'heart', `<p class="count">${answers(4, 4)}</p>${rows([['In so far', '4'], ['Cost, only for them', `${rupees(POTTERY)} each`]])}`)}
      ${box('', 'Free time', 'walk', `<p class="count">${answers(2, 2)}</p>${rows([['On their own', '2'], ['Promenade Beach', '5 min walk']])}`)}</div>
      ${idea('food', 'Back together at 7:30 pm for dinner', 'Anyone can switch groups until Saturday noon.', button('meet', 'Move the time', 'line'))}`,
    marathon: () => `${band('There’s a marathon on Saturday', 'The beach road is shut till 10 am')}<div class="ways">
      ${box('now', 'Leave at 10:30 am', 'clock', `${tag}${rows([['Road', 'Open', '', 'car'], ['Breakfast', 'At the stay', '', 'food'], ['In Pondicherry by', '2:20 pm', '', 'map-pin']])}${button('next', 'Leave at 10:30')}`)}
      ${box('was', 'Leave at 8:00 am', 'close', `${rows([['Road', 'Shut', 'later', 'car'], ['Breakfast', 'On the way', 'later', 'food'], ['In Pondicherry by', 'Can’t say', 'later', 'map-pin']])}${other('leaving at 10:30', 'Keep 8:00')}`)}</div>
      ${idea('info', 'Times count the slowest Saturday traffic', 'Lunch moves to 2:30. Pottery at 4 still works.')}`,
    rain: () => `${band('Rain is likely after 3 on Saturday', 'Only the free time is outdoors')}<div class="ways">
      ${box('was', 'Promenade Beach', 'walk', `<p>No cover, and nowhere to sit.</p><p class="fact">${crowd(5)}</p>`)}
      ${box('now', 'Covered café', 'food', `${tag}<p>0.4 km from the pottery studio, 5 minutes on foot.</p><p class="fact">${crowd(3)}</p>`)}</div>
      ${idea('check', 'Pottery and dinner are indoors', 'They stay as they are.')}`,
    ready: () => `${band('Almost. I rechecked the prices just now', '')}<div class="ways">
      <section class="box"><h3>${ico('check')}${rupees(COST.rental)} each, excluding flights</h3>${rows([['Homestay, 2 nights', `${rupees(STAY / 6)}<small class="sure">Checked just now</small>`, '', 'bed'], ['Rental car', `${rupees(CARS.big / 6)}<small class="sure">Checked just now</small>`, '', 'car'], ['Food', `${rupees(FOOD)}<small>Estimate</small>`, '', 'food'], ['Local rides', `${rupees(RIDES / 6)}<small>Estimate</small>`, '', 'map-pin']])}</section>
      <section class="box"><h3>${ico('users')}The group</h3><p class="count">${answers(6, 6)}</p><p>6 of 6 said yes on the link you shared. No names.</p>${rows([['Flights', 'Each books their own', 'later', 'plane'], ['Pottery', `${rupees(POTTERY)}, optional`, 'later', 'heart'], ['Saturday', 'Leave at 10:30 am', 'later', 'clock']])}</section></div>`,
    approved: () => `${band('Approved. One thing for each of you', 'Nothing is paid yet')}<ul class="todo">${PEOPLE.map(({ name, city, leaves, fare }) => `<li><span><b>${name}</b>${name === 'Riya' ? 'Book the homestay, then your ' : 'Book the '}${clock(name === 'Meera' ? NEXT.leaves : leaves)} from ${city}</span><span><b>${rupees(COST.rental + fare)}</b><small>In all, with flights</small></span></li>`).join('')}</ul>`,
    dropout: () => `${band('Okay, five of you. I’ve paused the booking', '')}<div class="ways">
      ${box('was', 'Before, six of you', 'users', price(COST.rental))}
      ${box('over', 'Now, five of you', 'users', `${price(COST.five)}<b class="fit">${ico('info')}${rupees(COST.five - 8000)} over your ₹8,000</b>`)}</div>
      <section class="box"><h3>What it touches</h3>${rows([['Split of the stay', '5 ways, not 6', '', 'bed'], ['Car', 'Seven seats, too big', '', 'car'], ['Boys’ room', 'Two, not three', '', 'users'], ['Dinner by the stay', 'No late arrival', 'later', 'food'], ['Everything else', 'Stays as it was', 'later', 'check']])}</section>`,
    smaller: () => `${band('A smaller car brings it back under ₹8,000', '')}<div class="ways">
      ${box('now', 'Five seats', 'car', `${tag}${rows([['Car, each', rupees(CARS.small / 5)]])}${price(COST.small)}<b class="fit yes">Fits your budget</b>${button('next', 'Take the smaller car')}`)}
      ${box('', 'Seven seats', 'car', `${rows([['Car, each', rupees(CARS.big / 5)]])}${price(COST.five)}<b class="fit">${ico('info')}${rupees(COST.five - 8000)} over your ₹8,000</b>${other('the smaller car', 'Keep the big one')}`)}</div>
      ${idea('bed', 'Both rooms still work, three and two', 'And the food adds up now: one veg, four non-veg.')}`,
    early: () => `${band('Got it. Meera flies home earlier', 'Nothing changes for the rest of you')}<div class="ways">
      ${box('now', 'Meera’s Sunday', 'user', `${rows([['9:30 am', 'Breakfast with everyone'], ['12:00 pm', 'Cab to the airport'], [clock(EARLY.leaves), `Flight home, ${EARLY.no}`]])}<strong>${rupees(COST.small + EARLY.fare)} in all</strong><small>${rupees(EARLY.fare - PEOPLE[2].fare)} more for the earlier flight</small>`)}
      ${box('', 'The other four', 'users', `${rows([['9:30 am', 'Breakfast'], ['11:00 am', 'Beach'], ['3:30 pm', 'Cab to the airport']])}${price(COST.small)}`)}</div>`,
    final: () => {
      const { name, no, leaves, lands, fare, back } = FINAL.find(each => each.name === g.who);
      return `${band('What each of you pays in the end', 'Flights included')}${pick(FINAL, COST.small)}
      <div class="ways"><section class="box now"><h3>${ico('user')}What ${name} pays</h3>${rows([['Homestay, 2 nights', rupees(STAY / 5), '', 'bed'], ['Rental car', rupees(CARS.small / 5), '', 'car'], ['Local rides', rupees(RIDES / 5), '', 'map-pin'], ['Food', rupees(FOOD), '', 'food'], ['Shared trip, all of the above', rupees(COST.small), 'next', 'users'], ['Return flights', rupees(fare), '', 'plane'], ['Total, including flights', rupees(COST.small + fare), 'next', 'check']])}</section>
      <section class="box flights-first"><h3>${ico('plane')}${name}’s flights</h3>${trip('Friday', no, leaves, lands)}${trip('Sunday', ...back)}${name === 'Meera' ? '<p>The earlier flight home is ₹500 more.</p>' : ''}<p>Pottery on Saturday is optional, ${rupees(POTTERY)} more.</p></section></div>`;
    },
    message: () => `${band('One message for everyone', 'You sent it, I never do')}<div class="ways">
      <section class="box"><h3>${ico('file')}What changed</h3>${rows([['People', '<s>6</s> 5', '', 'users'], ['Car', '<s>7 seats</s> 5 seats', '', 'car'], ['Each, excluding flights', `<s>${rupees(COST.rental)}</s> ${rupees(COST.small)}`, '', 'star'], ['With pottery', rupees(COST.small + POTTERY), 'later', 'heart'], ['Sunday', 'Meera leaves at noon', 'later', 'clock']])}</section>
      <section class="box now"><h3>${ico('users')}Is that okay for you?</h3><p class="count">${answers(4, 4)}</p><p>4 of 4 friends said yes on the link you sent. It’s ₹600 more each, so the question went with it.</p>${button('sharing', 'Share it again', 'line')}</section></div>`,
    book: () => `<article class="so-far hotel"><div class="main-shot">${photo(20, PHOTOS[20][0])}</div><div class="about"><small class="fact">${ico('map-pin')}Thiruvanmiyur, Chennai</small><h2 tabindex="-1">Homestay on the beach</h2>${rating(['Very Good', 4.3, '96'], true)}
      <p class="fact">${ico('calendar')}Fri 5 to Sun 7 February, 2 nights</p><p class="fact">${ico('bed')}2 rooms</p><p class="fact">${ico('users')}5 adults</p><strong>${rupees(STAY)} for the stay</strong><small>${rupees(STAY / 5)} each</small></div></article>
      ${idea('check', 'All filled in from your plan', 'You’re back on MakeMyTrip. Paying isn’t part of this demo.')}
      <div class="ways">${box('', 'Next, the rental car', 'car', `<p>Five seats, Friday to Sunday, ${rupees(CARS.small)}</p>`)}${box('', 'Then the flights', 'plane', '<p>Each friend books their own</p>')}</div>`,
  };
  const none = () => '', next = label => () => button('next', label), cost = () => `${rupees(each())} each, excluding flights`;
  const totals = add => `<div><h3>In all, with flights</h3>${rows(PEOPLE.map(({ name, fare }) => [name, rupees(add + fare)]))}</div>`;
  const SIDES = {
    cities: side('Your flights', () => 'Six starting points', () => 'Everyone lands in Chennai', () => button('find', 'Find flights')),
    flights: side('Your flights', () => 'Friday, 5 February', () => 'Sorted by when they land', next('Use these flights')),
    soldout: side('Your flights', () => 'One flight changed', () => `Meera lands at ${clock(NEXT.lands)}`, next('Take the next one')),
    totals: side('Your cost', () => rupees(COST.driver) + ' each', () => 'Excluding flights', next('Can we bring it down?')),
    save: side('Your cost', () => `${rupees(COST.rental)} each`, () => 'With the rental car, excluding flights', () => totals(COST.rental)),
    acts: side('Your weekend', () => g.things.length ? `${g.things.length} added` : 'Nothing added yet', () => 'You pick, then your friends say if they’re in', () => button('ask6', 'Ask who’s in')),
    who: side('Your weekend', () => 'Four things to do', () => 'With how many are in for each', next('Put them into days')),
    days: side('Your weekend', () => 'Three days', cost, () => button('next', 'Looks good', 'line')),
    dinner: side('Your weekend', () => 'Friday dinner', () => 'One veg, four non-veg, one open', none),
    easier: side('Your weekend', () => 'Saturday, 4 pm', () => 'Cycling comes out', none),
    lanes: side('Your weekend', () => 'Two groups', () => 'Together again at 7:30 pm', next('Looks good')),
    marathon: side('Your weekend', () => 'Saturday morning', () => 'One road is closed', none),
    rain: side('Your weekend', () => 'Saturday, plan B', () => 'Kept behind the plan until you need it', () => button('next', 'Switch to the café') + other('the covered café', 'Keep the beach')),
    ready: side('Your plan', () => `${rupees(COST.rental)} each`, () => 'Excluding flights. Approving pays nothing.', next('Approve plan')),
    approved: side('Your plan', () => 'Approved', cost, () => button('booking', 'Book the homestay') + button('sharing', 'Share the plan', 'line')),
    dropout: side('Your plan', () => 'Booking paused', cost, next('Fix it')),
    smaller: side('Your plan', () => 'Five of you', cost, none),
    early: side('Your plan', () => 'Meera’s flight home', () => `${clock(EARLY.leaves)} on Sunday`, () => button('next', 'Take the earlier flight') + other('the earlier flight', 'Keep the old one')),
    final: side('Your cost', () => `${rupees(COST.small)} each`, () => 'Shared, plus your own flights', next('Tell everyone')),
    message: side('Your plan', () => 'Everyone is told', cost, next('Book the homestay')),
    book: side('Booking', () => rupees(STAY), () => '2 nights, 2 rooms, 5 adults', () => button('again', 'Start again')),
  };
  const BARS = {
    cities: () => ['Six cities', 'Everyone lands in Chennai', button('find', 'Find flights')],
    flights: () => ['Five together', 'Dev lands at 9:10 pm', button('next', 'Use these')],
    soldout: () => ['50 min later', 'Same fare', button('next', 'Take it')],
    totals: () => [`${rupees(COST.driver)} each`, 'Excluding flights', button('next', 'Bring it down')],
    acts: () => [g.things.length ? `${g.things.length} added` : 'Nothing added', 'You pick, they join', button('ask6', 'Ask who’s in')],
    who: () => ['Four things', 'Nobody has to join', button('next', 'Into the days')],
    days: () => [`${rupees(COST.rental)} each`, 'Excluding flights', button('next', 'Looks good')],
    lanes: () => ['Two groups', 'Dinner together at 7:30', button('next', 'Looks good')],
    rain: () => ['Plan B', 'Covered, 5 min away', button('next', 'Switch')],
    ready: () => [`${rupees(COST.rental)} each`, 'Excluding flights', button('next', 'Approve plan')],
    approved: () => ['Approved', 'Nothing is paid', button('booking', 'Book')],
    dropout: () => [`${rupees(COST.five)} each`, `${rupees(COST.five - 8000)} over`, button('next', 'Fix it')],
    early: () => ['Meera, 2:30 pm', '₹500 more for her', button('next', 'Take it')],
    final: () => [`${rupees(COST.small)} each`, 'Plus your own flights', button('next', 'Tell everyone')],
    message: () => ['4 of 4 are fine', 'Counts, never names', button('next', 'Book the stay')],
    book: () => [rupees(STAY), 'Paying isn’t part of this', button('again', 'Start again')],
  };
  const HINTS = {
    cities: 'Change any city. I’ll line the flights up again.', flights: 'The shaded part is when five of you land.', soldout: 'Only Meera’s flight changes.', totals: 'Tap a name to see what they pay.', save: 'One change, and all six totals drop.',
    acts: 'Add what sounds good. You can change it later.', who: 'Three for cycling, so it stays optional.', days: 'The Plan button is always there, at every step.', dinner: 'The veg count from earlier is used here.', easier: 'One piece changes, not the whole day.', lanes: 'Room to split up, and a time to meet.', marathon: 'Easy to miss when you plan by hand.', rain: 'Each day has one backup.',
    ready: 'Checked prices and guesses are marked.', approved: 'If anything changes before you book, just tell me.', dropout: 'Only the marked parts changed.', smaller: 'You see the price before you agree.', early: 'Her flight, her cost. Yours stays.', final: 'Tap a name. Each friend only sees their own.', message: 'One update, not twenty messages.', book: 'From one photo to a booking page.',
  };
  return { VIEWS, SIDES, BARS, HINTS, each };
}
