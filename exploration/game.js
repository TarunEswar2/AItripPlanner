// The session game: Direction A on the FigJam board. One live room, a session lead, and votes. No browser here, so it can be tested in Node.
// Votes: what the other friends pick, 0 or 1. They never carry names. Sample prices, each, excluding flights.
export const ROUNDS = [
  { ask: 'Where to?', cards: [['Chennai', 6, 'Calm beaches, short flights', 3000], ['Goa', 8, 'Busy beaches, long nights', 4200]], votes: [0, 1, 0, 1, 0] },
  { ask: 'Where do we sleep?', cards: [['Beach homestay', 20, 'Two rooms, on the sand', 3500], ['Resort', 17, 'Pool and breakfast', 6500, 2]], votes: [0, 1, 0, 0], late: 0 },
  { ask: 'What do we do on Saturday?', cards: [['Pottery class', 23, 'Slow and indoors', 300], ['Sunset boats', 24, 'Out on the water', 900]], votes: [1, 0, 0, 1, 0] },
];
export const count = votes => [0, 1].map(card => votes.filter(v => v === card).length);
// 0 or 1, or null for a tie. A tie is the lead's call.
export function winner(votes) {
  const [a, b] = count(votes);
  return a === b ? null : +(b > a);
}
export const cost = picks => picks.reduce((sum, card, i) => sum + ROUNDS[i].cards[card][3], 0);
