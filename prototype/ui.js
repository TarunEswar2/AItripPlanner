// Small pieces the story screens share: photos, stars, crowd meter, travel times and review sources.
import { CROWD, spellTime } from './stays.js?v=my1hfza3';

export const rupees = n => `₹${n.toLocaleString('en-IN')}`;
// Photo number: what it shows, and which part stays in view when it is cropped.
export const PHOTOS = {
  2: ['Rocky shore with a long pier', 90], 3: ['Yellow café with a bicycle outside', 68], 4: ['Wooden walkway to a beach', 50],
  5: ['Curved beach and cliffs from above', 34], 6: ['People on a beach at sunset', 73], 7: ['Footpath over green hills', 50],
  8: ['Busy beach with palms, shacks and kayaks', 60], 9: ['Beach hut with wooden chairs', 50], 10: ['Street of colourful old houses', 54],
  11: ['Homestay, front', 50], 12: ['Homestay, bedroom', 50], 13: ['Homestay, garden', 50], 14: ['Hotel, front', 50], 15: ['Hotel, bedroom', 50], 16: ['Hotel, breakfast', 50],
  17: ['Resort, pool', 50], 18: ['Resort, bedroom', 50], 19: ['Resort, beach', 50], 20: ['Beach homestay, wooden cottages under palms', 50],
  21: ['Coast road from a car window', 62], 22: ['Rice, curries and fried fish on a steel plate', 50], 23: ['Clay pots stacked in the sun', 50], 24: ['Boats at sunset', 70],
};
export const photo = (n, alt = '') => `<img src="assets/place-${n}.jpg" alt="${alt}" style="object-position:50% ${PHOTOS[n][1]}%">`;

export const ico = name => `<i class="ico" style="--i:url(assets/${name}.svg)"></i>`;
export const stars = n => `<span class="stars" style="--s:${n}" role="img" aria-label="${n} of 5 stars"></span>`;
export const crowd = n => `<span class="crowd" style="--s:${n}" role="img" aria-label="Crowd ${n} of 5"></span>${CROWD[n]}`;
export const rating = ([word, score, count], full) => `<p class="rating"><span>${word}</span>${stars(score)}<b>${score}</b>${full ? `<small>${count} reviews</small>` : ''}</p>`;
export const rows = list => `<dl class="rows">${list.map(([a, b, on, icon]) => `<div><dt>${icon ? ico(icon) : ''}${a}</dt><dd${on ? ` class="${on}"` : ''}>${b}</dd></div>`).join('')}</dl>`;
export const band = (title, note = '') => `<h2 class="band" tabindex="-1">${title} <small>${note}</small></h2>`;
export const button = (act, label, kind = 'book') => `<button type="button" class="${kind}" data-do="${act}">${label}</button>`;
export const bubble = text => `<p class="bubble">${text}</p>`;
// Answers without names: one tick for each that is in, dashed rings for the rest.
export const answers = (yes, all, no = 0) => `<span class="answers" role="img" aria-label="${yes + no} of ${all} answered">${Array.from({ length: all }, (_, i) =>
  `<i class="${i < yes ? 'yes' : i < yes + no ? 'no' : ''}">${i < yes ? ico('tick') : i < yes + no ? ico('close') : ''}</i>`).join('')}</span>`;

// The left column: what is around, timed for the worst crowds, and who said so.
export const near = list => `<ul class="near">${list.map(([name, how, km, quick, worst, busy]) => `<li><b>${name}</b>
  <span>${ico(how)}${km} km, ${spellTime(quick)}</span><span class="worst">${ico('clock')}${spellTime(worst)} when packed</span><span>${crowd(busy)}</span></li>`).join('')}</ul>`;
export const said = list => `<ul class="said">${list.map(([text, source, date, score]) => `<li class="${source === 'Reddit' ? 'reddit' : 'mmt'}">${score ? stars(score) : ''}<q>${text}</q>
  <small><b>${source}</b> ${date}</small></li>`).join('')}</ul>`;
export const around = ({ title, list, quotes }) => `<h3>${ico('map-pin')}${title}</h3>${near(list)}<h3>${ico('star')}What people say</h3>${said(quotes)}<small class="sample">Sample reviews and estimated times, written for this demo.</small>`;
