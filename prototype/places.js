// The story after the request. Scenes 1 and 2 are drawn here (beaches, poll, dates), 3 to 5 in group.js, 6 to 10 in trip.js.
// Prices, ratings and reviews are made up. Place facts are unchecked.
import { FRIENDS, NEWS, PICTURES, SCENES, WEEKEND, at, day, dayName, monthName, nights, pair, spell, tally, tap } from './poll.js?v=my1mriss';
import { THINK, foodCard, fresh, groupViews, told } from './group.js?v=my1mriss';
import { FOOD, NAMES, ROOMS, STOPS } from './stays.js?v=my1mriss';
import { PEOPLE, PONDY, tripViews } from './trip.js?v=my1mriss';
import { changed } from './plan.js?v=my1mriss';
import { PHOTOS, answers, around, band, bubble, button, ico, photo, rating, rows, rupees } from './ui.js?v=my1mriss';

// near: name, how to get there, km, minutes on a normal day, minutes in the worst crowds, crowd out of 5. Measured from the main beach.
export const PLACES = [
  { id: 'chennai', name: 'Chennai and Pondicherry', recommended: true,
    kind: 'City beaches and a French town', rating: ['Very Good', 4.3, '1,284'], line: 'Cafés, old villas, calm mornings',
    from: 7500, to: 12000, fits: true, fit: 'Fits your ₹8,000', tag: 'Fits your ₹8,000', photos: [2, 3, 4],
    good: ['Beach in the city, French Quarter a drive away', 'Easy to reach from most cities', 'Plenty of vegetarian food'],
    caution: 'Strong sea currents. Swim only where lifeguards are.',
    reviews: [['Easy for mixed groups', 'Cafés for some, beach for others'], ['Promenade gets packed', 'Worst on Saturday evenings'], ['Pondicherry is a 3 hour drive', 'Plan it as a full day']],
    costs: [3500, 1400, 600, 2000],
    near: [['Kapaleeshwarar Temple', 'car', 3, 12, 35, 4], ['Mahabalipuram', 'car', 55, 80, 130, 4], ['French Quarter', 'car', 150, 180, 240, 4]],
    said: [['Beach at sunrise, filter coffee after. Easy with a mixed group.', 'MakeMyTrip', 'Nov 2026', 5], ['Skip the promenade on Saturday evening. You can’t move.', 'Reddit', 'Oct 2026']] },
  { id: 'gokarna', name: 'Gokarna', 
    kind: 'Quiet coves and cliff walks', rating: ['Excellent', 4.5, '862'], line: 'Closest to your photo, long drive in',
    from: 8000, to: 13000, fit: 'Only just fits ₹8,000', tag: 'Only just fits ₹8,000', photos: [5, 6, 7],
    good: ['Closest match to your photo', 'Several beaches along one walk', 'Usually calmer than Goa'],
    caution: 'Long drive from the nearest airport, 3 hours or more.',
    reviews: [['Quiet, even on weekends', 'Best early in the morning'], ['Little to do late at night', 'Most cafés close early'], ['The cliff trail is dark', 'Carry a torch, go in pairs']],
    costs: [3000, 2400, 500, 2100],
    near: [['Om Beach', 'car', 6, 15, 30, 3], ['Half Moon Beach', 'walk', 2, 40, 45, 1], ['Mirjan Fort', 'car', 22, 35, 50, 2]],
    said: [['Quiet even on a weekend. Go early.', 'MakeMyTrip', 'Nov 2026', 5], ['The cliff trail has no lights. Carry a torch.', 'Reddit', 'Sep 2026']] },
  { id: 'goa', name: 'Goa', 
    kind: 'Palms, shacks and late nights', rating: ['Very Good', 4.4, '2,310'], line: 'Palolem, on the calmer south side',
    from: 10000, to: 16000, fit: 'Starts above your ₹8,000', tag: 'Starts ₹2,000 above', photos: [8, 9, 10],
    good: ['Palolem has calm, shallow water', 'Most stays and food to choose from', 'Most to do in the evenings'],
    caution: 'The lowest cost is ₹2,000 over your budget.',
    reviews: [['Something for everyone', 'Beach by day, music by night'], ['Prices jump on weekends', 'Shacks and scooters too'], ['Palolem is far from the airport', 'Over an hour by cab']],
    costs: [5500, 1500, 800, 2200],
    near: [['Agonda Beach', 'car', 9, 20, 35, 2], ['Cabo de Rama Fort', 'car', 25, 45, 65, 3], ['Fontainhas', 'car', 70, 100, 150, 4]],
    said: [['Calm water, good for people who can’t swim well.', 'MakeMyTrip', 'Oct 2026', 4], ['Weekend prices are double. Go midweek if you can.', 'Reddit', 'Nov 2026']] },
];
// What the first screen shows on the left: the closest sight and one review from each place.
const FIRST_LOOK = { title: 'Near each beach', list: PLACES.map(place => place.near[0]), quotes: PLACES.map((place, i) => place.said[i % 2]) };

// `tell` shows a short message, `moved` runs after every scene change, `restart` goes back to the start, `wait` shortens a pause in faster mode, `stop` keeps to the steps of the short route,
// `line` is what Riya says at a step, `plan` opens the plan so far.
export function mountPlaces({ tell, moved, restart, wait, stop, line, plan, hers, sharing, booking }) {
  const $ = id => document.getElementById(id);
  const FIRST = day(2027, 0, 1), SPAN = 6; // the calendar runs from January to June 2027
  let view, base, open, place, dates, landed, mine, winner, timer;
  // view: three, listing, poll, votes, pair or set, then the ones in group.js and trip.js. base: where a listing goes back to.
  const clear = () => { clearTimeout(timer); [view, base, open, place, dates, landed, mine, winner] = ['three', 'three', , , [], 0, , ,]; Object.assign(g, fresh()); };
  const by = id => PLACES.find(each => each.id === id);
  const range = place => `${rupees(place.from)} to ${rupees(place.to)}`;
  const costs = place => rows([...[['Stay, 2 nights', 'bed'], ['Car with driver', 'car'], ['Local rides', 'map-pin'], ['Food', 'food']].map(([name, icon], i) => [name, rupees(place.costs[i]), '', icon]), ['Flights', 'Excluded', 'later', 'plane']]);
  const g = fresh();
  const group = groupViews(g, { view: () => view, dates: () => spell(...dates) });
  const later = tripViews(g, { view: () => view, side: group.side });
  clear();
  const count = n => n === 1 ? '1 vote' : n ? `${n} votes` : 'No votes yet';

  const cards = votes => `<div class="trio">${PLACES.map(place => {
    const list = votes?.[place.id]; // how many, never who
    return `<article class="card">
      <span class="shot">${photo(place.photos[0])}${!votes && place.recommended ? '<b class="badge">Recommended</b>' : ''}${list ? `<b class="badge votes">${ico('users')}${list}</b>` : ''}</span>
      <small>${place.kind}</small>
      <h3><button type="button" class="pick" data-place="${place.id}">${place.name}</button></h3>
      ${rating(place.rating)}
      <p>${place.line}</p>
      <strong>${range(place)} each</strong><small>Excluding flights</small>
      <small class="fit${(votes ? list > 1 : place.fits) ? ' yes' : ''}">${votes ? count(list) : place.fit}</small></article>`;
  }).join('')}</div>`;

  const listing = place => `<button type="button" class="all" data-place=""><i class="ico" style="--i:url(assets/arrow-left.svg)"></i>${base === 'votes' ? 'Back to the votes' : 'All three beaches'}</button>
    <article class="listing">
      <div class="main-shot">${photo(place.photos[0], PHOTOS[place.photos[0]][0])}</div>
      <div class="thumbs">${place.photos.map((n, i) => `<button type="button" data-photo="${n}" aria-label="Photo ${i + 1}: ${PHOTOS[n][0]}" aria-pressed="${!i}">${photo(n)}</button>`).join('')}</div>
      <div class="about">
        <small>${place.kind}</small>
        <h2 tabindex="-1">${place.name}</h2>
        ${rating(place.rating, true)}
        <b class="tagged${place.fits ? ' yes' : ''}">${place.tag}</b>
        <ul>${place.good.map(text => `<li><i class="ico" style="--i:url(assets/tick.svg)"></i>${text}</li>`).join('')}
          <li class="caution"><i class="ico" style="--i:url(assets/info.svg)"></i>${place.caution}</li></ul>
      </div>
      <section class="box narrow-only"><h3>Lowest cost each</h3>${costs(place)}</section>
      <div class="said-by">${['Liked', 'Didn’t like', 'Watch out'].map((name, i) => `<p><small>${name}</small><b>${place.reviews[i][0]}</b><small>${place.reviews[i][1]}</small></p>`).join('')}</div>
      </article>${narrow({ title: `Near ${place.name}`, list: place.near, quotes: place.said })}`;
  // Phones have no left column, so the same list closes the page.
  const narrow = what => `<section class="box narrow-only">${around(what)}</section>`;

  const VIEWS = {
    three: () => band('Three beaches like yours', '<span class="wide-only">Rough cost for the weekend, excluding</span><span class="narrow-only">Excluding</span> flights') + cards() + narrow(FIRST_LOOK),
    listing: () => listing(open),
    poll: () => `<section class="poll">
      <small>What your friends will see</small><h2 tabindex="-1">Where should the six of us go?</h2><p>One weekend, about ₹8,000 each, excluding flights. No names, no sign-in.</p>
      <ul>${PLACES.map(place => `<li>${photo(place.photos[0])}<span><b>${place.name}</b>${range(place)} each</span><i class="dot"></i></li>`).join('')}</ul>
      <label>Your message<input type="text" maxlength="120" value="cant decide, which one do you all like?"></label></section>`,
    votes: () => {
      const { votes, lead, tie, most, total } = tally(mine, landed);
      return (mine ? band(tie ? 'It’s a tie' : `${by(lead).name} leads`, tie ? `${most} votes each` : `${most} of ${total} votes`) : band(`${landed} of 5 friends voted`, 'The poll stays open')) + cards(votes);
    },
    pair: () => `${band('Which feels more like your trip?', `${winner ? 2 : 1} of 2`)}<div class="pair-of">${pair(winner).map(id => `<button type="button" data-vote="${id}">${photo(PICTURES[id][0])}<b>${PICTURES[id][1]}</b></button>`).join('')}</div>${button('unsure', 'Not sure', 'line unsure')}`,
    set: () => {
      const { votes, total } = tally(mine, landed), stay = nights(...dates);
      return `${band('Place and dates set', 'Nothing is booked yet')}<article class="so-far">
        <div class="main-shot">${photo(place.photos[0], PHOTOS[place.photos[0]][0])}</div>
        <div class="about"><h2>${place.name}</h2>
          <p class="fact"><i class="ico" style="--i:url(assets/calendar.svg)"></i>${spell(...dates)}, ${stay} night${stay > 1 ? 's' : ''}</p>
          <p class="fact"><i class="ico" style="--i:url(assets/users.svg)"></i>6 adults</p>
          <strong>${range(place)} each, excluding flights${stay === 2 ? '' : ', for 2 nights'}</strong>
          ${mine ? `<p class="fact">${ico('users')}${votes[place.id]} of ${total} votes. Two friends can still vote.</p>` : ''}
          <div class="pair">${button('place', 'Change place', 'line')}${button('dates', 'Change dates', 'line')}</div></div></article>`;
    },
  };

  // The right panel: small line, title, line, then what goes below. Phones get the button in a strip instead.
  const side = (small, title, line, rest) => `<div><small>${small}</small><h3 class="big">${title}</h3><p>${line}</p>${rest}`;
  const voters = () => { const n = landed + (mine ? 1 : 0); return `<div><h3>Votes so far</h3><p class="count">${answers(n, 6)}</p><p>${n} of 6, counting yours. No names, no sign-in.</p></div>`; };
  const waiting = () => landed < FRIENDS.length;
  const SIDES = {
    three: () => `${side('Your trip', 'No place picked yet', 'Open one to see photos, reviews and cost', '</div>')}
      <div><h3>Still open</h3>${rows([['Place', 'Pick one', 'next'], ['Which weekend', 'Next', 'later'], ['The group', 'Later', 'later'], ['Stay', 'Later', 'later']])}</div>
      ${button('ask', 'Ask my friends')}`,
    listing: () => `${side('Your trip', open.name, 'One weekend, 6 adults', `<strong>${range(open)} each</strong></div>`)}${next()}<div><h3>What ${rupees(open.from)} covers</h3>${costs(open)}</div>`,
    poll: () => `${side('Your poll', 'Ask your five friends', 'You send it. myriad messages no one.', '</div>')}${button('share', 'Share poll')}${voters()}`,
    votes: () => `${side('Your poll', mine ? 'Four votes are in' : waiting() ? 'Waiting for votes' : 'Three votes are in', 'You see counts, never names', '</div>')}${votesButton()}${voters()}`,
    pair: () => side('Your poll', 'Your turn to vote', 'Two pictures at a time', '</div>') + voters(),
    set: () => `${side('Your trip', place.name, `${spell(...dates).replace(/\b(Mon|Tue|Wed|Thu|Fri|Sat|Sun) /g, '')}, 6 adults`, '</div>')}
      <div><h3>What’s left</h3>${rows([['Place', 'Set', 'later'], ['Dates', 'Set', 'later'], ['The group', 'Next'], ['Stay', 'Later', 'later']])}</div>${button('food', 'Next, the group')}`,
  };
  const votesButton = () => mine ? button('dates', 'Pick dates') : button('vote', 'Add my vote').replace('>', waiting() ? ' disabled>' : '>');
  // On a beach's own page: ask friends first, or carry on with the vote it was opened from.
  const next = () => base === 'votes' ? votesButton() : button('ask', 'Ask my friends');
  // The strip above the prompt bar on phones: bold line, small line, button.
  const BARS = {
    listing: () => [range(open), 'Each, excluding flights', next()],
    poll: () => ['Let them pick', 'You send it yourself', button('share', 'Share poll')],
    votes: () => mine ? ['Next, the dates', 'You can change them later', votesButton()] : waiting() ? ['Waiting', 'Votes show up here', votesButton()] : ['Your turn', 'Two taps, that’s it', votesButton()],
    set: () => ['Place and dates', 'Nothing is booked', button('food', 'Next, the group')],
  };
  const HINTS = {
    three: 'Open the one that feels right. Can’t pick? Ask your friends.',
    listing: 'Like it? Ask your friends, or go back and compare.',
    poll: 'Fair. Let them pick with you.',
    pair: 'Go with your gut. Two taps make your vote.',
    set: 'That’s the where and the when. Next, the six of you.',
  };

  for (const { VIEWS: views, SIDES: sides, BARS: bars, HINTS: hints } of [group, later]) {
    Object.assign(VIEWS, views);
    Object.assign(SIDES, sides);
    Object.assign(BARS, bars);
    Object.assign(HINTS, hints);
  }
  const grouped = () => view in group.VIEWS || view in later.VIEWS;
  // Views that end with the left column's list on phones.
  const LISTED = ['acts', 'stays', 'stay', 'beach', 'locked', 'days', 'easier', 'lanes'];

  function strip(cost) {
    const done = view === 'set' || grouped(), people = `${at(view) >= at('dropout') ? 5 : 6} adults`;
    const each = ['tight', 'six', 'budget'].includes(view) || (grouped() && g.stop) ? rupees(group.limit()) : 'About ₹8,000';
    $('trip-place').textContent = done ? place.name : 'Like your photo';
    $('trip-dates').textContent = done ? spell(...dates, true) : 'One weekend';
    $('trip-budget').textContent = each;
    $('trip-cost').textContent = cost;
    $('trip-people').textContent = people;
    $('trip').classList.toggle('done', done);
    $('trip-short').innerHTML = done ? `<b>${place.name}</b> <span>${spell(...dates, true)}, ${people}</span>` : '<b>A beach</b> <span>One weekend, 6 adults</span> <strong>₹8,000 each</strong>';
  }
  // The left column. It follows the open place, and from the budget on, the stay: another stay means other activities.
  function leftSide() {
    if (['easier', 'lanes', 'marathon', 'rain'].includes(view)) return PONDY;
    if (at(view) >= at('budget')) {
      const stay = view === 'budget' ? group.at(STOPS[g.stop].stay) : group.stay();
      return { title: `Around the ${stay.short}`, list: stay.around, quotes: stay.said.slice(0, view === 'stay' ? 1 : 2) };
    }
    const about = view === 'set' || grouped() ? place : view === 'listing' && open;
    return about ? { title: `Near ${about.name}`, list: about.near, quotes: about.said } : FIRST_LOOK;
  }
  // Everything around the middle.
  function sides() {
    $('near').innerHTML = `<h2 class="sr">Nearby, and what people say</h2>${around(leftSide())}`;
    const i = where(), news = changed(i, stop(i - 1, true)).map(({ title }) => title);
    $('place-side').innerHTML = `<button type="button" class="plan-open" data-do="plan">${ico('file')}<span><b>See the plan so far</b>${news.length > 2 ? `${news.length} parts just changed` : news.length ? `Just changed: ${news.join(', ')}` : 'What’s decided, and who’s in'}</span></button>${SIDES[view]()}`;
    const bar = BARS[view]?.();
    $('place-bar').hidden = !bar;
    if (bar) $('place-bar').innerHTML = `<p><b>${bar[0]}</b>${bar[1]}</p>${bar[2]}`;
    const about = view === 'set' ? place : view === 'listing' && open;
    strip(grouped() ? rupees(view in later.VIEWS ? later.each() : at(view) >= at('stays') ? group.stay().each : ['rooms', 'swap'].includes(view) ? place.from : group.limit()) : about ? `From ${rupees(about.from)}` : `${rupees(PLACES[0].from)} and up`);
    $('hint-text').textContent = HINTS[view] ?? (mine ? 'Pick the dates, or open a beach again.' : waiting() ? 'Votes show up here as they come in.' : 'Three votes are in. Your turn.');
    moved();
  }
  function draw() {
    // Her own words come first, so it is clear that myriad only knows what she told it.
    const i = where(), told = i > at('three') && !['listing', 'stay'].includes(view) && !(view === 'votes' && mine);
    $('place-body').innerHTML = (told ? bubble(line(stop(i - 1, true))) : '') + VIEWS[view]() + (group.tries() && `<div class="narrow-only">${group.tries()}</div>`) + (LISTED.includes(view) ? narrow(leftSide()) : '');
    $('places').classList.toggle('one', !['three', 'votes'].includes(view));
    if (view === 'budget') group.money($);
    sides();
  }
  // Draws again after something changed by itself or by a tap. Whatever had the focus keeps it.
  function redraw() {
    const el = document.activeElement, inside = $('places').contains(el), at = inside && Object.entries(el.dataset)[0];
    draw();
    if (inside) ((at && $('place-body').querySelector(`[data-${at[0]}="${at[1]}"]`)) || $('place-body').querySelector('h2')).focus({ preventScroll: true });
  }
  function show(next, id) {
    clearTimeout(timer);
    const last = view === 'listing' && open;
    if (view === 'votes' && next === 'listing') landed = FRIENDS.length; // the rest vote while she reads
    view = next;
    if (view === 'again') g.n = Math.max(g.n, 2); // two steps were done before the connection broke
    open = by(id);
    if (view === 'three' || view === 'votes') base = view;
    tell('');
    draw();
    $('places').scrollTo(0, 0);
    $('near').scrollTo(0, 0);
    // Going back lands on the card that was open.
    ((last && $('place-body').querySelector(`[data-place=${last.id}]`)) || $('place-body').querySelector('h2')).focus();
    if (view === 'votes' && waiting()) timer = setTimeout(land, wait(1500));
    run();
  }
  // Scenes that move by themselves: the thinking steps, and six anonymous answers.
  function run() {
    clearTimeout(timer);
    if (view in THINK) {
      const [steps, next] = THINK[view];
      timer = setTimeout(() => {
        if (g.n === steps.length) return show(next);
        g.n++;
        redraw();
        run();
      }, wait(g.n === steps.length ? 700 : 1400));
    } else if (view === 'group' && g.came < 6) timer = setTimeout(() => { g.came++; redraw(); run(); }, wait(700));
  }
  // One friend's vote arrives.
  function land() {
    landed++;
    redraw();
    if (waiting()) timer = setTimeout(land, wait(1500));
  }
  function vote(id) {
    if (!winner) { winner = id; return show('pair'); }
    to('dates');
    if (id !== 'chennai') story('a vote for Chennai and Pondicherry');
  }

  /* The calendar. "Fare calendar" in the Figma file, without fares. */
  let going, chosen, shown; // the place, the tapped days, and the first month on screen
  const month = n => day(2027, n, 1);
  const wide = matchMedia('(min-width: 1100px)');
  function drawDates(keep) {
    const [from, to] = chosen, months = wide.matches ? 2 : 1;
    shown = Math.min(shown, SPAN - months);
    $('months').innerHTML = [shown, shown + 1].slice(0, months).map(n => {
      const first = new Date(month(n)).getUTCDay(), length = nights(month(n), month(n + 1));
      return `<section><h3>${monthName(month(n))}</h3><p aria-hidden="true">${['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(name => `<span>${name}</span>`).join('')}</p><div>${Array.from({ length }, (_, i) => {
        const time = month(n) + i * 864e5, on = time === from || time === to;
        return `<button type="button" data-day="${time}" aria-label="${dayName(time)}" aria-pressed="${on}"${time > from && time < to ? ' class="between"' : ''}${i ? '' : ` style="grid-column:${first + 1}"`}>${i + 1}</button>`;
      }).join('')}</div></section>`;
    }).join('');
    $('month-back').disabled = shown === 0;
    $('month-next').disabled = shown === SPAN - months;
    const stay = to && nights(from, to);
    $('dates-chosen').innerHTML = to ? `<b>${spell(from, to)}</b>${stay} night${stay > 1 ? 's' : ''}, nothing is booked` : from ? '<b>Now the last day</b>Tap the day you come back' : '<b>Tap the first day</b>Then the day you come back';
    $('dates-save').disabled = !to;
    if (keep) $('months').querySelector(`[data-day="${keep}"]`)?.focus();
  }
  function calendar(to, days = dates) {
    going = to;
    chosen = [...days];
    shown = days[0] ? new Date(days[0]).getUTCMonth() : wide.matches ? 0 : 1;
    const { lead, tie, most, total } = tally(mine, landed);
    $('dates-why').textContent = view !== 'votes' ? `For ${to.name}.` : tie ? `It’s a tie. ${to.name} fits your ₹8,000.` : `${by(lead).name} it is, ${most} of ${total} votes.`;
    drawDates();
    $('dates').showModal();
    dockScenes($('dates'));
    moved();
  }
  // The page behind an open window can't be tapped, so the scene arrows move into it and back.
  function dockScenes(to) {
    const held = document.activeElement;
    to.append($('scenes'));
    if (to.id === 'scene-dock') $('dock').after($('why')); else to.append($('why')); // the explaining bubble moves along
    if ($('scenes').contains(held)) held.focus();
  }
  function shut() {
    $('dates').close();
    $('food').close();
    dockScenes($('scene-dock'));
  }
  for (const id of ['dates', 'food']) $(id).addEventListener('close', () => { if (!$('dates').open && !$('food').open) { dockScenes($('scene-dock')); moved(); } });

  /* The veg and non-veg card. */
  function food() {
    $('food-body').innerHTML = foodCard(g);
    if ($('food').open) return;
    $('food').showModal();
    dockScenes($('food'));
    moved();
  }
  $('food-body').addEventListener('click', e => {
    const what = e.target.closest('[data-food]')?.dataset.food;
    if (!what) return;
    const [id, by] = what.split(' ');
    g[id] += Number(by);
    food();
    const same = $('food-body').querySelector(`[data-food="${what}"]`);
    (same.disabled ? $('food-done') : same).focus();
  });
  for (const id of ['food-done', 'food-skip']) $(id).addEventListener('click', () => {
    const next = view === 'swap' ? 'swap' : 'rooms', [veg, non] = next === 'swap' ? FOOD.then : FOOD.first, same = g.veg === veg && g.non === non;
    to(next);
    if (!same) story(`${veg} veg, ${non} non-veg`);
  });
  $('food-close').addEventListener('click', shut);
  $('months').addEventListener('click', e => {
    const time = Number(e.target.closest('[data-day]')?.dataset.day);
    if (!time) return;
    chosen = tap(chosen, time);
    drawDates(time);
  });
  // Arrow keys move between days here. Without this they would turn the scene.
  $('months').addEventListener('keydown', e => {
    const by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key], from = Number(e.target.dataset.day);
    if (!by || !from) return;
    e.preventDefault();
    e.stopPropagation();
    const time = from + by * 864e5, n = new Date(time).getUTCMonth(), months = wide.matches ? 2 : 1;
    if (time < month(0) || time >= month(SPAN)) return;
    shown = Math.min(n, Math.max(shown, n - months + 1));
    drawDates(time);
  });
  $('month-back').addEventListener('click', () => { shown--; drawDates(); });
  $('month-next').addEventListener('click', () => { shown++; drawDates(); });
  $('dates-close').addEventListener('click', shut);
  $('dates-save').addEventListener('click', () => {
    const same = going === PLACES[0] && String(chosen) === String(WEEKEND);
    to('set');
    if (!same) story(`${PLACES[0].name}, ${spell(...WEEKEND, true)}`);
  });
  wide.addEventListener('change', () => { if ($('dates').open) drawDates(); });

  // The demo has one story. A different choice is fine to try, but the next scene follows the script, and says so.
  const story = what => tell(`This demo follows Riya’s story, so it goes on with ${what}.`);
  const to = id => go(at(id));
  const on = (id, same, what) => {
    if (id === after() && NEWS.includes(view)) hers(); else to(id);
    if (!same) story(what);
  };
  const after = () => SCENES[where() + 1].id;
  const ACTS = {
    ask: () => to('poll'),
    share: () => { if (grouped()) return on(after(), false, 'Riya deciding by herself. Sharing would send her friends a link, no sign-in'); landed = 0; mine = winner = undefined; show('votes'); tell('Nothing is really sent. In this demo, three friends vote by themselves.'); },
    vote: () => { winner = undefined; show('pair'); },
    unsure: () => vote(pair(winner)[0]),
    dates: () => calendar(view === 'listing' ? open : view === 'set' ? place : by(tally(mine).lead)),
    place: () => show(base),
    again: restart,
    food,
    swap: () => on('swap', NAMES.every(name => g.rooms[name] === ROOMS[name]), 'girls in one room and boys in the other'),
    tight: () => to('tight'),
    skip: () => show(THINK[view][1]),
    use: () => on('group', g.stop === 2, '₹8,000 each'),
    look: () => to('look'),
    find: () => on('flights', PEOPLE.every(({ name, city }) => (g.city[name] ?? city) === city), 'the cities in the script'),
    meet: () => tell('The time to meet stays at 7:30 pm in this demo.'),
    stays: () => { g.pick = 'home'; show('stays'); },
    beach: () => to('beach'),
    next: () => on(after(), !['stays', 'stay', 'beach'].includes(view) || g.pick === (view === 'beach' ? 'beach' : 'home'), view === 'beach' ? 'the homestay on the beach' : 'the homestay'),
    sand: () => to('beach'),
    keep: () => on('decide', false, 'the homestay on the beach'),
    alone: () => to('locked'),
    vote6: () => on(after(), false, 'Riya deciding by herself. A vote would show counts, never names'),
    ask6: () => on('who', ['walk', 'french', 'cycling', 'pool'].every(id => g.things.includes(id)) && g.things.length === 4, 'the walk, the French Quarter, cycling and the pool'),
    plan,
    sharing,
    booking,
    tellall: () => tell('Nothing is really sent in this demo.'),
    pool: () => { g.pool = !g.pool; redraw(); },
    safe: () => { g.asked = true; redraw(); },
  };
  $('place-body').addEventListener('input', e => {
    if (e.target.dataset.city) g.city[e.target.dataset.city] = e.target.value;
    if (e.target.id !== 'money') return;
    g.stop = Number(e.target.value);
    group.money($);
    sides();
  });
  $('place-body').addEventListener('click', e => {
    const { room, stay, open: look, who, diet, thing } = e.target.closest('button')?.dataset ?? {};
    if (room) {
      const [name, id] = room.split(' ');
      if (id === 'unsaid') { g.unsaid[name] = true; delete g.rooms[name]; } else g.rooms[name] = id;
      return redraw();
    }
    if (stay) { g.pick = stay; return redraw(); }
    if (thing) { g.things = g.things.includes(thing) ? g.things.filter(id => id !== thing) : [...g.things, thing]; return redraw(); }
    if (who) { g.who = who; return redraw(); }
    if (diet !== undefined) { g.diet = diet; return redraw(); }
    if (look) { [g.pick, g.asked] = [look, false]; return show('stay'); }
    const go = e.target.closest('[data-place]'), thumb = e.target.closest('[data-photo]'), picture = e.target.closest('[data-vote]');
    if (go) return go.dataset.place ? show('listing', go.dataset.place) : show(base);
    if (picture) return vote(picture.dataset.vote);
    if (!thumb) return;
    for (const el of thumb.parentElement.children) el.ariaPressed = el === thumb;
    $('place-body').querySelector('.main-shot').innerHTML = photo(thumb.dataset.photo, PHOTOS[thumb.dataset.photo][0]);
  });
  $('myriad').addEventListener('click', e => {
    const act = e.target.closest('.spot [data-do]')?.dataset.do;
    if (!act) return;
    menu(false);
    // "else:" is a choice the story doesn't take. It moves on with the script and says so.
    if (act.startsWith('else:')) on(after(), false, act.slice(5)); else ACTS[act]();
  });
  function menu(open) {
    $('myriad').classList.toggle('menu', open);
    $('plan-menu').ariaExpanded = open;
  }
  $('plan-menu').addEventListener('click', () => menu($('plan-menu').ariaExpanded !== 'true'));

  // The scene on screen, as its number in SCENES. Most views carry the name of their scene.
  const where = () => at($('dates').open ? 'dates' : $('food').open ? 'food' : view === 'listing' && base === 'three' ? 'listing' : ['listing', 'votes'].includes(view) ? mine ? 'pair2' : 'votes' : view === 'pair' && winner ? 'pair2' : view);
  // Jumps to a scene as the script has it, whatever happened before.
  function go(i, back) {
    i = stop(i, back);
    shut();
    menu(false);
    clear();
    if (i > at('votes') || back) landed = FRIENDS.length;
    if (i === at('pair2')) winner = 'chennai';
    if (i > at('pair2')) [base, mine] = ['votes', 'chennai'];
    if (i >= at('set')) [place, dates] = [PLACES[0], WEEKEND];
    if (i > at('set')) told(g, i);
    if (i === at('rooms') && back) g.rooms = { ...ROOMS };
    if (back) g.came = 6;
    if (i === at('stay')) g.asked = true;
    const { id } = SCENES[i];
    show({ pair2: 'pair', dates: 'votes', food: 'set' }[id] ?? id, id === 'listing' && 'chennai');
    if (i === at('dates')) calendar(PLACES[0], WEEKEND);
    if (i === at('food')) food();
  }

  return {
    at: where,
    go,
    // A new request: the strip goes back to what the photo and the words said.
    reset() { clear(); strip('Not yet'); },
    close() { clearTimeout(timer); shut(); menu(false); },
    escape() { if ($('plan-menu').ariaExpanded === 'true') { menu(false); $('plan-menu').focus(); } else if (view === 'listing') show(base); else if (view === 'poll' || view === 'pair') show(base); else if (view === 'stay') ACTS.stays(); },
  };
}
