// Scenes 3 to 5: food, rooms, the budget, the stay and who decides on it. Drawn into the page by places.js. The rest is in trip.js.
import { BUDGET_STEPS, FOOD, NAMES, PARTS, ROOMS, STAYS, STAY_STEPS, STOPS, closeBy, spellTime, stayBy } from './stays.js?v=my1mx61t';
import { at } from './poll.js?v=my1mx61t';
import { PHOTOS, answers, band, bubble, button, ico, photo, rating, rows, rupees, said } from './ui.js?v=my1mx61t';

export const fresh = () => ({ veg: 0, non: 0, rooms: {}, unsaid: {}, stop: 0, came: 0, pick: 'home', asked: false, pool: false, things: [], n: 0, city: {}, who: 'Ananya', diet: '' });
// The group as the story has it at a scene. Whatever was tapped, the next scene starts from this.
export const told = (g, scene) => {
  if (scene > at('food')) [g.veg, g.non] = scene >= at('swap') ? FOOD.then : FOOD.first;
  if (scene >= at('swap')) g.rooms = { ...ROOMS };
  if (scene >= at('budget')) g.stop = 2;
  if (scene >= at('beach')) g.pick = 'beach';
  if (scene >= at('final')) g.who = 'Riya';
};
export const THINK = { tight: [BUDGET_STEPS, 'six'], look: [STAY_STEPS.slice(0, 2), 'lost'], again: [STAY_STEPS, 'stays'] };

const ALL = NAMES.length;
const both = n => `${n} ${n === 1 ? 'person' : 'people'}`;
const mark = kind => `<i class="${kind}" aria-hidden="true"></i>`;

export function groupViews(g, trip) {
  const limit = () => STOPS[g.stop].each;
  const stay = () => stayBy(g.pick);
  const count = room => NAMES.filter(name => g.rooms[name] === room);
  const placed = () => Object.keys(g.rooms).length === ALL;
  const fits = each => each <= limit() ? '<b class="fit yes">Fits your budget</b>' : `<b class="fit">${ico('info')}${rupees(each - limit())} over your ${rupees(limit())}</b>`;
  const friendsSee = 'What your friends see. No names, no sign-in.';

  const think = title => () => {
    const [steps] = THINK[trip.view()];
    return `${band(title, '')}<ol class="steps">${steps.slice(0, g.n + 1).map(([name, found, icon], i) =>
      `<li${i < g.n ? ' class="done"' : ''}>${ico(icon)}${name}<small>${found}</small></li>`).join('')}</ol>${button('skip', 'Stop and show me', 'line unsure')}`;
  };
  const food = () => `${g.veg} veg, ${g.non} non-veg${g.veg + g.non < ALL ? `, ${ALL - g.veg - g.non} open` : ''}`;
  const plate = ([veg, non]) => `${rows([[mark('veg') + 'Vegetarian', veg], [mark('nonveg') + 'Non-vegetarian', non]])}<p class="count">${answers(veg + non, ALL)}</p>`;
  const stayCard = (each, facts) => `<article class="card${each.id === g.pick ? ' on' : ''}">
        <span class="shot">${photo(each.photos[0])}${each.recommended && trip.view() === 'stays' ? '<b class="badge">Recommended</b>' : ''}</span>
        <small class="fact">${ico('map-pin')}${each.area}</small>
        <h3><button type="button" class="pick" data-stay="${each.id}" aria-pressed="${each.id === g.pick}">${each.name}</button></h3>
        ${rating(each.rating)}
        ${facts}
        <strong>${rupees(each.each)} each</strong><small>Whole trip, excluding flights</small>${fits(each.each)}`;
  // What else she could do next. In the right panel on desktop, under the page on phones.
  const TRIES = {
    stays: [['sand', 'Find a homestay with a beach', 'pool'], ['share', 'Share with the group', 'users'], ['vote6', 'Start a vote', 'check']],
    stay: [['sand', 'Find a homestay with a beach', 'pool'], ['share', 'Share with the group', 'users'], ['vote6', 'Start a vote', 'check']],
    beach: [['keep', 'Keep the first homestay', 'arrow-left'], ['share', 'Share with the group', 'users'], ['vote6', 'Start a vote', 'check']],
  };
  const tries = () => TRIES[trip.view()] ? `<div class="tries"><h3>${ico('sparkles')}You could also</h3>${TRIES[trip.view()].map(([act, label, icon]) => `<button type="button" class="try" data-do="${act}">${ico(icon)}${label}</button>`).join('')}</div>` : '';

  const VIEWS = {
    rooms: () => `${band('Who goes where?', 'I don’t guess from names')}
      <div class="who"><ul>${NAMES.map(name => `<li><b>${name}</b><span role="group" aria-label="${name}">${g.unsaid[name]
        ? [['girls', 'Girls’ room'], ['boys', 'Boys’ room']].map(([id, label]) => `<button type="button" data-room="${name} ${id}" aria-pressed="${g.rooms[name] === id}">${label}</button>`).join('')
        : [['girls', 'Girl'], ['boys', 'Boy'], ['unsaid', 'Rather not say']].map(([id, label]) => `<button type="button" data-room="${name} ${id}" aria-pressed="${g.rooms[name] === id}">${label}</button>`).join('')}</span></li>`).join('')}</ul>
      <div class="rooms">${[['girls', 'Girls’ room'], ['boys', 'Boys’ room']].map(([id, label]) => `<section class="box"><h3>${ico('bed')}${label}</h3>
        <p>${count(id).map(name => `<span class="tag-name">${name}</span>`).join('') || 'Empty so far'}</p></section>`).join('')}
        ${Math.max(count('girls').length, count('boys').length) > 3 ? `<p class="warn">${ico('info')}More than three in one room is tight. A third room adds about ₹1,750 each.</p>` : ''}</div></div>`,
    swap: () => `${band('Changed', 'Your rooms stay the same')}<div class="ways">
      <section class="box was"><h3>Before</h3>${plate(FOOD.first)}</section><section class="box now"><h3>${ico('tick')}Now</h3>${plate([g.veg, g.non])}</section></div>
      <p class="idea">${ico('food')}<span><b>That’s five of you, so one is still open</b>I’ll pick places that serve both. The sixth can tell you later.</span></p>`,
    tight: think('Let me see what ₹6,000 covers'),
    budget: () => `${band('How much each?', 'Per person, excluding flights')}<section class="money">
      <output id="money-each" for="money"></output>
      <input type="range" id="money" min="0" max="${STOPS.length - 1}" step="1" value="${g.stop}" aria-label="Budget per person, excluding flights">
      <div class="stops" aria-hidden="true">${STOPS.map(({ each }) => `<span>${rupees(each)}</span>`).join('')}</div>
      <div class="split" aria-hidden="true">${PARTS.map(() => '<i></i>').join('')}</div>
      <div id="money-split"></div></section>`,
    group: () => `${band(g.came < ALL ? `${g.came} of ${ALL} answered` : 'Five are fine with it. One isn’t', `${rupees(limit())} each, excluding flights`)}
      <p class="count">${answers(Math.min(g.came, 5), ALL, g.came > 5 ? 1 : 0)}</p>
      <section class="poll"><small>${friendsSee}</small><h2>${rupees(limit())} each, excluding flights. Okay for you?</h2>
        <p>Two nights, food and getting around. You book your own flight.</p>
        <p class="pair still"><span class="book">Works for me</span><span class="line">Too much for me</span></p></section>`,
    look: think('Checking stays with two rooms near the beach'),
    again: think('Picking up where it stopped'),
    stays: () => `${limit() < 12000 ? band(`No resort fits ${rupees(limit())}`, 'The closest is ₹12,000 each. Here’s a middle way.') : band('All three fit', 'Excluding flights')}
      <div class="trio stays">${STAYS.map(each => `${stayCard(each, `<p class="fact">${ico('clock')}${closeBy(each)} things within 20 min</p>`)}
        <button type="button" class="line" data-open="${each.id}">Photos and reviews</button></article>`).join('')}</div>
      <p class="idea">${ico('pool')}<span><b>Homestay, plus a pool afternoon for ₹900</b>Only for those who want it.</span><button type="button" class="line" data-do="pool" aria-pressed="${g.pool}">${g.pool ? 'Kept' : 'Keep it'}</button></p>`,
    stay: () => `<button type="button" class="all" data-do="stays">${ico('arrow-left')}All three stays</button>
      <article class="listing">
        <div class="main-shot">${photo(stay().photos[0], PHOTOS[stay().photos[0]][0])}</div>
        <div class="thumbs">${stay().photos.map((n, i) => `<button type="button" data-photo="${n}" aria-label="Photo ${i + 1}: ${PHOTOS[n][0]}" aria-pressed="${!i}">${photo(n)}</button>`).join('')}</div>
        <div class="about"><small class="fact">${ico('map-pin')}${stay().area}</small><h2 tabindex="-1">${stay().name}</h2>${rating(stay().rating, true)}
          <strong>${rupees(stay().each)} each, excluding flights</strong>${fits(stay().each)}
          <ul>${stay().good.map(text => `<li>${ico('tick')}${text}</li>`).join('')}<li class="caution">${ico('info')}${stay().caution}</li></ul></div>
        <section class="answer">${g.asked ? `${bubble('is it okay to walk back here at night?')}<h3>${ico('sparkles')}Mostly yes. Two of three recent guests said so.</h3>` : `<h3>What guests say</h3>${g.pick === 'home' ? button('safe', 'Is it okay to walk back here at night?', 'line') : ''}`}
          ${said(stay().said)}</section></article>`,
    beach: () => `${band('This one is right on the sand', 'For the same price, but further from the city')}
      <div class="trio stays two">${['beach', 'home'].map(stayBy).map(each => `${stayCard(each, each.around.filter(([name]) => /Beach|Temple/.test(name)).map(([name, how, , quick, worst]) => `<p class="fact">${ico(how)}${name}, ${spellTime(quick)}, ${spellTime(worst)} when packed</p>`).join(''))}</article>`).join('')}</div>`,
    decide: () => `${band('Who decides on the stay?', 'Your call. You can also ask the others.')}<div class="ways three">
      <section class="box now"><h3>${ico('user')}I’ll decide</h3><p>Locks it now. You can tell the others after.</p><p class="fact">${ico('clock')}Done right away</p>${button('alone', 'I’ll decide')}</section>
      <section class="box"><h3>${ico('users')}Share with the group</h3><p>They open a link, look around and leave a comment. No sign-in.</p><p class="fact">${ico('clock')}When they get to it</p>${button('share', 'Share', 'line')}</section>
      <section class="box"><h3>${ico('check')}Start a vote</h3><p>You see counts, never names.</p><p class="count">${answers(0, ALL)}</p>${button('vote6', 'Start a vote', 'line')}</section></div>`,
    locked: () => `${band('Locked, your pick', 'Nothing is paid yet')}<article class="so-far">
      <div class="main-shot">${photo(stay().photos[0], PHOTOS[stay().photos[0]][0])}<b class="badge">${ico('lock')}Locked</b></div>
      <div class="about"><h2>${stay().name}</h2>${rating(stay().rating)}
        <p class="fact">${ico('map-pin')}${stay().area}, Chennai</p><p class="fact">${ico('calendar')}${trip.dates()}</p>
        <p class="fact">${ico('bed')}Girls’ room for ${count('girls').length}, boys’ room for ${count('boys').length}</p>
        <p class="fact">${mark('veg')}${g.veg} veg ${mark('nonveg')}${g.non} non-veg${g.veg + g.non < ALL ? `, ${ALL - g.veg - g.non} open` : ''}</p>
        <strong>${rupees(stay().each)} each, excluding flights</strong>
        <div class="pair">${button('beach', 'Change stay', 'line')}</div></div></article>`,
    // Things that go wrong, as steps of the story.
    six: () => `${band('Okay, ₹6,000. Chennai only', 'Per person, excluding flights')}<div class="ways">
      <section class="box"><h3>${ico('tick')}What stays</h3>${rows([['Homestay, 2 nights', '₹3,500', '', 'bed'], ['Buses and autos', '₹600', '', 'map-pin'], ['Simple meals', '₹1,900', '', 'food']])}</section>
      <section class="box"><h3>${ico('close')}What goes</h3>${rows([['Pondicherry', '3 h away', 'later', 'car'], ['Any paid activity', '₹0 left', 'later', 'star']])}<p>Saturday becomes a beach day near the stay.</p></section></div>`,
    nope: () => `${band(`One of you says ${rupees(limit())} is too much`, 'excluding flights')}<p class="count">${answers(5, ALL, 1)}</p><p class="idea">${ico('lock')}<span><b>I don’t know who, and I won’t guess</b>Money is easier to be honest about without a name.</span></p>
      <div class="ways"><section class="box"><h3>${ico('tick')}Aim for ₹7,500</h3><p>Every activity becomes optional, and I never go above ₹8,000.</p>${button('look', 'Aim for ₹7,500')}</section>
      <section class="box"><h3>${ico('users')}Ask again</h3><p>Pick a lower number and send the same question.</p>${button('else:aiming for ₹7,500', 'Ask again', 'line')}</section></div>`,
    lost: () => `${band('I lost the connection', 'This is what I had at 4:10 pm')}<ol class="steps old">${STAY_STEPS.slice(0, 2).map(([name, found, icon]) => `<li class="done">${ico(icon)}${name}<small>${found}</small></li>`).join('')}</ol>
      <p class="idea">${ico('info')}<span><b>Nothing you typed is lost</b>The group, the rooms and the budget are saved.</span></p>`,
    unhappy: () => `${band('Thanks for telling me. You can still change it', 'Nothing is paid')}<div class="ways">
      ${[['now', 'beach', 'Sand at the door, further out'], ['', 'home', 'Closer to the city, a short walk to the beach']].map(([kind, id, line]) => { const each = stayBy(id), [, , km, quick] = each.around.find(([name]) => /Temple/.test(name)); return `<section class="box ${kind}"><h3>${ico('bed')}${each.name}</h3><p>${line}</p><p class="fact">${ico('car')}${km} km to the city temple, ${spellTime(quick)}</p><strong>${rupees(each.each)} each</strong></section>`; }).join('')}</div>`,
  };

  const left = () => {
    const done = v => [v, ''], now = at(trip.view());
    return `<div><h3>So far</h3>${rows([
      ['Food', ...done(now >= at('dropout') ? '1 veg, 4 non-veg' : food()), 'food'],
      ['Rooms', ...(placed() ? done('Girls and boys') : ['Next', 'later']), 'bed'],
      ['Budget', ...(['rooms', 'swap', 'tight', 'six', 'budget'].includes(trip.view()) ? ['Next', 'later'] : done(rupees(limit()))), 'star'],
      ['Stay', ...(now >= at('locked') ? done('Locked') : ['Open', 'later']), 'lock'],
      ['Flights', ...(now >= at('totals') ? done('Lined up') : [now >= at('cities') ? 'Now' : 'Later', 'later']), 'plane'],
      ...(now >= at('cities') ? [['Car', ...(now >= at('acts') ? done(now > at('smaller') ? 'Rental, 5 seats' : 'Rental') : ['With driver', 'later']), 'car']] : [])])}</div>`;
  };
  const side = (small, title, line, act) => () => `<div><small>${small}</small><h3 class="big">${title()}</h3><p>${line()}</p></div>${act()}${tries()}${left()}`;
  const use = () => button('use', `Use ${rupees(limit())}`);
  const wait6 = label => g.came < ALL ? label.replace('>', ' disabled>') : label;
  const none = () => '', cost = () => `${rupees(stay().each)} each, excluding flights`;
  const SIDES = {
    rooms: side('Your group', () => 'Two rooms', () => 'Used only to share out the beds', () => button('swap', 'Looks right')),
    swap: side('Your group', () => 'Food changed', food, () => button('tight', 'Looks right') + button('food', 'Change it again', 'line')),
    tight: side('Your budget', () => '₹6,000 each', () => 'Excluding flights', none),
    budget: side('Your budget', () => `${rupees(limit())} each`, () => 'Excluding flights', use),
    group: side('Your budget', () => `${rupees(limit())} each`, () => 'Excluding flights. You see counts, never names.', () => wait6(button('next', 'See why'))),
    six: side('Your budget', () => '₹6,000 each', () => 'Excluding flights', () => button('next', 'See what more buys')),
    nope: side('Your budget', () => `${rupees(limit())} at most`, () => 'Excluding flights. You see counts, never names.', none),
    look: side('Your stay', () => 'Looking', () => `Up to ${rupees(limit())} each, excluding flights`, none),
    lost: side('Your stay', () => 'Stopped at 4:10 pm', () => '14 stays kept so far', () => button('next', 'Try again')),
    again: side('Your stay', () => 'Looking', () => `Up to ${rupees(limit())} each, excluding flights`, none),
    stays: side('Your stay', () => stay().name, cost, () => button('next', `Choose the ${stay().short}`)),
    stay: side('Your stay', () => stay().name, cost, () => button('next', `Choose the ${stay().short}`)),
    beach: side('Your stay', () => stay().name, cost, () => button('next', 'Choose this one')),
    decide: side('Your stay', () => stay().name, cost, none),
    locked: side('Your trip', () => stay().name, cost, () => button('sharing', 'Share with the group')),
    unhappy: side('Your trip', () => stay().name, cost, () => button('next', 'Keep it') + button('else:keeping this stay', 'See the stays again', 'line')),
  };
  const BARS = {
    rooms: () => ['Two rooms', placed() ? 'Everyone has a bed' : 'Tap one for each name', button('swap', 'Looks right')],
    swap: () => ['Food changed', food(), button('tight', 'Looks right')],
    budget: () => [`${rupees(limit())} each`, 'Excluding flights', use()],
    group: () => [`${g.came} of ${ALL}`, 'Counts, never names', wait6(button('next', 'See why'))],
    six: () => ['₹6,000 each', 'Chennai only', button('next', 'See more')],
    lost: () => ['Connection lost', 'Nothing is lost', button('next', 'Try again')],
    stays: () => [`${rupees(stay().each)} each`, 'Excluding flights', button('next', 'Choose this')],
    stay: () => [`${rupees(stay().each)} each`, 'Excluding flights', button('next', 'Choose this')],
    beach: () => [`${rupees(stay().each)} each`, 'Excluding flights', button('next', 'Choose this')],
    locked: () => ['Stay locked', 'Nothing is paid', button('sharing', 'Share')],
    unhappy: () => ['Nothing is paid', 'You can still change it', button('next', 'Keep it')],
  };
  const HINTS = {
    rooms: 'Two rooms, got it. Who goes where?', swap: 'Only the food moves. Nothing else is asked again.', tight: 'Adding it up…', budget: 'Move the slider to see what the money buys.',
    group: 'Nobody can see who said no.', look: 'Counting travel time for a packed Saturday…', stays: 'Tap a stay. What you can do nearby changes with it.',
    stay: 'Open a review, or go back and compare.', beach: 'Closer to the sea, further from everything else.', decide: 'You can decide now and still tell them after.', locked: 'Tell the others, then tell me what they said.', six: 'A little more brings Pondicherry back.', nope: 'A no counts, even without a name.', lost: 'It carries on from where it stopped.', again: 'Counting travel time for a packed Saturday…', unhappy: 'Next, everyone’s flights.',
  };

  // The slider moves without redrawing itself, or the drag would stop.
  function money($) {
    const { each, split, title, line } = STOPS[g.stop];
    $('money').ariaValueText = `${rupees(each)}, ${title}`;
    $('money').style.setProperty('--p', g.stop / (STOPS.length - 1));
    $('money-each').innerHTML = `<b>${rupees(each)}</b> each, excluding flights`;
    [...document.querySelectorAll('.split i')].forEach((part, i) => { part.style.flexGrow = split[i]; });
    $('money-split').innerHTML = `<div class="buys"><b>${title}</b>${line}</div>${rows(PARTS.map(([name, icon], i) => [name, split[i] ? rupees(split[i]) : 'None', split[i] ? '' : 'later', icon]))}`;
  }
  return { at: stayBy, tries, side, VIEWS, SIDES, BARS, HINTS, money, limit, stay, placed };
}
// The veg and non-veg card. Two columns with a counter each.
export const foodCard = g => {
  const left = 6 - g.veg - g.non;
  return `${[['veg', 'Vegetarian'], ['non', 'Non-vegetarian']].map(([id, label]) => `<section><h3>${mark(id === 'veg' ? 'veg' : 'nonveg')}${label}</h3>
    <div><button type="button" data-food="${id} -1" aria-label="One less ${label}"${g[id] ? '' : ' disabled'}>−</button><output aria-label="${label}">${g[id]}</output><button type="button" data-food="${id} 1" aria-label="One more ${label}"${left ? '' : ' disabled'}>+</button></div></section>`).join('')}
    <p role="status">${answers(g.veg + g.non, 6)}${left ? `${both(left)} left to place` : 'That’s all six'}</p>`;
};
