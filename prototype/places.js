// Scenes 1 and 2 of the story: three beaches, a page for each, the friends' poll, Riya's vote and the dates.
// Prices, ratings and reviews are made up. Place facts are unchecked.
import { FRIENDS, PICTURES, SCRIPT, WEEKEND, day, dayName, monthName, nights, pair, spell, tally, tap } from './poll.js?v=my19loxm';

const rupees = n => `₹${n.toLocaleString('en-IN')}`;

// Photo number: what it shows, and which part stays in view when it is cropped.
export const PHOTOS = {
  2: ['Rocky shore with a long pier', 90], 3: ['Yellow café with a bicycle outside', 68], 4: ['Wooden walkway to a beach', 50],
  5: ['Curved beach and cliffs from above', 34], 6: ['People on a beach at sunset', 73], 7: ['Footpath over green hills', 50],
  8: ['Busy beach with palms, shacks and kayaks', 60], 9: ['Beach hut with wooden chairs', 50], 10: ['Street of colourful old houses', 54],
};
export const PLACES = [
  { id: 'chennai', name: 'Chennai and Pondicherry', recommended: true,
    kind: 'City beaches and a French town', rating: ['Very Good', 4.3, '1,284'], line: 'Cafés, old villas, calm mornings',
    from: 7500, to: 12000, fits: true, fit: 'Fits your ₹8,000', tag: 'Fits your ₹8,000', photos: [2, 3, 4],
    good: ['Beach in the city, French Quarter a drive away', 'Easy to reach from most cities', 'Plenty of vegetarian food'],
    caution: 'Strong sea currents. Swim only where lifeguards are.',
    reviews: [['Easy for mixed groups', 'Cafés for some, beach for others'], ['Promenade gets packed', 'Worst on Saturday evenings'], ['Pondicherry is a 3 hour drive', 'Plan it as a full day']],
    costs: [3500, 1400, 600, 2000],
    near: [['Chennai', 'Kapaleeshwarar Temple', 'Old Mylapore, best at dusk'], ['On the way', 'Mahabalipuram', 'Shore temple by the sea'], ['Pondicherry', 'French Quarter', 'Cafés and villas, on foot'], ['Pondicherry', 'Auroville', 'Book the Matrimandir ahead']] },
  { id: 'gokarna', name: 'Gokarna', 
    kind: 'Quiet coves and cliff walks', rating: ['Excellent', 4.5, '862'], line: 'Closest to your photo, long drive in',
    from: 8000, to: 13000, fit: 'Only just fits ₹8,000', tag: 'Only just fits ₹8,000', photos: [5, 6, 7],
    good: ['Closest match to your photo', 'Several beaches along one walk', 'Usually calmer than Goa'],
    caution: 'Long drive from the nearest airport, 3 hours or more.',
    reviews: [['Quiet, even on weekends', 'Best early in the morning'], ['Little to do late at night', 'Most cafés close early'], ['The cliff trail is dark', 'Carry a torch, go in pairs']],
    costs: [3000, 2400, 500, 2100],
    near: [['Gokarna', 'Om Beach', 'Two curved bays, side by side'], ['Gokarna', 'Half Moon Beach', 'By cliff trail or boat'], ['Old town', 'Mahabaleshwar Temple', 'Dress modestly'], ['A short drive', 'Mirjan Fort', 'Mossy walls, good at sunset']] },
  { id: 'goa', name: 'Goa', 
    kind: 'Palms, shacks and late nights', rating: ['Very Good', 4.4, '2,310'], line: 'Palolem, on the calmer south side',
    from: 10000, to: 16000, fit: 'Starts above your ₹8,000', tag: 'Starts ₹2,000 above', photos: [8, 9, 10],
    good: ['Palolem has calm, shallow water', 'Most stays and food to choose from', 'Most to do in the evenings'],
    caution: 'The lowest cost is ₹2,000 over your budget.',
    reviews: [['Something for everyone', 'Beach by day, music by night'], ['Prices jump on weekends', 'Shacks and scooters too'], ['Palolem is far from the airport', 'Over an hour by cab']],
    costs: [5500, 1500, 800, 2200],
    near: [['South Goa', 'Cabo de Rama Fort', 'Sea views near Palolem'], ['South Goa', 'Butterfly Beach', 'By boat from Palolem'], ['South Goa', 'Agonda Beach', 'Quieter, a short drive away'], ['Panjim', 'Fontainhas', 'Old Latin Quarter, a day out']] },
];
// What the first screen shows on the left: one or more from each place.
const NEARBY = [...PLACES[0].near.slice(0, 3), PLACES[1].near[1], ['Goa', ...PLACES[2].near[0].slice(1)]];

// `tell` shows a short message, `moved` runs after every scene change, `restart` goes back to the start, `wait` shortens a pause in faster mode.
export function mountPlaces({ tell, moved, restart, wait }) {
  const $ = id => document.getElementById(id);
  const FIRST = day(2027, 0, 1), SPAN = 6; // the calendar runs from January to June 2027
  let view, base, open, place, dates, landed, mine, winner, timer;
  // view: three, listing, poll, votes, pair or set. base: where a listing goes back to.
  const clear = () => { clearTimeout(timer); [view, base, open, place, dates, landed, mine, winner] = ['three', 'three', , , [], 0, , ,]; };
  clear();

  const by = id => PLACES.find(each => each.id === id);
  const photo = (n, alt = '') => `<img src="assets/place-${n}.jpg" alt="${alt}" style="object-position:50% ${PHOTOS[n][1]}%">`;
  const range = place => `${rupees(place.from)} to ${rupees(place.to)}`;
  const rating = ([word, score, count], full) => `<p class="rating">${word} <b>${score}</b>${full ? `<small>${count} reviews</small>` : ''}</p>`;
  const rows = list => `<dl class="rows">${list.map(([a, b, on]) => `<div><dt>${a}</dt><dd${on ? ` class="${on}"` : ''}>${b}</dd></div>`).join('')}</dl>`;
  const costs = place => rows([...['Stay, 2 nights', 'Car, fuel and tolls', 'Local rides', 'Food'].map((name, i) => [name, rupees(place.costs[i])]), ['Flights', 'Not included', 'later']]);
  const near = list => list.map(([where, name, note]) => `<p><small>${where}</small><b>${name}</b><small>${note}</small></p>`).join('');
  const band = (title, note) => `<h2 class="band" tabindex="-1">${title} <small>${note}</small></h2>`;
  const button = (act, label, kind = 'book') => `<button type="button" class="${kind}" data-do="${act}">${label}</button>`;
  const face = initials => `<i class="face${initials ? '' : ' empty'}" aria-hidden="true">${initials || '?'}</i>`;
  const count = n => n === 1 ? '1 vote' : n ? `${n} votes` : 'No votes yet';

  const cards = votes => `<div class="trio">${PLACES.map(place => {
    const list = votes?.[place.id];
    return `<article class="card">
      <span class="shot">${photo(place.photos[0])}${!votes && place.recommended ? '<b class="badge">Recommended</b>' : ''}${list ? `<span class="faces">${list.map(([initials]) => face(initials)).join('')}</span>` : ''}</span>
      <small>${place.kind}</small>
      <h3><button type="button" class="pick" data-place="${place.id}">${place.name}</button></h3>
      ${rating(place.rating)}
      <p>${place.line}</p>
      <strong>${range(place)} each</strong>
      <small class="fit${(list ? list.length > 1 : place.fits) ? ' yes' : ''}">${list ? count(list.length) + (list.length ? `: ${list.map(([, name]) => name).join(', ')}` : '') : place.fit}</small></article>`;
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
      <section class="box narrow-only"><h3>Nearby attractions</h3>${rows(place.near.map(([where, name]) => [name, where]))}</section>
    </article>`;

  const VIEWS = {
    three: () => band('Three beaches like yours', '<span class="wide-only">Rough cost for the weekend, flights</span><span class="narrow-only">Flights</span> not included') + cards(),
    listing: () => listing(open),
    poll: () => `<p class="bubble">${SCRIPT}</p><section class="poll">
      <small>What your friends will see</small><h2 tabindex="-1">Where should the six of us go?</h2><p>One weekend, about ₹8,000 each. No account needed.</p>
      <ul>${PLACES.map(place => `<li>${photo(place.photos[0])}<span><b>${place.name}</b>${range(place)} each</span><i class="dot"></i></li>`).join('')}</ul>
      <label>Your message<input type="text" maxlength="120" value="cant decide, which one do you all like?"></label></section>`,
    votes: () => {
      const { votes, lead, tie, most, total } = tally(mine, landed);
      return (mine ? band(tie ? 'It’s a tie' : `${by(lead).name} leads`, tie ? `${most} votes each` : `${most} of ${total} votes`) : band(`${landed} of 5 friends voted`, 'The poll stays open')) + cards(votes);
    },
    pair: () => `${band('Which feels more like your trip?', `${winner ? 2 : 1} of 2`)}<div class="pair-of">${pair(winner).map(id => `<button type="button" data-vote="${id}">${photo(PICTURES[id][0])}<b>${PICTURES[id][1]}</b></button>`).join('')}</div>${button('unsure', 'Not sure', 'line unsure')}`,
    set: () => {
      const { votes } = tally(mine, landed), list = votes[place.id], stay = nights(...dates);
      return `${band('Place and dates set', 'Nothing is booked yet')}<article class="so-far">
        <div class="main-shot">${photo(place.photos[0], PHOTOS[place.photos[0]][0])}</div>
        <div class="about"><h2>${place.name}</h2>
          <p class="fact"><i class="ico" style="--i:url(assets/calendar.svg)"></i>${spell(...dates)}, ${stay} night${stay > 1 ? 's' : ''}</p>
          <p class="fact"><i class="ico" style="--i:url(assets/users.svg)"></i>6 adults</p>
          <strong>${range(place)} each${stay === 2 ? '' : ', for 2 nights'}</strong>
          ${mine ? `<p class="fact">${list.map(([initials]) => face(initials)).join('')}${list.length} of 4 votes</p><p>Two friends can still vote.</p>` : ''}
          <div class="pair">${button('place', 'Change place', 'line')}${button('dates', 'Change dates', 'line')}</div></div></article>`;
    },
  };

  // The right panel: small line, title, line, then what goes below. Phones get the button in a strip instead.
  const side = (small, title, line, rest) => `<div><small>${small}</small><h3 class="big">${title}</h3><p>${line}</p>${rest}`;
  const voters = () => `<div><h3>Who voted</h3><ul class="voters">${[...FRIENDS.slice(0, landed).map(([initials, name, id]) => [initials, name, by(id).name]), ...(mine ? [['Ri', 'You', by(mine).name]] : []), ...Array(5 - landed).fill(['', 'A friend', 'Not voted yet'])]
    .map(([initials, name, what]) => `<li>${face(initials)}<span><b>${name}</b>${what}</span></li>`).join('')}</ul></div>`;
  const waiting = () => landed < FRIENDS.length;
  const SIDES = {
    three: () => `${side('Your trip', 'No place picked yet', 'Open one to see photos, reviews and cost', '</div>')}
      <div><h3>Still open</h3>${rows([['Place', 'Pick one', 'next'], ['Which weekend', 'Next', 'later'], ['Who’s coming, from where', 'Later', 'later'], ['Stay', 'Later', 'later']])}</div>
      ${button('ask', 'Ask my friends')}`,
    listing: () => `${side('Your trip', open.name, 'One weekend, 6 adults', `<strong>${range(open)} each</strong></div>`)}${next()}<div><h3>What ${rupees(open.from)} covers</h3>${costs(open)}</div>`,
    poll: () => `${side('Your poll', 'Ask your five friends', 'You send it. myriad messages no one.', '</div>')}${button('share', 'Share poll')}<div><h3>Who voted</h3><p class="faces-row">${face('').repeat(5)}</p><p>0 of 5. Names show up as friends vote.</p></div>`,
    votes: () => `${side('Your poll', mine ? 'Four votes are in' : waiting() ? 'Waiting for votes' : 'Three votes are in', 'Names show up as friends vote', '</div>')}${votesButton()}${voters()}`,
    pair: () => side('Your poll', 'Your turn to vote', 'Two pictures at a time', '</div>') + voters(),
    set: () => `${side('Your trip', place.name, `${spell(...dates).replace(/\b(Mon|Tue|Wed|Thu|Fri|Sat|Sun) /g, '')}, 6 adults`, '</div>')}
      <div><h3>What’s left</h3>${rows([['Place', 'Set', 'later'], ['Dates', 'Set', 'later'], ['Who’s coming, from where', 'Next'], ['Stay', 'Later', 'later']])}</div>${button('again', 'Start again')}`,
  };
  const votesButton = () => mine ? button('dates', 'Pick dates') : button('vote', 'Add my vote').replace('>', waiting() ? ' disabled>' : '>');
  // On a beach's own page: ask friends first, or carry on with the vote it was opened from.
  const next = () => base === 'votes' ? votesButton() : button('ask', 'Ask my friends');
  // The strip above the prompt bar on phones: bold line, small line, button.
  const BARS = {
    listing: () => [range(open), 'Each, flights not included', next()],
    poll: () => ['Let them pick', 'You send it yourself', button('share', 'Share poll')],
    votes: () => mine ? ['Next, the dates', 'You can change them later', votesButton()] : waiting() ? ['Waiting', 'Votes show up here', votesButton()] : ['Your turn', 'Two taps, that’s it', votesButton()],
    set: () => ['That’s the plan so far', 'Nothing is booked', button('again', 'Start again')],
  };
  const HINTS = {
    three: 'Open the one that feels right. Can’t pick? Ask your friends.',
    listing: 'Like it? Ask your friends, or go back and compare.',
    poll: 'Fair. Let them pick with you.',
    pair: 'Go with your gut. Two taps make your vote.',
    set: 'That’s the where and the when. Next, who’s coming from where.',
  };

  function strip(cost) {
    const done = view === 'set';
    $('trip-place').textContent = done ? place.name : 'Like your photo';
    $('trip-dates').textContent = done ? spell(...dates, true) : 'One weekend';
    $('trip-cost').textContent = cost;
    $('trip').classList.toggle('done', done);
    $('trip-short').innerHTML = done ? `<b>${place.name}</b> <span>${spell(...dates, true)}, 6 adults</span>` : '<b>A beach</b> <span>One weekend, 6 adults</span> <strong>₹8,000 each</strong>';
  }
  function draw() {
    const about = view === 'set' ? place : view === 'listing' && open;
    $('place-body').innerHTML = VIEWS[view]();
    $('places').classList.toggle('one', !['three', 'votes'].includes(view));
    $('near').innerHTML = `<h3>${about ? `Near ${about.name}` : 'Nearby attractions'}</h3>${near(about ? about.near : NEARBY)}`;
    $('place-side').innerHTML = SIDES[view]();
    const bar = BARS[view]?.();
    $('place-bar').hidden = !bar;
    if (bar) $('place-bar').innerHTML = `<p><b>${bar[0]}</b>${bar[1]}</p>${bar[2]}`;
    strip(about ? `From ${rupees(about.from)}` : `${rupees(PLACES[0].from)} and up`);
    $('hint-text').textContent = HINTS[view] ?? (mine ? 'Pick the dates, or open a beach again.' : waiting() ? 'Votes show up here as they come in.' : 'Three votes are in. Your turn.');
    moved();
  }
  function show(next, id) {
    clearTimeout(timer);
    const last = view === 'listing' && open;
    if (view === 'votes' && next === 'listing') landed = FRIENDS.length; // the rest vote while she reads
    view = next;
    open = by(id);
    if (view === 'three' || view === 'votes') base = view;
    tell('');
    draw();
    $('places').scrollTo(0, 0);
    // Going back lands on the card that was open.
    ((last && $('place-body').querySelector(`[data-place=${last.id}]`)) || $('place-body').querySelector('h2')).focus();
    if (view === 'votes' && waiting()) timer = setTimeout(land, wait(1500));
  }
  // One friend's vote arrives. Whatever had the focus keeps it.
  function land() {
    landed++;
    const at = document.activeElement?.dataset?.place, inside = $('places').contains(document.activeElement);
    draw();
    if (inside) $('place-body').querySelector(at ? `[data-place=${at}]` : 'h2').focus({ preventScroll: true });
    if (waiting()) timer = setTimeout(land, wait(1500));
  }
  function vote(id) {
    if (!winner) { winner = id; return show('pair'); }
    mine = id;
    winner = undefined;
    show('votes');
    calendar(by(tally(mine).lead));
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
    if ($('scenes').contains(held)) held.focus();
  }
  function shut() {
    $('dates').close();
    dockScenes($('scene-dock'));
  }
  $('dates').addEventListener('close', () => { if (!$('dates').open) { dockScenes($('scene-dock')); moved(); } });
  $('months').addEventListener('click', e => {
    const time = Number(e.target.closest('[data-day]')?.dataset.day);
    if (!time) return;
    chosen = tap(chosen, time);
    drawDates(time);
  });
  $('month-back').addEventListener('click', () => { shown--; drawDates(); });
  $('month-next').addEventListener('click', () => { shown++; drawDates(); });
  $('dates-close').addEventListener('click', shut);
  $('dates-save').addEventListener('click', () => {
    [place, dates] = [going, chosen];
    shut();
    show('set');
  });
  wide.addEventListener('change', () => { if ($('dates').open) drawDates(); });

  const ACTS = {
    ask: () => show('poll'),
    share: () => { landed = 0; mine = winner = undefined; show('votes'); tell('Nothing is really sent. In this demo, three friends vote by themselves.'); },
    vote: () => { winner = undefined; show('pair'); },
    unsure: () => vote(pair(winner)[0]),
    dates: () => calendar(view === 'listing' ? open : view === 'set' ? place : by(tally(mine).lead)),
    place: () => show(base),
    again: restart,
  };
  $('place-body').addEventListener('click', e => {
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
    ACTS[act]();
  });
  function menu(open) {
    $('myriad').classList.toggle('menu', open);
    $('plan-menu').ariaExpanded = open;
  }
  $('plan-menu').addEventListener('click', () => menu($('plan-menu').ariaExpanded !== 'true'));
  $('trip-more').addEventListener('click', () => { $('trip-more').ariaExpanded = $('trip').classList.toggle('open'); });

  return {
    // The scene on screen, as its number in SCENES.
    at: () => $('dates').open ? 8 : { three: 2, listing: base === 'three' ? 3 : mine ? 7 : 5, poll: 4, votes: mine ? 7 : 5, pair: winner ? 7 : 6, set: 9 }[view],
    // Jumps to a scene as the script has it, whatever happened before.
    go(i, back) {
      shut();
      menu(false);
      clear();
      if (i > 5 || back) landed = FRIENDS.length;
      if (i === 7) winner = 'chennai';
      if (i > 7) [base, mine] = ['votes', 'chennai'];
      if (i === 9) [place, dates] = [PLACES[0], WEEKEND];
      show({ 2: 'three', 3: 'listing', 4: 'poll', 5: 'votes', 6: 'pair', 7: 'pair', 8: 'votes', 9: 'set' }[i], i === 3 && 'chennai');
      if (i === 8) calendar(PLACES[0], WEEKEND);
    },
    // A new request: the strip goes back to what the photo and the words said.
    reset() { clear(); strip('Not yet'); },
    close() { clearTimeout(timer); shut(); menu(false); },
    escape() { if ($('plan-menu').ariaExpanded === 'true') { menu(false); $('plan-menu').focus(); } else if (view === 'listing') show(base); else if (view === 'poll' || view === 'pair') show(base); },
  };
}
