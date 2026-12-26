// The one place to change when the site moves to a new domain.
export const ROOT = 'gamingforward.planitnow.us';
export const NAME = 'Gaming Forward';

const OLD = 'https://killjoy00.github.io';
const GH = 'https://github.com/killjoy00';

// Each game is served at https://<slug>.<ROOT>/
export const games = [
  {
    slug: 'poplegends', key: 'pop', name: 'Pop Legends', kind: 'Bubble shooter adventure', ios: 6843517985, android: 'com.rsm.poplegends',
    theme: '#4b3fae',
    lead: 'Aim, bank shots off the walls, and drop whole clusters on ten Guardians.',
    body: 'Pick one of eight heroes and choose a new power after each stage, so every run plays differently. Travel through five worlds, take on daily challenges, or see how long you last in Popocalypse. You can play offline, with no account.',
    shots: ['A Pop Legends board, with a dotted line showing where the next bubble will bounce', 'A fight with Tide Kraken, a purple octopus Guardian', 'The world map: Bloomwood, Frostpeak, Cinderforge, Storm Isles and Void Citadel', 'Choosing one of three powers after a stage: Wildfire, Familiar or Double Bank', 'The hero screen, showing Ember and seven other heroes', 'A Popocalypse wave in progress'],
    links: [['Support', `${GH}/Poplegends/blob/main/SUPPORT.md`], ['Privacy', `${GH}/Poplegends/blob/main/PRIVACY.md`]]
  },
  {
    slug: 'starrun', key: 'star', name: 'Star/Run', kind: 'Space auto-shooter', ios: 6834231994, android: 'com.rsm.starrun',
    theme: '#020a12',
    lead: 'Your ship flies and fires. You decide when to use its abilities and what to build next.',
    body: 'Choose from six ships and six pilots, then fight through four worlds with a boss at the end of each. After every boss, decide how much risk to take on. Cores you earn pay for permanent upgrades in the Hangar.',
    shots: ['A ship dodging a swarm of enemies in the Void Citadel', "A boss firing a beam while the player's shield is up", 'Choosing one of three upgrades: Deflector, Arc coil or Prism reversal', 'Fighting through the Ion Storm', 'The ship list: Vanguard, Kestrel and Bulwark', 'Permanent weapon upgrades in the Hangar'],
    links: [['Support', `${GH}/StarRun/issues`], ['Privacy', `${GH}/StarRun/blob/main/PRIVACY.md`]]
  },
  {
    slug: 'eztrivia', key: 'ez', name: 'EZ Trivia', kind: 'Daily quiz', ios: 6804526553, android: 'com.rsm.eztrivia',
    theme: '#5b2fbd', quiz: true,
    lead: 'Ten questions a day, and everyone gets the same ones.',
    body: 'Build a streak on the Daily Challenge, or play a quick round across ten categories. Send a friend a link and they get your exact ten questions in the same order.',
    shots: ['The EZ Trivia home screen, with Daily Challenge, Quick Play and Friend Challenge', 'A Daily Challenge question with four answers', 'An answered question with its explanation'],
    links: [['Support', `${OLD}/EZTrivia/support.html`], ['Privacy', `${OLD}/EZTrivia/privacy.html`]]
  },
  {
    slug: 'tictactoe', key: 'ttt', name: 'Ultimate Tic/Tac/Toe', kind: 'Nine-board strategy', ios: 6835609349, android: 'com.killjoy00.ultttt',
    theme: '#c9f0ea', video: true,
    lead: 'Nine small boards. The square you choose sends your opponent to their next one.',
    body: 'Win three small boards in a row to take the match. Play the computer at three levels, pass one phone back and forth, or play a friend online through Game Center on iPhone.',
    shots: ['A game on iPhone, with the board you must play in highlighted', 'A game on Android, with the next board outlined'],
    links: [['Support', `${OLD}/Ultttt/support/`], ['Privacy', `${OLD}/Ultttt/privacy/`], ['Press kit', `${OLD}/Ultttt/press/`]]
  },
  {
    slug: 'goldrush', key: 'gold', name: 'Gold Rush Prospecting', short: 'Gold Rush', kind: 'Two-player card game', ios: 6802886860, android: 'com.killjoy00.goldrush',
    theme: '#2a1809',
    lead: 'You split the cards into two piles. Your opponent picks first.',
    body: 'Before you offer the piles, you turn one card face down. If your opponent passes on that pile, they never find out what it was. Play a friend online, pass one phone between you, or take on the prospector alone.',
    shots: ['The Gold Rush start screen, with pass and play, solo and online options', 'Splitting seven cards into two piles, with one card hidden', 'Choosing between two piles, one with a face-down card', 'Your hand of scoring cards'],
    links: [['Support', `${OLD}/GoldRush/`], ['Privacy', `${OLD}/GoldRush/privacy.html`]]
  }
];

export const browser = [
  ['pol', 'Polarized', 'https://polarized.planitnow.us', 'Write a statement that splits the room down the middle. Everyone joins from their own phone, in person or on a call.', 'Start a room'],
  ['split', 'Split Decision', `${OLD}/splitdecision/`, 'Four law firms, two sides. Win the case with your partner, but only one firm wins the game. Exactly four players.', 'Play'],
  ['holly', 'Hollywood', `${OLD}/Hollywood/`, 'Run a movie studio with $50 million. This demo uses real holiday 2026 releases; every score and dollar figure is simulated.', 'Try the demo']
];
