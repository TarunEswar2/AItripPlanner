// The plan so far: what is decided at a step, who is in, and what else each part could be.
import { SCENES, at } from './poll.js?v=my1mriss';
import { CARS, COST, FINAL, NEXT, PEOPLE, THINGS, clock, shared } from './trip.js?v=my1mriss';
import { PLACES } from './places.js?v=my1mriss';
import { answers, crowd, ico, photo, rating, rupees, stars } from './ui.js?v=my1mriss';
import { spellTime, stayBy } from './stays.js?v=my1mriss';

// Shared cost each, once there is a stay.
export const eachAt = i => i < at('locked') ? 0 : i < at('acts') ? COST.driver : i < at('dropout') ? COST.rental : i < at('early') ? COST.five : COST.small;
// One card: id, day (0 the whole trip, 1 to 3 Friday to Sunday, 'stay' the stay), icon, title, line, who is in as [in, all] or words,
// the step that set it, other options as [name, note, extra cost each], and a time once the days are laid out.
export function planAt(i) {
  const on = id => i >= at(id), all = on('dropout') ? 5 : 6, list = [];
  const add = (id, day, icon, title, line, who, from, options, time) => list.push({ id, day, icon, title, line, who, from, options, time: on('days') ? time : undefined });
  const later = on('rain'); // she moved Saturday's start because of the marathon
  if (on('dates')) add('place', 0, 'map-pin', 'Chennai and Pondicherry', 'City beaches and a French town', '3 of 4 votes', 'votes', [['Gokarna', 'Quiet coves, a long drive in', 500], ['Goa', 'Palolem, the calmer south side', 2500]]);
  if (on('set')) add('dates', 0, 'calendar', '5 to 7 February', 'Friday to Sunday, 2 nights', [all, all], 'dates', [['12 to 14 February', 'Valentine’s weekend, busier', 600], ['26 to 28 February', 'Same prices', 0]]);
  if (on('rooms')) add('food', 0, 'food', !on('swap') ? '2 veg, 4 non-veg' : all === 5 ? '1 veg, 4 non-veg' : '1 veg, 4 non-veg, 1 open', 'Every place to eat serves both', [all === 5 || !on('swap') ? all : 5, all], on('swap') ? 'swap' : 'food', [['Everyone veg', 'More places to pick from', 0]]);
  if (on('swap')) add('rooms', 0, 'bed', 'Girls’ room and boys’ room', `3 girls, ${all - 3} boys`, [all, all], 'rooms', [['Mix the rooms', 'Same price', 0], ['Three rooms', 'More space', 1750]]);
  if (on('locked')) add('stay', 'stay', 'lock', 'Homestay on the beach', 'Thiruvanmiyur, 2 rooms', [all, all], 'decide', [['Homestay near the beach', 'Besant Nagar, closer to the city', 0], ['City hotel', 'T. Nagar, breakfast included', 2500], ['Beach resort', 'Pool, 25 km out', 4500]]);
  if (on('totals')) add('flights', 1, 'plane', all === 5 ? 'Five flights, close together' : 'Six flights, five close together', all === 5 ? 'Everyone lands by 6:15 pm' : 'Five by 6:15 pm, Dev at 9:10 pm', [all, all], 'flights', [['Land by 1 pm instead', 'About ₹900 more on each own fare', 0]], '3:15 pm');
  if (on('locked')) {
    const car = !on('acts') ? ['Car with a driver', CARS.driver, 'budget'] : on('early') ? ['Rental car, 5 seats', CARS.small, 'smaller'] : ['Rental car, 7 seats', CARS.big, 'save'];
    add('car', 2, 'car', car[0], on('acts') ? 'One of you drives' : 'To Pondicherry and back', [all, all], car[2], [['Car with a driver', CARS.driver], ['Rental car, 7 seats', CARS.big], ['Rental car, 5 seats', CARS.small]]
      .filter(([name]) => name !== car[0] && (all === 5 || !/5 seats/.test(name))).map(([name, cost]) => [name, 'Shared by everyone', shared(all, cost) - shared(all, car[1])]), later ? '10:30 am' : '8:00 am');
  }
  if (on('easier')) add('dinner', 1, 'food', 'Friday dinner, Veranda kitchen', `0.2 km from the stay${all === 6 ? '. Dev joins about 10' : ''}`, [all, all], 'dinner', [['Lighthouse grill', '2 km by car', 0]], '9:15 pm');
  if (on('who')) for (const { id, name, when, icon, price, yes } of THINGS.filter(({ yes }) => yes)) {
    const swapped = id === 'cycling' && on('lanes'), missed = id === 'walk' && on('days') && all === 6; // Dev is still in the air
    add(id, when.startsWith('Fri') ? 1 : when.startsWith('Sat') ? 2 : 3, swapped ? 'heart' : icon, swapped ? 'Pottery class' : name, `${when}${price ? `, ${rupees(price)} only if you’re in` : ', free'}${missed ? '. Dev lands later' : ''}`, [all === 6 ? swapped ? 4 : missed ? 5 : yes : Math.min(all, yes === 6 ? 5 : 3), all], swapped ? 'easier' : 'acts',
      { walk: [['Dinner on the sand', 'Same evening', 0]], french: [['Boat ride at sunset', '8 km, ₹350 if you’re in', 0]], cycling: [...(swapped ? [['Cycling', '12 km, ₹300 if you’re in', 0]] : [['Pottery class', 'You sit, ₹300 if you’re in', 0]]), ['Food walk', '1.5 km, ₹250 if you’re in', 0], ['Free time', 'Nothing planned', 0]], pool: [['Beach instead', 'Free', 0], ['DakshinaChitra museum', '18 km, ₹200 if you’re in', 0]] }[id], { walk: '8:15 pm', french: later ? '2:30 pm' : '12:30 pm', cycling: '4:00 pm', pool: '12:30 pm' }[id]);
  }
  if (on('totals')) add('home', 3, 'plane', 'Flights home', on('early') ? 'Meera’s cab is at noon, everyone else’s at 3:30 pm' : 'Everyone shares a cab at 3:30 pm', [all, all], 'flights', [['Fly after 9 pm', 'About ₹700 more on each own fare', 0]], '3:30 pm');
  // In the order of the day.
  const min = ({ time }) => { const [, h, m, pm] = time?.match(/(\d+):(\d+) (p?)/) ?? [, 0, 0]; return (h % 12 + (pm ? 12 : 0)) * 60 + Number(m); };
  return list.sort((a, b) => a.day === b.day ? min(a) - min(b) : 0);
}
// Names of the parts that are new or different since the step before.
const mark = ({ title, who, time }) => `${title} ${who} ${time}`;
export function changed(i, before) {
  const old = new Map(planAt(before).map(card => [card.id, mark(card)]));
  return planAt(i).filter(card => old.get(card.id) !== mark(card));
}
const PARTS = [['place', 'the place'], ['dates', 'dates'], ['food', 'food'], ['rooms', 'rooms'], ['stay', 'the stay'], ['car', 'the car'], ['flights', 'flights'], ['cycling', 'things to do']];
export const DAYS = [['Friday', '5 Feb', 'Land and settle in', 6], ['Saturday', '6 Feb', 'Pondicherry', 10], ['Sunday', '7 Feb', 'Slow morning, fly home', 4]];

// What each part and each option looks like: photo, rating, [how, km, normal minutes, worst minutes, crowd], and a review. By title, so an option brings its own.
const plane = '<img src="assets/plane-window.jpg" alt="" style="object-position:50% 45%">';
const LOOKS = {
  '5 to 7 February': { pic: 4 }, '12 to 14 February': { pic: 6 }, '26 to 28 February': { pic: 2 }, 'Everyone veg': { pic: 16 }, 'Three rooms': { pic: 18 }, 'Mix the rooms': { pic: 15 },
  'Friday dinner, Veranda kitchen': { score: ['Very Good', 4.4], near: ['walk', .2, 3, 5, 2], said: ['Fish curry for us, appam and stew for her. Nobody compromised.', 'MakeMyTrip', 'Nov 2026', 5] },
  'Lighthouse grill': { pic: 2, score: ['Very Good', 4.3], near: ['car', 2, 8, 20, 3] },
  'Walk on the beach': { pic: 6, near: ['walk', .1, 1, 2, 2], said: ['Quiet after eight, and the sand is still warm.', 'Reddit', 'Oct 2026'] }, 'Dinner on the sand': { pic: 9 },
  'French Quarter': { pic: 10, score: ['Excellent', 4.6], near: ['walk', .4, 5, 10, 4], said: ['Go slowly. Every street has a different color.', 'MakeMyTrip', 'Nov 2026', 5] }, 'Boat ride at sunset': { pic: 24, score: ['Very Good', 4.3], near: ['car', 8, 20, 40, 4] },
  'Cycling in Pondicherry': { pic: 3, score: ['Very Good', 4.2], said: ['Flat roads, but hot till four.', 'Reddit', 'Sep 2026'] }, Cycling: { pic: 3, score: ['Very Good', 4.2] },
  'Pottery class': { pic: 23, score: ['Excellent', 4.6], near: ['walk', .6, 8, 12, 2], said: ['The pottery class is relaxed. You can sit the whole time.', 'MakeMyTrip', 'Nov 2026', 5] },
  'Food walk': { pic: 16, score: ['Very Good', 4.4], near: ['walk', .3, 4, 6, 3] }, 'Free time': { pic: 4 }, 'Beach instead': { pic: 19 }, 'DakshinaChitra museum': { pic: 13 },
  'Pool afternoon': { pic: 17, score: ['Excellent', 4.6], said: ['The pool alone is worth it.', 'MakeMyTrip', 'Nov 2026', 5] },
};
const BASE = { dates: 4, food: 22, rooms: 12, car: 21, dinner: 22, walk: 6, french: 10, cycling: 3, pool: 17 }; // the part's own photo, when an option has none
const STAY = { 'Homestay on the beach': 'beach', 'Homestay near the beach': 'home', 'City hotel': 'hotel', 'Beach resort': 'resort' };
function look(id, title) {
  const spot = PLACES.find(({ name }) => name === title) ?? stayBy(STAY[title]);
  if (spot) return { pic: spot.photos[0], score: spot.rating, near: spot.around?.[0].slice(1), nearTo: spot.around?.[0][0], said: spot.said[0], more: spot.said[1] };
  if (id === 'car') return { pic: 21, near: ['car', 145, 170, 230, 4], nearTo: 'Pondicherry', said: ['Easy road by the sea. Fill up before you leave the city.', 'Reddit', 'Oct 2026'] };
  return { pic: BASE[id], ...LOOKS[title] };
}
const image = pic => pic ? photo(pic) : plane;
const quote = ([text, source, date, score]) => `<blockquote class="${source === 'Reddit' ? 'reddit' : 'mmt'}">${score ? stars(score) : ''}<q>${text}</q><small><b>${source}</b> ${date}</small></blockquote>`;

// Everyone's own flight: when they land on Friday, or leave on Sunday.
const times = (home, i) => `<ul class="lands">${(i >= at('early') ? FINAL : i >= at('dropout') ? PEOPLE.slice(0, 5) : PEOPLE).map(({ name, lands, back }) => `<li><i>${name[0]}</i><span><b>${name}</b>${home ? `Leaves ${clock(back[1])}` : `Lands ${clock(name === 'Meera' ? NEXT.lands : lands)}`}</span></li>`).join('')}</ul>`;

// `tried` holds the options tapped in the open plan: card id to option number. `day` is 0 for all three days, or one of them.
export function planBody(i, before, tried, open, day = 0) {
  const list = planAt(i), news = changed(i, before).map(({ id }) => id), left = PARTS.filter(([id]) => !list.some(card => card.id === id)).map(([, name]) => name);
  const all = i >= at('dropout') ? 5 : 6, done = PARTS.length - left.length, locked = i >= at('locked'), days = i >= at('set');
  let n = 0;
  const tile = ({ id, icon, title, line, who, from, options, time }) => {
    const pick = options[tried[id]], name = pick ? pick[0] : title, { pic, score, near, nearTo, said, more } = look(id, name), wide = id === 'stay';
    const choice = ([label, note, extra], k) => `<button type="button" data-try="${id} ${k}" aria-pressed="${k < 0 ? !pick : tried[id] === k}"><span class="shot">${image(look(id, label).pic)}${k < 0 ? '<b class="badge">In the plan</b>' : ''}</span><b>${label}</b><small>${note}</small><em>${k < 0 ? '' : extra ? `${extra > 0 ? '+' : '−'}${rupees(Math.abs(extra))} each` : 'Same cost'}</em></button>`;
    return `<article class="leg${wide ? ' big-leg' : ''}${pick ? ' trying' : ''}" data-part="${id}" style="--n:${n++}">
      <div class="shot">${image(pic)}${time ? `<b class="badge">${ico('clock')}${time}</b>` : ''}${pick ? '<i class="flag try-out">Trying it</i>' : news.includes(id) ? '<i class="flag">Just changed</i>' : ''}</div>
      <div class="tale"><h4>${ico(icon)}${name}</h4><p>${pick ? pick[1] : line}</p>
        ${score ? rating(score) : ''}
        ${near ? `<p class="fact">${ico(near[0])}${nearTo ? `${nearTo}, ` : ''}${near[1]} km, ${spellTime(near[3])} when packed</p><p class="fact">${crowd(near[4])}</p>` : ''}
        ${['flights', 'home'].includes(id) && !pick ? times(id === 'home', i) : ''}
        ${said ? `<div class="voices">${quote(said)}${wide && more ? quote(more) : ''}</div>` : ''}
        ${pick ? '<p class="who-in">Your friends haven’t been asked about this</p>' : Array.isArray(who) ? `<p class="who-in">${answers(...who)}${who[0]} of ${who[1]} ${id === 'food' ? 'answered' : 'in'}</p>` : `<p class="who-in">${ico('users')}${who}</p>`}</div>
      <details name="plan"${open === id ? ' open' : ''}><summary>${ico('image')}${options.length} other option${options.length > 1 ? 's' : ''}${ico('chevron-down')}</summary>
        <div class="options">${choice([title, line], -1)}${options.map(choice).join('')}</div>
        <button type="button" class="back-to" data-scene="${at(from)}">See where this was decided, ${SCENES[at(from)].no}</button></details></article>`;
  };
  const tiles = which => list.filter(card => card.day === which).map(tile).join('');
  const block = (title, note, body, kind = '') => body ? `<section class="plan-day ${kind}"><header><h3>${title}</h3><p>${note}</p></header><div class="legs">${body}</div></section>` : '';
  const whole = block('For the whole trip', 'What you agreed on together', tiles(0), 'basics');
  const each = DAYS.map(([name, date, line], k) => !days || day && day !== k + 1 ? '' : block(`${name}<small>${date}</small>`, line, tiles(k + 1) || `<p class="no-plan">${ico('sparkles')}<span><b>${name} is still open</b>Tell myriad what you’d like to do.</span></p>`)).join('');
  const pics = locked ? [10, 6, 3] : [3, 2, 4];
  return `${day ? '' : `<div class="plan-cover">${pics.map(n => photo(n)).join('')}<div><p class="faces">${PEOPLE.slice(0, all).map(({ name }) => `<i title="${name}">${name[0]}</i>`).join('')}</p><h2>${list.length ? 'Chennai and Pondicherry' : 'Your beach weekend'}</h2><p>${days ? '5 to 7 February, ' : ''}${all} adults</p></div>
    ${i >= at('approved') && i < at('dropout') ? `<b class="stamp">${ico('tick')}Approved</b>` : `<p class="ring" style="--p:${done / PARTS.length}"><b>${done}/${PARTS.length}</b>decided</p>`}</div>`}
    ${days ? `<nav class="day-tabs" aria-label="Days">${[['All days', '5 to 7 Feb', '', locked ? 20 : 3], ...DAYS].map(([name, date, , pic], k) => `<button type="button" data-day="${k}" aria-pressed="${day === k}">${photo(pic)}<span><b>${name}</b>${date}</span></button>`).join('')}</nav>` : ''}
    ${locked ? (day ? '' : block('Where you sleep', 'Both nights', tiles('stay'))) + each + (day ? '' : whole) : (day ? '' : whole) + each}
    ${!day && left.length ? `<p class="open-list">${list.length ? 'Still open' : 'Nothing is decided yet. Still open'}: ${left.join(', ')}.</p>` : ''}
    ${list.length ? '<p class="open-list">Sample photos, reviews and estimated times, put together for this demo.</p>' : ''}`;
}
// The two windows the plan opens: a message for the group, and what there is to book.
export function shareBody(i, sent) {
  const all = i >= at('dropout') ? 5 : 6, each = eachAt(i);
  return `<div class="preview">${photo(i >= at('locked') ? 20 : 3)}<div><b>Chennai and Pondicherry</b><p>${i >= at('set') ? '5 to 7 February, ' : ''}${all} adults${each ? `, ${rupees(each)} each, excluding flights` : ''}</p><small>${ico('users')}Friends open it without signing in. Answers show as counts, never names.</small></div></div>
    ${sent ? `<p class="sent" role="status"><span class="faces">${PEOPLE.slice(1, all).map(({ name }, k) => `<i style="--n:${k}">${name[0]}</i>`).join('')}</span><b>Ready for ${all - 1} friends</b>In the real app you’d pick a chat now. Nothing is sent in this demo.</p>`
    : `<button type="button" class="book" data-sent>${ico('users')}Share with the group</button>`}`;
}
export function bookBody(i) {
  const all = i >= at('dropout') ? 5 : 6, car = planAt(i).find(({ id }) => id === 'car');
  const ready = i >= at('final'), paused = i >= at('dropout') && !ready;
  const row = (pic, title, line, price) => `<li><span class="shot">${image(pic)}</span><span><b>${title}</b>${line}</span><strong>${price}</strong></li>`;
  if (!car) return '<p>Nothing to book yet. Pick a stay first, and it shows up here.</p>';
  const carCost = /5 seats/.test(car.title) ? CARS.small : /7 seats/.test(car.title) ? CARS.big : CARS.driver;
  return `<ol class="basket">${row(20, 'Homestay on the beach', '2 nights, 2 rooms', '₹21,000')}${row(21, car.title, i >= at('acts') ? 'Friday to Sunday' : 'To Pondicherry and back', rupees(carCost))}${i >= at('totals') ? row(0, 'Flights', 'Each friend books their own', '') : ''}</ol>
    <p>${ready ? 'Everything is agreed. The homestay goes first.' : paused ? 'Booking is paused until the change is settled.' : i >= at('approved') ? 'Approved. In this story, Riya books at the very end.' : 'The plan isn’t approved yet. In this story, Riya books at the very end.'}</p>
    <button type="button" class="book" data-book>${ready ? 'Book the homestay' : `Skip ahead to booking, ${SCENES[at('book')].no}`}</button>`;
}
export const tryCost = (i, tried) => eachAt(i) + planAt(i).reduce((sum, { id, options }) => sum + (options[tried[id]]?.[2] ?? 0), 0);
