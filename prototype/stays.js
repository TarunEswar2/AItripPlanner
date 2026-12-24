// Scenes 3 to 5: the group, the budget and the stay. Everything here is made up, and distances and times are estimates.
export const NAMES = ['Riya', 'Ananya', 'Meera', 'Arjun', 'Kabir', 'Dev'];
export const ROOMS = { Riya: 'girls', Ananya: 'girls', Meera: 'girls', Arjun: 'boys', Kabir: 'boys', Dev: 'boys' }; // what Riya taps in the story

export const PARTS = [['Stay, 2 nights', 'bed'], ['Car with driver', 'car'], ['Local rides', 'map-pin'], ['Food', 'food'], ['Activities', 'star']];
// The slider: price per person without flights, how it splits over PARTS, and what it buys.
export const STOPS = [
  { each: 6000, split: [3500, 0, 600, 1900, 0], stay: 'home', title: 'You probably can’t do much with ₹6,000', line: 'Homestay in Chennai with simple meals. No car, so no Pondicherry.' },
  { each: 7500, split: [3500, 1400, 600, 2000, 0], stay: 'home', title: 'Covers the whole weekend', line: 'Homestay, and a car to Pondicherry.' },
  { each: 8000, split: [3500, 1400, 600, 2000, 500], stay: 'home', title: 'The whole weekend, plus one activity', line: 'Homestay, car, and one thing to do together.' },
  { each: 10000, split: [6000, 1400, 600, 2000, 0], stay: 'hotel', title: 'A hotel instead of the homestay', line: 'More comfort, in the middle of the city.' },
  { each: 12000, split: [8000, 1400, 600, 2000, 0], stay: 'resort', title: 'A beach resort', line: 'Pool and beach, 25 km outside the city.' },
];
export const LIMIT = 8000;

// Around a stay: name, how to get there, km, minutes on a normal day, minutes in the worst crowds, crowd out of 5.
// Reviews: words, source, date, stars (MakeMyTrip only).
export const STAYS = [
  { id: 'home', short: 'homestay', name: 'Homestay near the beach', area: 'Besant Nagar', recommended: true, each: 7500, photos: [11, 12, 13], rating: ['Very Good', 4.4, '212'],
    good: ['Two rooms, three beds each', 'Beach is a short walk', 'Vegetarian breakfast on request'], caution: 'No pool, and no lift.',
    around: [['Elliot’s Beach', 'walk', .5, 6, 10, 4], ['Kapaleeshwarar Temple', 'car', 6, 20, 45, 4], ['DakshinaChitra museum', 'car', 22, 40, 75, 2], ['Pondicherry', 'car', 150, 180, 240, 4]],
    said: [['We walked back at 11 pm. The street was lit and busy.', 'MakeMyTrip', 'Nov 2026', 5], ['Fine till the food stalls close. Take a cab after midnight.', 'Reddit', 'Oct 2026'], ['The last lane is dark. I would not do it alone.', 'MakeMyTrip', 'Sep 2026', 3]] },
  { id: 'hotel', short: 'hotel', name: 'City hotel', area: 'T. Nagar', each: 10000, photos: [14, 15, 16], rating: ['Excellent', 4.5, '1,630'],
    good: ['Two rooms on one floor', 'Shops and food downstairs', 'Breakfast included'], caution: 'The nearest beach is 6 km away.',
    around: [['Pondy Bazaar', 'walk', .5, 7, 15, 5], ['Kapaleeshwarar Temple', 'car', 4, 15, 40, 4], ['Marina Beach', 'car', 6, 20, 50, 5], ['Pondicherry', 'car', 155, 195, 260, 4]],
    said: [['Spotless rooms and quick check-in.', 'MakeMyTrip', 'Nov 2026', 5], ['Great for shopping, but the traffic is awful on Saturdays.', 'Reddit', 'Aug 2026'], ['Street noise on the lower floors.', 'MakeMyTrip', 'Oct 2026', 3]] },
  { id: 'resort', short: 'resort', name: 'Beach resort', area: 'East Coast Road', each: 12000, photos: [17, 18, 19], rating: ['Excellent', 4.6, '940'],
    good: ['Pool and private beach access', 'Two rooms with sea view', 'Closest to Pondicherry'], caution: '25 km from the city, so every evening needs a cab.',
    around: [['Kovalam Beach', 'walk', .8, 10, 12, 2], ['DakshinaChitra museum', 'car', 4, 10, 20, 2], ['Mahabalipuram', 'car', 20, 30, 55, 4], ['Pondicherry', 'car', 125, 150, 200, 4]],
    said: [['The pool alone is worth it.', 'MakeMyTrip', 'Nov 2026', 5], ['Nothing to eat nearby after ten.', 'Reddit', 'Sep 2026'], ['Lovely, but far from everything in the city.', 'MakeMyTrip', 'Oct 2026', 4]] },
];
// Riya asks for this one after the first homestay. Same price, further out.
export const BEACH = { id: 'beach', short: 'beach homestay', name: 'Homestay on the beach', area: 'Thiruvanmiyur', each: 7500, photos: [20], rating: ['Very Good', 4.3, '96'],
  around: [['Thiruvanmiyur Beach', 'walk', .1, 1, 2, 2], ['DakshinaChitra museum', 'car', 18, 30, 60, 2], ['Kapaleeshwarar Temple', 'car', 9, 30, 65, 4], ['Pondicherry', 'car', 145, 170, 230, 4]],
  said: [['You step off the porch onto the sand.', 'MakeMyTrip', 'Nov 2026', 4], ['Lovely, but book cabs early. They take a while to come.', 'Reddit', 'Oct 2026']] };
// Vegetarian and non-vegetarian in the story: what Riya says first, and what she changes it to.
export const FOOD = { first: [2, 4], then: [1, 4] };
export const stayBy = id => [...STAYS, BEACH].find(each => each.id === id);
export const closeBy = stay => stay.around.filter(([, , , quick]) => quick <= 20).length;

export const spellTime = min => min < 60 ? `${min} min` : `${Math.floor(min / 60)} h${min % 60 ? ` ${min % 60}` : ''}`;
export const CROWD = ['', 'Empty', 'Calm', 'Busy', 'Crowded', 'Packed'];

// What myriad shows while it works: line, then what it found.
export const BUDGET_STEPS = [['Two rooms near the beach', '₹3,500 each', 'bed'], ['Local rides', '₹600 each', 'map-pin'], ['Food for three days', '₹1,900 each', 'food'], ['A car to Pondicherry', 'Nothing left for it', 'car']];
export const STAY_STEPS = [['Checking stays with two rooms near the beach', '38 found, 24 left out', 'bed'], ['Comparing them with what your group needs', '3 suit all six of you', 'users'], ['Measuring what is near each stay', 'Timed for a packed Saturday', 'clock'], ['Reading MakeMyTrip and Reddit reviews', 'Good and bad ones', 'star'], ['Looking for events that weekend', 'Marathon on Saturday, beach road shut till 10 am', 'info']];
