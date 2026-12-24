// Scene 1 of the story: three beaches like the photo, and a page for each one.
// Prices, ratings and reviews are made up. Place facts are unchecked.
import { rupees } from './plan.js';

// Photo number: what it shows, and which part stays in view when it is cropped.
export const PHOTOS = {
  2: ['Rocky shore with a long pier', 90], 3: ['Yellow café with a bicycle outside', 68], 4: ['Wooden walkway to a beach', 50],
  5: ['Curved beach and cliffs from above', 34], 6: ['People on a beach at sunset', 73], 7: ['Footpath over green hills', 50],
  8: ['Busy beach with palms, shacks and kayaks', 60], 9: ['Beach hut with wooden chairs', 50], 10: ['Street of colourful old houses', 54],
};
export const PLACES = [
  { id: 'chennai', name: 'Chennai and Pondicherry', ask: 'Chennai', match: /chennai|pondi|puducherry/i, recommended: true,
    kind: 'City beaches and a French town', rating: ['Very Good', 4.3, '1,284'], line: 'Cafés, old villas, calm mornings',
    from: 7500, to: 12000, fits: true, fit: 'Fits your ₹8,000', tag: 'Fits your ₹8,000', photos: [2, 3, 4],
    good: ['Beach in the city, French Quarter a drive away', 'Easy to reach from most cities', 'Plenty of vegetarian food'],
    caution: 'Strong sea currents. Swim only where lifeguards are.',
    reviews: [['Easy for mixed groups', 'Cafés for some, beach for others'], ['Promenade gets packed', 'Worst on Saturday evenings'], ['Pondicherry is a 3 hour drive', 'Plan it as a full day']],
    costs: [3500, 1400, 600, 2000],
    near: [['Chennai', 'Kapaleeshwarar Temple', 'Old Mylapore, best at dusk'], ['On the way', 'Mahabalipuram', 'Shore temple by the sea'], ['Pondicherry', 'French Quarter', 'Cafés and villas, on foot'], ['Pondicherry', 'Auroville', 'Book the Matrimandir ahead']] },
  { id: 'gokarna', name: 'Gokarna', ask: 'Gokarna', match: /gokarna/i,
    kind: 'Quiet coves and cliff walks', rating: ['Excellent', 4.5, '862'], line: 'Closest to your photo, long drive in',
    from: 8000, to: 13000, fit: 'Only just fits ₹8,000', tag: 'Only just fits ₹8,000', photos: [5, 6, 7],
    good: ['Closest match to your photo', 'Several beaches along one walk', 'Usually calmer than Goa'],
    caution: 'Long drive from the nearest airport, 3 hours or more.',
    reviews: [['Quiet, even on weekends', 'Best early in the morning'], ['Little to do late at night', 'Most cafés close early'], ['The cliff trail is dark', 'Carry a torch, go in pairs']],
    costs: [3000, 2400, 500, 2100],
    near: [['Gokarna', 'Om Beach', 'Two curved bays, side by side'], ['Gokarna', 'Half Moon Beach', 'By cliff trail or boat'], ['Old town', 'Mahabaleshwar Temple', 'Dress modestly'], ['A short drive', 'Mirjan Fort', 'Mossy walls, good at sunset']] },
  { id: 'goa', name: 'Goa', ask: 'Goa', match: /goa|palolem/i,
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

export const placeIn = text => PLACES.find(place => place.match.test(text));

// `tell` shows a short message, `hint` sets the prompt bar's words, `plan` opens the plan.
export function mountPlaces({ tell, hint, plan }) {
  const $ = id => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let open; // the place on screen, or nothing while all three are
  const photo = (n, alt = '') => `<img src="assets/place-${n}.jpg" alt="${alt}" style="object-position:50% ${PHOTOS[n][1]}%">`;
  const range = place => `${rupees(place.from)} to ${rupees(place.to)}`;
  const rating = ([word, score, count], full) => `<p class="rating">${word} <b>${score}</b>${full ? `<small>${count} reviews</small>` : ''}</p>`;
  const rows = list => `<dl class="rows">${list.map(([a, b, on]) => `<div><dt>${a}</dt><dd${on ? ` class="${on}"` : ''}>${b}</dd></div>`).join('')}</dl>`;
  const costs = place => rows([...['Stay, 2 nights', 'Car, fuel and tolls', 'Local rides', 'Food'].map((name, i) => [name, rupees(place.costs[i])]), ['Flights', 'Not included', 'later']]);
  const near = list => list.map(([where, name, note]) => `<p><small>${where}</small><b>${name}</b><small>${note}</small></p>`).join('');

  const three = () => `<h2 class="band" tabindex="-1">Three beaches like yours <small><span class="wide-only">Rough cost for the weekend, flights</span><span class="narrow-only">Flights</span> not included</small></h2>
    <div class="trio">${PLACES.map(place => `<article class="card">
      <span class="shot">${photo(place.photos[0])}${place.recommended ? '<b class="badge">Recommended</b>' : ''}</span>
      <small>${place.kind}</small>
      <h3><button type="button" class="pick" data-place="${place.id}">${place.name}</button></h3>
      ${rating(place.rating)}
      <p>${place.line}</p>
      <strong>${range(place)} each</strong>
      <small class="fit${place.fits ? ' yes' : ''}">${place.fit}</small></article>`).join('')}</div>`;

  const listing = place => `<button type="button" class="all" data-place=""><i class="ico" style="--i:url(assets/arrow-left.svg)"></i>All three beaches</button>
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

  function draw() {
    $('place-body').innerHTML = open ? listing(open) : three();
    $('places').classList.toggle('one', !!open);
    $('near').innerHTML = `<h3>${open ? `Near ${open.name}` : 'Nearby attractions'}</h3>${near(open ? open.near : NEARBY)}`;
    $('place-side').innerHTML = open
      ? `<div><small>Your trip</small><h3 class="big">${open.name}</h3><p>One weekend, 6 adults</p><strong>${range(open)} each</strong></div>
        <button type="button" class="book" data-do="plan">Plan this trip</button>
        <div><h3>What ${rupees(open.from)} covers</h3>${costs(open)}</div>`
      : `<div><small>Your trip</small><h3 class="big">No place picked yet</h3><p>Open one to see photos, reviews and cost</p></div>
        <div><h3>Still open</h3>${rows([['Place', 'Pick one', 'next'], ['Which weekend', 'Next', 'later'], ['Who’s coming, from where', 'Later', 'later'], ['Stay', 'Later', 'later']])}</div>
        <button type="button" class="line" data-do="others">Show three others</button>`;
    $('place-bar').hidden = !open;
    if (open) $('place-price').textContent = range(open);
    $('trip-cost').textContent = open ? `From ${rupees(open.from)}` : `${rupees(PLACES[0].from)} and up`;
    $('hint-text').textContent = open ? 'Like it? Plan this trip, or go back and compare.' : 'Open the one that feels right. We’ll plan the trip around it.';
    hint(open ? `Ask myriad about ${open.ask}` : 'Ask myriad about these places');
    $('places').scrollTo(0, 0);
  }
  function show(id) {
    const last = open;
    open = PLACES.find(place => place.id === id);
    tell('');
    draw();
    // Going back lands on the card that was open.
    ((!open && last && $('place-body').querySelector(`[data-place=${last.id}]`)) || $('place-body').querySelector('h2')).focus();
  }

  $('place-body').addEventListener('click', e => {
    const go = e.target.closest('[data-place]'), thumb = e.target.closest('[data-photo]');
    if (go) return show(go.dataset.place);
    if (!thumb) return;
    for (const el of thumb.parentElement.children) el.ariaPressed = el === thumb;
    $('place-body').querySelector('.main-shot').innerHTML = photo(thumb.dataset.photo, PHOTOS[thumb.dataset.photo][0]);
  });
  $('myriad').addEventListener('click', e => {
    const act = e.target.closest('#place-side [data-do], #place-bar [data-do]')?.dataset.do;
    if (!act) return;
    $('myriad').classList.remove('menu');
    $('plan-menu').ariaExpanded = 'false';
    if (act === 'plan') plan();
    else tell('This demo has only these three places.');
  });
  $('trip-more').addEventListener('click', () => { $('trip-more').ariaExpanded = $('trip').classList.toggle('open'); });

  return {
    open: () => { open = undefined; draw(); },
    // What was typed in the prompt bar. Returns false when there is nothing to show for it.
    ask(text) {
      const found = placeIn(text);
      if (found) { show(found.id); return true; }
      tell('This demo can only open the three places. Try “Tell me about Gokarna”.');
      return false;
    },
    escape: () => { if (open) show(); },
  };
}
