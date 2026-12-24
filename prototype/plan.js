// The plan so far: what is decided at a step, who is in, and what else each part could be.
import { SCENES, at } from './poll.js?v=my1g6bv0';
import { CARS, COST, THINGS, shared } from './trip.js?v=my1g6bv0';
import { answers, ico, rupees } from './ui.js?v=my1g6bv0';

// Shared cost each, once there is a stay.
export const eachAt = i => i < at('locked') ? 0 : i < at('acts') ? COST.driver : i < at('dropout') ? COST.rental : i < at('early') ? COST.five : COST.small;
// One card: id, group, icon, title, line, who is in as [in, all] or words, the step that set it, and other options as [name, note, extra cost each].
export function planAt(i) {
  const on = id => i >= at(id), all = on('dropout') ? 5 : 6, list = [];
  const add = (id, group, icon, title, line, who, from, options) => list.push({ id, group, icon, title, line, who, from, options });
  if (on('dates')) add('place', 'Where and when', 'map-pin', 'Chennai and Pondicherry', 'City beaches and a French town', '3 of 4 votes', 'votes', [['Gokarna', 'Quiet coves, a long drive in', 500], ['Goa', 'Palolem, the calmer south side', 2500]]);
  if (on('set')) add('dates', 'Where and when', 'calendar', '5 to 7 February', 'Friday to Sunday, 2 nights', [all, all], 'dates', [['12 to 14 February', 'Valentine’s weekend, busier', 600], ['26 to 28 February', 'Same prices', 0]]);
  if (on('rooms')) add('food', 'The group', 'food', !on('swap') ? '2 veg, 4 non-veg' : all === 5 ? '1 veg, 4 non-veg' : '1 veg, 4 non-veg, 1 open', 'Every place to eat serves both', [all === 5 || !on('swap') ? all : 5, all], on('swap') ? 'swap' : 'food', [['Everyone veg', 'More places to pick from', 0]]);
  if (on('swap')) add('rooms', 'The group', 'bed', 'Girls’ room and boys’ room', `3 girls, ${all - 3} boys`, [all, all], 'rooms', [['Mix the rooms', 'Same price', 0], ['Three rooms', 'More space', 1750]]);
  if (on('locked')) add('stay', 'Stay and travel', 'lock', 'Homestay on the beach', 'Thiruvanmiyur, 2 rooms', [all, all], 'decide', [['Homestay near the beach', 'Besant Nagar, closer to the city', 0], ['City hotel', 'T. Nagar, breakfast included', 2500], ['Beach resort', 'Pool, 25 km out', 4500]]);
  if (on('totals')) add('flights', 'Stay and travel', 'plane', all === 5 ? 'Five flights, close together' : 'Six flights, five close together', all === 5 ? 'Everyone lands by 6:15 pm' : 'Five by 6:15 pm, Dev at 9:10 pm', [all, all], 'flights', [['Land by 1 pm instead', 'About ₹900 more on each own fare', 0]]);
  if (on('locked')) {
    const car = !on('acts') ? ['Car with a driver', CARS.driver, 'budget'] : on('early') ? ['Rental car, 5 seats', CARS.small, 'smaller'] : ['Rental car, 7 seats', CARS.big, 'save'];
    add('car', 'Stay and travel', 'car', car[0], on('acts') ? 'One of you drives' : 'To Pondicherry and back', [all, all], car[2], [['Car with a driver', CARS.driver], ['Rental car, 7 seats', CARS.big], ['Rental car, 5 seats', CARS.small]]
      .filter(([name]) => name !== car[0] && (all === 5 || !/5 seats/.test(name))).map(([name, cost]) => [name, 'Shared by everyone', shared(all, cost) - shared(all, car[1])]));
  }
  if (on('easier')) add('dinner', 'Things to do', 'food', 'Friday dinner, Veranda kitchen', '0.2 km from the stay', [all, all], 'dinner', [['Lighthouse grill', '2 km by car', 0]]);
  if (on('who')) for (const { id, name, when, icon, price, yes } of THINGS.filter(({ yes }) => yes)) {
    const swapped = id === 'cycling' && on('lanes');
    add(id, 'Things to do', swapped ? 'heart' : icon, swapped ? 'Pottery class' : name, `${when}${price ? `, ${rupees(price)} only if you’re in` : ', free'}`, [all === 6 ? swapped ? 4 : yes : Math.min(all, yes === 6 ? 5 : 3), all], swapped ? 'easier' : 'acts',
      { walk: [['Dinner on the sand', 'Same evening', 0]], french: [['Boat ride at sunset', '8 km, ₹350 if you’re in', 0]], cycling: [...(swapped ? [['Cycling', '12 km, ₹300 if you’re in', 0]] : [['Pottery class', 'You sit, ₹300 if you’re in', 0]]), ['Food walk', '1.5 km, ₹250 if you’re in', 0], ['Free time', 'Nothing planned', 0]], pool: [['Beach instead', 'Free', 0], ['DakshinaChitra museum', '18 km, ₹200 if you’re in', 0]] }[id]);
  }
  return list;
}
// Names of the parts that are new or different since the step before.
export function changed(i, before) {
  const old = new Map(planAt(before).map(card => [card.id, `${card.title} ${card.who}`]));
  return planAt(i).filter(card => old.get(card.id) !== `${card.title} ${card.who}`);
}
const PARTS = [['place', 'the place'], ['dates', 'dates'], ['food', 'food'], ['rooms', 'rooms'], ['stay', 'the stay'], ['car', 'the car'], ['flights', 'flights'], ['cycling', 'things to do']];

// `tried` holds the options tapped in the open plan: card id to option number.
export function planBody(i, before, tried, open) {
  const list = planAt(i), news = changed(i, before).map(({ id }) => id), left = PARTS.filter(([id]) => !list.some(card => card.id === id)).map(([, name]) => name);
  let group;
  return list.map(({ id, group: of, icon, title, line, who, from, options }) => {
    const pick = options[tried[id]], count = Array.isArray(who) && !pick;
    const choice = (name, note, extra, n) => `<button type="button" data-try="${id} ${n}" aria-pressed="${tried[id] === n || (n < 0 && !pick)}"><span><b>${name}</b>${note}</span><em>${extra ? `${extra > 0 ? '+' : '−'}${rupees(Math.abs(extra))} each` : 'Same cost'}</em></button>`;
    return `${of === group ? '' : `<h3>${group = of}</h3>`}<details class="part" name="plan" data-part="${id}"${open === id ? ' open' : ''}><summary>${ico(icon)}<span><b>${pick ? pick[0] : title}</b>${pick ? pick[1] : line}
      ${count ? `<small>${answers(...who)}${who[0]} of ${who[1]} ${id === 'food' ? 'answered' : 'in'}</small>` : `<small>${pick ? 'Your friends haven’t been asked about this' : who}</small>`}</span>${pick ? '<i class="flag try-out">Trying it</i>' : news.includes(id) ? '<i class="flag">Just changed</i>' : ''}${ico('chevron-down')}</summary>
      <div class="options">${choice(title, 'In the plan now', 0, -1).replace('Same cost', '')}${options.map((each, n) => choice(...each, n)).join('')}<button type="button" class="back-to" data-scene="${at(from)}">See where this was decided, ${SCENES[at(from)].no}</button></div></details>`;
  }).join('') + (left.length ? `<p class="left">${list.length ? 'Still open' : 'Nothing is decided yet. Still open'}: ${left.join(', ')}.</p>` : '');
}
export const tryCost = (i, tried) => eachAt(i) + planAt(i).reduce((sum, { id, options }) => sum + (options[tried[id]]?.[2] ?? 0), 0);
