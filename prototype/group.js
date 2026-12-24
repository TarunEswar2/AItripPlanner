// Scenes 3 to 5: food, rooms, the budget, the stay and an anonymous vote on it. Drawn into the page by places.js.
import { BUDGET_STEPS, NAMES, PARTS, ROOMS, STAYS, STAY_STEPS, STOPS, closeBy, stayBy, stayVotes } from './stays.js?v=my1cm2tk';
import { MONEY, ROOM_LINE, WISHES } from './poll.js?v=my1cm2tk';
import { PHOTOS, answers, band, bubble, button, ico, photo, rating, rows, rupees, said, stars } from './ui.js?v=my1cm2tk';

export const fresh = () => ({ veg: 0, non: 0, rooms: {}, unsaid: {}, stop: 0, came: 0, pick: 'home', asked: false, vote: '', pool: true, n: 0 });
// The group as the story has it, for anyone who skips a scene.
export const told = g => { if (g.veg + g.non < 6) [g.veg, g.non] = [2, 4]; g.rooms = { ...ROOMS, ...g.rooms }; };
export const THINK = { tight: [BUDGET_STEPS, 'budget'], look: [STAY_STEPS, 'stays'] };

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

  const think = (line, title) => () => {
    const [steps] = THINK[trip.view()];
    return `${bubble(line)}${band(title, '')}<ol class="steps">${steps.slice(0, g.n + 1).map(([name, found, icon], i) =>
      `<li${i < g.n ? ' class="done"' : ''}>${ico(icon)}${name}<small>${found}</small></li>`).join('')}</ol>${button('skip', 'Stop and show me', 'line unsure')}`;
  };
  const bars = votes => `<ul class="bars">${[...STAYS.map(each => [each.name, votes[each.id]]), ...(votes.none ? [['None of these', votes.none]] : [])]
    .map(([name, n]) => `<li><span>${name}</span><i style="--n:${n}"></i><b>${n}</b></li>`).join('')}</ul>`;

  const VIEWS = {
    rooms: () => `${bubble(ROOM_LINE)}${band('Who goes where?', 'I don’t guess from names')}
      <div class="who"><ul>${NAMES.map(name => `<li><b>${name}</b><span role="group" aria-label="${name}">${g.unsaid[name]
        ? [['girls', 'Girls’ room'], ['boys', 'Boys’ room']].map(([id, label]) => `<button type="button" data-room="${name} ${id}" aria-pressed="${g.rooms[name] === id}">${label}</button>`).join('')
        : [['girls', 'Girl'], ['boys', 'Boy'], ['unsaid', 'Rather not say']].map(([id, label]) => `<button type="button" data-room="${name} ${id}" aria-pressed="${g.rooms[name] === id}">${label}</button>`).join('')}</span></li>`).join('')}</ul>
      <div class="rooms">${[['girls', 'Girls’ room'], ['boys', 'Boys’ room']].map(([id, label]) => `<section class="box"><h3>${ico('bed')}${label}</h3>
        <p>${count(id).map(name => `<span class="tag-name">${name}</span>`).join('') || 'Empty so far'}</p></section>`).join('')}
        ${Math.max(count('girls').length, count('boys').length) > 3 ? `<p class="warn">${ico('info')}More than three in one room is tight. A third room adds about ₹1,750 each.</p>` : ''}</div></div>`,
    tight: think(MONEY, 'Let me see what ₹6,000 covers'),
    budget: () => `${band('How much each?', 'Per person, excluding flights')}<section class="money">
      <output id="money-each" for="money"></output>
      <input type="range" id="money" min="0" max="${STOPS.length - 1}" step="1" value="${g.stop}" aria-label="Budget per person, excluding flights">
      <div class="stops" aria-hidden="true">${STOPS.map(({ each }) => `<span>${rupees(each)}</span>`).join('')}</div>
      <div class="split" aria-hidden="true">${PARTS.map(() => '<i></i>').join('')}</div>
      <div id="money-split"></div></section>`,
    group: () => `${band(g.came < ALL ? `${g.came} of ${ALL} answered` : `Six answers. All fine with ${rupees(limit())}`, 'excluding flights')}
      <p class="count">${answers(g.came, ALL)}</p>
      <section class="poll"><small>${friendsSee}</small><h2>${rupees(limit())} each, excluding flights. Okay for you?</h2>
        <p>Two nights, food and getting around. You book your own flight.</p>
        <p class="pair still"><span class="book">Works for me</span><span class="line">Too much for me</span></p></section>`,
    look: think(WISHES, 'Checking stays with two rooms near the beach'),
    stays: () => `${limit() < 12000 ? band(`No resort fits ${rupees(limit())}`, 'The closest is ₹12,000 each. Here’s a middle way.') : band('All three fit', 'Excluding flights')}
      <div class="trio stays">${STAYS.map(each => `<article class="card${each.id === g.pick ? ' on' : ''}">
        <span class="shot">${photo(each.photos[0])}${each.recommended ? '<b class="badge">Recommended</b>' : ''}</span>
        <small class="fact">${ico('map-pin')}${each.area}</small>
        <h3><button type="button" class="pick" data-stay="${each.id}" aria-pressed="${each.id === g.pick}">${each.name}</button></h3>
        ${rating(each.rating)}
        <p class="fact">${ico('clock')}${closeBy(each)} things within 20 min</p>
        <strong>${rupees(each.each)} each</strong><small>Whole trip, excluding flights</small>${fits(each.each)}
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
    spoll: () => `${bubble('i cant pick')}<section class="poll"><small>${friendsSee}</small><h2 tabindex="-1">Where would you like to stay?</h2><p>Two nights, prices each, excluding flights.</p>
      <ul>${STAYS.map(each => `<li>${photo(each.photos[0])}<span><b>${each.name}</b>${each.area}, ${rupees(each.each)}</span><i class="dot"></i></li>`).join('')}<li><span><b>None of these</b></span><i class="dot"></i></li></ul>
      <label>Your message<input type="text" maxlength="120" value="which stay do you like? nobody sees who picked what"></label></section>`,
    friend: () => `<section class="phone"><small>${ico('users')}A friend’s phone, opened from the chat</small>${g.vote
      ? `<h2 tabindex="-1">Thanks, your answer is in</h2><p class="count">${answers(1, 1)}</p><p>Nobody sees who picked what. You can change it until the vote closes.</p>${button('results', 'Back to Riya')}`
      : `<h2 tabindex="-1">Where would you like to stay?</h2><p>Nobody sees who picked what.</p>
        <ul>${STAYS.map(each => `<li><button type="button" data-friend="${each.id}">${photo(each.photos[0])}<span><b>${each.name}</b>${stars(each.rating[1])}<span class="fact">${ico(each.around[0][1])}${each.around[0][0]}, ${each.around[0][3]} min</span>${rupees(each.each)}, excluding flights</span></button></li>`).join('')}
        <li><button type="button" data-friend="none"><span><b>None of these</b></span></button></li></ul>`}</section>`,
    svotes: () => {
      const votes = stayVotes(g.vote || 'home', g.came);
      return `${band(g.came < ALL ? `${g.came} of ${ALL} voted` : `Homestay it is, ${votes.home} to ${ALL - votes.home}`, 'Counts only, no names')}<p class="count">${answers(g.came, ALL)}</p>${bars(votes)}`;
    },
    locked: () => `${band('Stay locked', 'Nothing is paid yet')}<article class="so-far">
      <div class="main-shot">${photo(stay().photos[0], PHOTOS[stay().photos[0]][0])}<b class="badge">${ico('lock')}Locked</b></div>
      <div class="about"><h2>${stay().name}</h2>${rating(stay().rating)}
        <p class="fact">${ico('map-pin')}${stay().area}, Chennai</p><p class="fact">${ico('calendar')}${trip.dates()}</p>
        <p class="fact">${ico('bed')}Girls’ room for ${count('girls').length}, boys’ room for ${count('boys').length}</p>
        <p class="fact">${mark('veg')}${g.veg} vegetarian ${mark('nonveg')}${g.non} non-vegetarian</p>
        <strong>${rupees(stay().each)} each, excluding flights</strong>
        <div class="pair">${button('stays', 'Change stay', 'line')}</div></div></article>`,
  };

  // The edge cases behind "What if", each on the scene it belongs to.
  const EDGES = {
    budget: () => `${band('Okay, ₹6,000. Chennai only', 'Per person, excluding flights')}<div class="ways">
      <section class="box"><h3>${ico('tick')}What stays</h3>${rows([['Homestay, 2 nights', '₹3,500', '', 'bed'], ['Buses and autos', '₹600', '', 'map-pin'], ['Simple meals', '₹1,900', '', 'food']])}</section>
      <section class="box"><h3>${ico('close')}What goes</h3>${rows([['Pondicherry', '3 h away', 'later', 'car'], ['Any paid activity', '₹0 left', 'later', 'star']])}<p>Saturday becomes a beach day near the stay.</p></section></div>${button('edge', 'Move the slider again', 'line unsure')}`,
    group: () => `${band(`One of you says ${rupees(limit())} is too much`, 'excluding flights')}<p class="count">${answers(5, ALL, 1)}</p><p class="idea">${ico('lock')}<span><b>I don’t know who, and I won’t guess</b>Money is easier to be honest about without a name.</span></p>
      <div class="ways"><section class="box"><h3>${ico('tick')}₹7,500 each</h3><p>Every activity becomes optional. The stay, car and food stay the same.</p>${button('lower', 'Use ₹7,500')}</section>
      <section class="box"><h3>${ico('users')}Ask again</h3><p>Pick a lower number and send the same question.</p>${button('budget', 'Move the slider', 'line')}</section></div>`,
    look: () => `${band('I lost the connection', 'This is what I had at 4:10 pm')}<ol class="steps old">${STAY_STEPS.slice(0, 2).map(([name, found, icon]) => `<li class="done">${ico(icon)}${name}<small>${found}</small></li>`).join('')}</ol>
      <p class="idea">${ico('info')}<span><b>Nothing you typed is lost</b>The group, the rooms and the budget are saved.</span></p>${button('retry', 'Try again', 'book unsure')}`,
    stays: () => `${band('Nothing fits ₹8,000 on these dates', 'The closest is ₹700 over, excluding flights')}<div class="ways three">
      <section class="box"><h3>${ico('bed')}One night less</h3><strong>₹6,950 each</strong><p>Friday night only. Pondicherry gets tight.</p></section>
      <section class="box"><h3>${ico('calendar')}Another weekend</h3><strong>₹7,900 each</strong><p>29 to 31 January, same homestay.</p></section>
      <section class="box"><h3>${ico('users')}A higher limit</h3><strong>₹8,700 each</strong><p>Same dates. I’d ask the group first.</p></section></div>
      <p class="idea">${ico('sparkles')}<span><b>I never stretch your budget by myself</b>You pick, or the group does.</span></p>${button('edge', 'Back to the three stays', 'line unsure')}`,
    svotes: () => `${band('Two of you don’t like any of these', 'Counts only, no names')}${bars({ home: 3, hotel: 0, resort: 1, none: 2 })}
      <p class="idea">${ico('users')}<span><b>I asked them why, without a name</b>Both tapped “Too far from the city”.</span></p>
      <div class="pair">${button('retry', 'Look again')}${button('lock', 'Go with the homestay', 'line')}</div>`,
  };

  const left = () => {
    const done = v => [v, ''];
    return `<div><h3>So far</h3>${rows([
      ['Food', ...(g.veg + g.non === ALL ? done(`${g.veg} veg, ${g.non} non-veg`) : ['Next', 'later']), 'food'],
      ['Rooms', ...(placed() ? done('Girls and boys') : ['Next', 'later']), 'bed'],
      ['Budget', ...(['rooms', 'tight', 'budget'].includes(trip.view()) ? ['Next', 'later'] : done(rupees(limit()))), 'star'],
      ['Stay', ...(trip.view() === 'locked' ? done('Locked') : ['Open', 'later']), 'lock'],
      ['Flights', 'Later', 'later', 'plane']])}</div>`;
  };
  const side = (small, title, line, act) => () => `<div><small>${small}</small><h3 class="big">${title()}</h3><p>${line()}</p></div>${act()}${left()}`;
  const use = () => button('use', `Use ${rupees(limit())}`), ready = label => !placed() ? label.replace('>', ' disabled>') : label;
  const wait6 = label => g.came < ALL ? label.replace('>', ' disabled>') : label;
  const none = () => '', cost = () => `${rupees(stay().each)} each, excluding flights`;
  const SIDES = {
    rooms: side('Your group', () => 'Two rooms', () => 'Used only to share out the beds', () => ready(button('tight', 'Looks right'))),
    tight: side('Your budget', () => '₹6,000 each', () => 'Excluding flights', none),
    budget: side('Your budget', () => `${rupees(limit())} each`, () => 'Excluding flights', use),
    group: side('Your budget', () => `${rupees(limit())} each`, () => 'Excluding flights. You see counts, never names.', () => wait6(button('look', 'Find stays'))),
    look: side('Your stay', () => 'Looking', () => `Up to ${rupees(limit())} each, excluding flights`, none),
    stays: side('Your stay', () => stay().name, cost, () => button('spoll', 'Let them vote')),
    stay: side('Your stay', () => stay().name, cost, () => button('spoll', 'Let them vote')),
    spoll: side('Your poll', () => 'Ask your five friends', () => 'You send it. myriad messages no one.', () => button('send', 'Share poll')),
    friend: side('Your poll', () => 'Votes are coming in', () => 'You see counts, never names', none),
    svotes: side('Your poll', () => g.came < ALL ? 'Waiting for votes' : 'All six are in', () => 'You see counts, never names', () => wait6(button('lock', 'Lock the homestay'))),
    locked: side('Your trip', () => stay().name, cost, () => button('again', 'Start again')),
  };
  const BARS = {
    rooms: () => ['Two rooms', placed() ? 'Everyone has a bed' : 'Tap one for each name', ready(button('tight', 'Looks right'))],
    budget: () => [`${rupees(limit())} each`, 'Excluding flights', use()],
    group: () => [`${g.came} of ${ALL}`, 'Counts, never names', wait6(button('look', 'Find stays'))],
    stays: () => [`${rupees(stay().each)} each`, 'Excluding flights', button('spoll', 'Let them vote')],
    stay: () => [`${rupees(stay().each)} each`, 'Excluding flights', button('spoll', 'Let them vote')],
    spoll: () => ['Let them pick', 'You send it yourself', button('send', 'Share poll')],
    svotes: () => [`${g.came} of ${ALL} voted`, 'Counts, never names', wait6(button('lock', 'Lock homestay'))],
    locked: () => ['Stay locked', 'Nothing is paid', button('again', 'Start again')],
  };
  const HINTS = {
    rooms: 'Two rooms, got it. Who goes where?', tight: 'Adding it up…', budget: 'Move the slider to see what the money buys.',
    group: 'Nobody can see who said no.', look: 'Counting travel time for a packed Saturday…', stays: 'Tap a stay. What you can do nearby changes with it.',
    stay: 'Open a review, or go back and compare.', spoll: 'You don’t have to pick. Let them vote.', friend: 'This is what your friends get. No sign-in.',
    svotes: 'Lock it, and I’ll plan around it.', locked: 'Next, everyone’s flights.',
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
  return { at: stayBy, VIEWS, EDGES, SIDES, BARS, HINTS, money, limit, stay, placed };
}
// The veg and non-veg card. Two columns with a counter each.
export const foodCard = g => {
  const left = 6 - g.veg - g.non;
  return `${[['veg', 'Vegetarian'], ['non', 'Non-vegetarian']].map(([id, label]) => `<section><h3>${mark(id === 'veg' ? 'veg' : 'nonveg')}${label}</h3>
    <div><button type="button" data-food="${id} -1" aria-label="One less ${label}"${g[id] ? '' : ' disabled'}>−</button><output aria-label="${label}">${g[id]}</output><button type="button" data-food="${id} 1" aria-label="One more ${label}"${left ? '' : ' disabled'}>+</button></div></section>`).join('')}
    <p role="status">${answers(g.veg + g.non, 6)}${left ? `${both(left)} left to place` : 'That’s all six'}</p>`;
};
