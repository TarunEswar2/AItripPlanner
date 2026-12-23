// The adaptive plan view: one sample trip, laid out by the "Grid rules" in the Figma file.
// Everything here is made up: names, prices, reviews and who is in.

export const BUDGET = 8000; // each

// Two options per card. Regenerate, Reconsider and a friend's request all swap to the other one.
const asking = 'Asking the group again';
const bakery = { title: 'Breakfast at a bakery', detail: 'Fresh bread, eggs and coffee', price: 100, who: asking };
const cab = title => [
  { title, detail: 'Shared cab, 50 minutes', price: 200, who: '5 of 5 in' },
  { title, detail: 'Private cab, 45 minutes', price: 250, who: asking },
];
const breakfast = [{ title: 'Breakfast at the stay', detail: 'South Indian and continental', price: 0, free: 'Included', who: '5 of 5 in' }, bakery];
export const DAYS = [
  { name: 'Day 1', date: 'Fri 5 March', cards: [
    { id: 'out', kind: 'Flight', short: 'the flight out', options: [
      { time: '8:10 to 9:40 am', title: 'Chennai to Goa', detail: 'IndiGo, nonstop, 1h 30m', price: 1850, who: '5 of 5 in' },
      { time: '7:05 to 8:35 am', title: 'Chennai to Goa', detail: 'IndiGo, nonstop, 1h 30m', price: 1800, who: asking }] },
    { id: 'arrive', kind: 'Transfer', time: '10:45 am', short: 'the airport cab', options: cab('Airport to stay') },
    { id: 'lunch', kind: 'Meal', time: '12:30 pm', short: 'lunch', options: [
      { title: 'Lunch at a Goan kitchen', detail: 'Thali, vegetarian options', price: 250, who: '5 of 5 in' },
      { title: 'Lunch by the river', detail: 'Fish curry or vegetable curry', price: 230, who: asking }] },
    { id: 'stay', kind: 'Stay', time: 'check in 2:00 pm', short: 'the stay', fixed: true, photo: true, options: [
      { title: 'Palm Courtyard Stay', detail: 'Calangute, 2 rooms, 2 nights', price: 2400 }] },
    { id: 'dinner', kind: 'Meal', time: '8:00 pm', short: 'dinner', options: [
      { title: 'Dinner at a beach shack', detail: 'Seafood grill by the water', price: 400, who: '4 of 5 in' },
      { title: 'Dinner at a garden cafe', detail: 'Mostly vegetarian, open late', price: 350, who: 'Kabir is in, asking the rest' }] }] },
  { name: 'Day 2', date: 'Sat 6 March', cards: [
    { id: 'breakfast2', kind: 'Meal', time: '9:00 am', short: 'breakfast', options: breakfast },
    { id: 'kayak', kind: 'Activity', time: '11:00 am', short: 'the activity', photo: true, options: [
      { title: 'Kayaking on the backwaters', detail: '2 hours, guide included', price: 500, who: '4 of 5 in' },
      { title: 'Cycling through the villages', detail: '2 hours, guide included', price: 450, who: asking }] },
    { id: 'music', kind: 'Event', time: '6:00 pm', short: 'the evening event', photo: true, options: [
      { title: 'Sunset music on the beach', detail: 'Open air, no ticket needed', price: 0, free: 'Free', who: '3 of 5 in' },
      { title: 'Bonfire on the beach', detail: 'Open air, bring a blanket', price: 0, free: 'Free', who: asking }] }] },
  { name: 'Day 3', date: 'Sun 7 March', cards: [
    { id: 'breakfast3', kind: 'Meal', time: '9:00 am', short: 'breakfast', options: breakfast },
    { id: 'leave', kind: 'Transfer', time: '12:00 pm', short: 'the airport cab', options: cab('Stay to airport') },
    { id: 'back', kind: 'Flight', short: 'the flight back', options: [
      { time: '3:10 to 4:40 pm', title: 'Goa to Chennai', detail: 'IndiGo, nonstop, 1h 30m', price: 1900, who: '5 of 5 in' },
      { time: '5:20 to 6:50 pm', title: 'Goa to Chennai', detail: 'IndiGo, nonstop, 1h 30m', price: 1800, who: asking }] }] },
];

const EXTRAS = {
  trip: {
    Reviews: [['Calm in early March', 'Said by past visitors']],
    Guides: [['Getting around Goa', 'Scooters and cabs'], ['What to order in Goa', 'Vegetarian picks included']],
    'Fun activities': [['Night market walk', 'Saturday evening']],
    'Nearby events': [['Sunset music', 'Sat 6 March, free']],
    'A little extra': [['A quiet cove few people know', '15 minutes from the stay']],
  },
  stay: {
    Reviews: [['Clean rooms, kind staff', 'From 344 guests'], ['Pool is small but quiet', 'Couples and groups'], ['Ask for a garden room', 'Said in 41 reviews']],
    Guides: [['Getting around Calangute', 'Scooters and cabs'], ['Where to eat nearby', 'Vegetarian picks included']],
    'Fun activities': [['Night market walk', '10 minutes away']],
    'A little extra': [['A quiet cove few people know', '5 minutes on foot']],
  },
  Meal: {
    Reviews: [['Fresh food, slow on weekends', 'From 212 diners']],
    Guides: [['What to order in Goa', 'Vegetarian picks included']],
    'Fun activities': [['Night market walk', '10 minutes away']],
    'Nearby events': [['Live music, 9 pm', 'Next door, free entry']],
    'A little extra': [['A quiet cove few people know', '5 minutes on foot']],
  },
  Flight: { Reviews: [['Usually on time', 'From past travellers']], Guides: [['What fits in cabin baggage', '7 kg each']] },
  Transfer: { Reviews: [['Drivers wait if you are late', 'From past travellers']], Guides: [['Where to meet the driver', 'Outside arrivals']] },
};

// Highest free spot, starting only at every second column, never above an earlier card. Ties go left.
export function place(cards, cols, gap = 16) {
  const ends = Array(cols).fill(0);
  let last = 0;
  const spots = cards.map(({ span, height }) => {
    let best;
    for (let col = 0; col + span <= cols; col += 2) {
      const top = Math.max(last, ...ends.slice(col, col + span));
      if (!best || top < best.top) best = { col, top };
    }
    ends.fill(best.top + height + gap, best.col, best.col + span);
    last = best.top;
    return best;
  });
  return { spots, height: Math.max(gap, ...ends) - gap };
}
export const rupees = n => `₹${n.toLocaleString('en-IN')}`;

// Fills the plan markup in index.html. `tell` shows a short message, `reconsider` hands a card to the prompt bar.
export function mountPlan({ tell, reconsider }) {
  const $ = id => document.getElementById(id);
  const wide = matchMedia('(min-width: 1100px)');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const all = DAYS.flatMap(day => day.cards);
  const byId = id => all.find(card => card.id === id);
  const picked = {}, els = {}; // which option each card shows, and its element
  const busy = new Map(); // cards being swapped, with their timers
  let selected, request, approved;
  const now = card => card.options[picked[card.id] ?? 0];
  const span = card => card.fixed || (card.kind === 'Flight' && !wide.matches) ? 4 : 2;

  $('plan-days').innerHTML = DAYS.map(({ name, date }, i) => `<button type="button" data-day="${i}">${date.replace(' March', '<span class="wide-only"> March</span>')}<span class="sr">, ${name}</span></button>`).join('');
  $('plan-list').innerHTML = DAYS.map(({ name, date, cards }) =>
    `<section><h3><b>${name}</b> ${date}</h3><div class="grid">${cards.map(card => `<article class="card" data-card="${card.id}" tabindex="-1"></article>`).join('')}</div></section>`).join('');
  for (const el of document.querySelectorAll('[data-card]')) els[el.dataset.card] = el;
  const sections = [...$('plan-list').children];

  function draw(card) {
    const el = els[card.id], it = now(card), on = selected === card.id;
    const when = `${card.kind}, ${it.time ?? card.time}`;
    const waiting = card.id === 'dinner' && request;
    el.classList.toggle('on', on);
    el.classList.toggle('large', span(card) === 4);
    el.innerHTML = busy.has(card.id)
      ? `<small>${when}</small><p class="finding"><i class="spin"></i>Finding another option</p><i class="bar"></i><i class="bar"></i>`
      : `${card.photo ? '<span class="photo"><i class="ico" style="--i:url(assets/image.svg)"></i></span>' : ''}
        <small>${when}</small>
        <h4><button type="button" class="pick" aria-pressed="${on}">${it.title}</button></h4>
        ${card.fixed ? '<p class="rating">Very Good <b>4.2</b></p>' : ''}
        <p>${it.detail}</p>
        <strong>${it.price ? `${rupees(it.price)} each` : it.free}</strong>
        ${card.fixed ? '<small class="fixed"><i class="ico" style="--i:url(assets/lock.svg)"></i>Stay is fixed</small>' : `<small class="who${it.who.endsWith(' in') ? '' : ' asking'}">${it.who}${waiting ? ', 1 request' : ''}</small>`}
        ${on && !card.fixed ? '<div class="pair"><button type="button" class="line" data-do="regenerate">Regenerate</button><button type="button" class="line" data-do="reconsider">Reconsider</button></div>' : ''}`;
  }

  function layout() {
    const cols = wide.matches ? 6 : 4;
    DAYS.forEach((day, i) => {
      const grid = sections[i].lastElementChild;
      if (!grid.offsetWidth) return;
      const col = (grid.offsetWidth - 16 * (cols - 1)) / cols;
      for (const card of day.cards) els[card.id].style.width = `${span(card) * (col + 16) - 16}px`;
      const { spots, height } = place(day.cards.map(card => ({ span: span(card), height: els[card.id].offsetHeight })), cols);
      day.cards.forEach((card, n) => Object.assign(els[card.id].style, { left: `${spots[n].col * (col + 16)}px`, top: `${spots[n].top}px` }));
      grid.style.height = `${height}px`;
    });
  }
  const watch = new ResizeObserver(layout);
  sections.forEach(section => watch.observe(section));
  Object.values(els).forEach(el => watch.observe(el));
  wide.addEventListener('change', () => { all.forEach(draw); layout(); });

  function side() {
    const card = selected && byId(selected);
    $('extras-title').textContent = `About ${!card ? 'Goa' : card.fixed ? now(card).title : card.short}`;
    $('extras-list').innerHTML = Object.entries(EXTRAS[card?.id] ?? EXTRAS[card?.kind] ?? EXTRAS.trip).map(([name, rows]) =>
      `<section><h4>${name}</h4>${rows.map(([a, b]) => `<p><b>${a}</b>${b}</p>`).join('')}</section>`).join('');
    $('extras-list').scrollTo(0, 0);
    $('extras').scrollTo(0, 0);
    $('cost').textContent = rupees(all.reduce((sum, each) => sum + now(each).price, 0));
    $('who-list').innerHTML = [['Flights', 'out', 'back'], ['Dinner', 'dinner'], ['Saturday activity', 'kayak'], ['Saturday evening', 'music']].map(([name, ...ids]) => {
      const who = ids.map(id => now(byId(id)).who);
      return `<li>${name}${who.every(w => w.endsWith(' in')) ? `<b>${who[0].replace(' in', '')}</b>` : '<b class="asking">Asking</b>'}</li>`;
    }).join('');
    $('request').hidden = !request;
    $('plan-menu').classList.toggle('dot', request);
    $('plan-menu').ariaLabel = request ? 'Menu, 1 request' : 'Menu';
    for (const el of document.querySelectorAll('[data-do=book]')) {
      el.disabled = approved;
      el.textContent = approved ? 'Stay approved' : 'Book stay';
    }
  }

  const sheet = open => $('myriad').classList.toggle('sheet', open);
  function menu(open) {
    $('myriad').classList.toggle('menu', open);
    $('plan-menu').ariaExpanded = open;
  }
  // Brings a card into the part of the list that nothing covers.
  function reveal(id) {
    const list = $('cards'), box = els[id].getBoundingClientRect(), view = list.getBoundingClientRect();
    const free = $('myriad').classList.contains('sheet') && !wide.matches ? $('extras').getBoundingClientRect().top : view.bottom;
    const by = box.bottom > free - 8 ? box.bottom - free + 8 : box.top < view.top ? box.top - view.top - 8 : 0;
    if (by) list.scrollBy({ top: by, behavior: calm.matches ? 'auto' : 'smooth' });
  }
  function select(id) {
    const was = selected;
    tell(''); // the last message is about another card
    selected = id;
    if (was && was !== id) draw(byId(was));
    if (id) draw(byId(id));
    sheet(!!id);
    side();
    layout();
    if (id) reveal(id);
  }

  // Swaps one card for its other option. The rest of the plan stays where it is until it is done.
  function change(id) {
    const card = byId(id), el = els[id];
    if (busy.has(id)) return;
    const kept = document.activeElement === document.body || el.contains(document.activeElement);
    if (id === 'dinner') request = false;
    el.style.minHeight = `${el.offsetHeight}px`;
    busy.set(id, setTimeout(() => {
      busy.delete(id);
      picked[id] = 1 - (picked[id] ?? 0);
      el.style.minHeight = '';
      const focused = document.activeElement === el;
      draw(card);
      side();
      layout();
      if (focused) el.querySelector('.pick').focus({ preventScroll: true });
      tell(`Changed ${card.short}. Everything else stayed the same.`);
    }, 2200));
    draw(card);
    side();
    tell(`Finding another option for ${card.short}…`);
    if (kept) el.focus({ preventScroll: true });
  }

  $('plan-list').addEventListener('click', e => {
    const id = e.target.closest('[data-card]')?.dataset.card;
    if (!id || busy.has(id)) return;
    const act = e.target.closest('[data-do]')?.dataset.do;
    if (act === 'regenerate') return change(id);
    if (act === 'reconsider') return reconsider(byId(id).short);
    if (!e.target.closest('.pick')) return;
    select(selected === id ? undefined : id);
    els[id].querySelector('.pick').focus({ preventScroll: true });
  });

  /* Days: tap to jump, and the one in view is highlighted. */
  const dayButtons = [...$('plan-days').children];
  const mark = day => dayButtons.forEach((el, i) => { el.ariaCurrent = i === day ? 'true' : 'false'; });
  $('plan-days').addEventListener('click', e => {
    const i = e.target.closest('[data-day]')?.dataset.day;
    if (i === undefined) return;
    $('cards').scrollTo({ top: i === '0' ? 0 : sections[i].offsetTop - 16, behavior: calm.matches ? 'auto' : 'smooth' });
  });
  $('cards').addEventListener('scroll', () => {
    const list = $('cards'), end = list.scrollTop + list.clientHeight >= list.scrollHeight - 2;
    mark(end && list.scrollTop ? DAYS.length - 1 : Math.max(0, sections.findLastIndex(s => s.offsetTop <= list.scrollTop + 120)));
  });

  $('plan-menu').addEventListener('click', () => { sheet(false); menu($('plan-menu').ariaExpanded !== 'true'); });
  $('explore').addEventListener('click', () => { menu(false); select(undefined); sheet(true); $('extras-close').focus(); });
  const closeSheet = () => {
    const id = selected;
    select(undefined);
    (id ? els[id].querySelector('.pick') : $('plan-menu'))?.focus({ preventScroll: true });
  };
  $('extras-close').addEventListener('click', closeSheet);
  let grab;
  $('extras-head').addEventListener('pointerdown', e => { grab = e.clientY; });
  $('extras-head').addEventListener('pointerup', e => { if (e.clientY - grab > 40) closeSheet(); });
  $('sum-more').addEventListener('click', () => { $('sum-more').ariaExpanded = $('summary').classList.toggle('open'); });

  $('accept').addEventListener('click', () => { menu(false); select('dinner'); change('dinner'); });
  $('decline').addEventListener('click', () => {
    request = false;
    draw(byId('dinner'));
    side();
    tell('Declined. Dinner stays as it is.');
  });
  $('share').addEventListener('click', () => { menu(false); tell('In the real thing your friends get this plan. Nothing is sent in this demo.'); });

  /* Approval: Riya confirms the stay and price. Nothing is booked. */
  for (const el of document.querySelectorAll('[data-do=book]')) el.addEventListener('click', () => $('approve').showModal());
  $('approve').addEventListener('close', () => {
    if ($('approve').returnValue !== 'yes') return;
    approved = true;
    side();
    tell('Stay approved. That’s the end of the story, but you can keep changing the plan.');
  });

  return {
    open() {
      for (const timer of busy.values()) clearTimeout(timer);
      busy.clear();
      for (const id in picked) delete picked[id];
      for (const el of Object.values(els)) el.style.minHeight = '';
      [selected, request, approved] = [undefined, true, false];
      $('approve').returnValue = '';
      sheet(false);
      menu(false);
      all.forEach(draw);
      side();
      layout();
      mark(0);
      $('cards').scrollTo(0, 0);
    },
    close() {
      for (const timer of busy.values()) clearTimeout(timer);
      busy.clear();
      if ($('approve').open) $('approve').close('');
    },
    // What was typed in the prompt bar. Returns false when there is nothing it can change.
    ask() {
      if (!selected) { tell('Tap the card you want to change first, then tell me.'); return false; }
      if (byId(selected).fixed) { tell('The stay is fixed. Pick any other card and I’ll change it.'); return false; }
      if (busy.has(selected)) return false;
      change(selected);
      return true;
    },
    escape() {
      if ($('plan-menu').ariaExpanded === 'true') { menu(false); $('plan-menu').focus(); }
      else if (selected || $('myriad').classList.contains('sheet')) closeSheet();
    },
  };
}
