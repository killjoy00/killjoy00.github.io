// The one place to change when the site moves to a new domain.
export const ROOT = 'gamingforward.planitnow.us';
export const NAME = 'Gaming Forward';

const OLD = 'https://killjoy00.github.io';
const GH = 'https://github.com/killjoy00';

// Each game is served at https://<slug>.<ROOT>/
// Copy follows docs/PACK-ONE-WRITING-GUIDELINES.md in mtg-ev-analyzer: say what the player does, skip the pitch.
export const games = [
  {
    slug: 'poplegends', key: 'pop', name: 'Pop Legends', kind: 'bubble shooter', ios: 6843517985, android: 'com.rsm.poplegends',
    play: 'The Tide Kraken Guardian under a row of bubbles, with the aim line bouncing off the wall',
    line: 'A bubble shooter with heroes and boss fights. You pick an upgrade after each stage.',
    body: ['Choose a hero, clear stages and pick an upgrade after each one. At the end you fight a Guardian, and each one needs a different kind of shot.', 'There are eight heroes, five worlds and ten Guardians. There’s also a daily challenge, and an endless mode called Popocalypse. It works offline and doesn’t need an account.'],
    shots: ['A board with a dotted line showing where the next shot will bounce', 'A fight with the Tide Kraken Guardian', 'Choosing one of three upgrades', 'The world list'],
    links: [['Support', `${GH}/Poplegends/blob/main/SUPPORT.md`], ['Privacy', `${GH}/Poplegends/blob/main/PRIVACY.md`]]
  },
  {
    slug: 'starrun', key: 'star', name: 'Star/Run', kind: 'space shooter', ios: 6834231994, android: 'com.rsm.starrun',
    play: 'A ship surrounded by enemy shots in the Void Citadel',
    line: 'A space shooter where the ship flies and fires for you. You time the abilities and pick the upgrades.',
    body: ['Your ship steers and shoots by itself. You choose when to use its abilities, and which upgrade to take each time you level up.', 'Pick from six ships and six pilots, then try to get through four worlds with a boss in each. The Cores you earn buy permanent upgrades for the next run.'],
    shots: ['A wave of enemies in the Void Citadel', 'A boss charging a beam', 'Choosing one of three upgrades', 'Choosing a ship'],
    links: [['Support', `${GH}/StarRun/issues`], ['Privacy', `${GH}/StarRun/blob/main/PRIVACY.md`]]
  },
  {
    slug: 'eztrivia', key: 'ez', name: 'EZ Trivia', kind: 'daily trivia', ios: 6804526553, android: 'com.rsm.eztrivia', quiz: true,
    play: 'A question asking which country the Belgian flag belongs to',
    line: 'Ten questions a day, and everyone gets the same ten.',
    body: ['Play the Daily Challenge, or pick a category and a difficulty and play as many rounds as you like.', 'You can send a friend a link to a round. They get the same ten questions in the same order, and you compare scores.'],
    shots: ['The home screen, with the Daily Challenge, Quick Play and Friend Challenge', 'An answered question with a short explanation', 'A score of ten out of ten'],
    links: [['Support', `${OLD}/EZTrivia/support.html`], ['Privacy', `${OLD}/EZTrivia/privacy.html`]]
  },
  {
    slug: 'tictactoe', key: 'ttt', name: 'Ultimate Tic/Tac/Toe', kind: 'nine-board tic tac toe', ios: 6835609349, android: 'com.killjoy00.ultttt',
    play: 'Six of the nine boards, with the one you have to play in outlined',
    line: 'Tic tac toe on nine boards. The square you pick decides which board your opponent plays next.',
    body: ['The square you pick decides which board your opponent plays next. Win a small board to claim it, and win three in a row to take the game.', 'Play against the computer on Easy, Medium or Hard, or pass one phone back and forth. On iPhone you can also play a friend online through Game Center.'],
    shots: ['A game in progress, with the next board outlined', 'The first lesson of the tutorial', 'The stats screen'],
    links: [['Support', `${OLD}/Ultttt/support/`], ['Privacy', `${OLD}/Ultttt/privacy/`], ['Press kit', `${OLD}/Ultttt/press/`]]
  },
  {
    slug: 'goldrush', key: 'gold', name: 'Gold Rush Prospecting', kind: 'two-player card game', ios: 6802886860, android: 'com.killjoy00.goldrush',
    play: 'Seven cards split into two piles',
    line: 'A two-player card game. One player splits seven cards into two piles, and the other picks a pile.',
    body: ['When you split the cards, you turn one face down. Your opponent has to choose without knowing what it is.', 'Each player has six scoring cards, so the same pile can be worth a lot to you and very little to them. Play a friend online, pass one phone, or play against the computer.'],
    shots: ['A pack of scoring cards', 'Splitting seven cards into two piles', 'Choosing between two piles, one with a hidden card'],
    links: [['Support', `${OLD}/GoldRush/`], ['Privacy', `${OLD}/GoldRush/privacy.html`]]
  }
];

export const browser = [
  ['Polarized', 'https://polarized.planitnow.us', 'A party game. Write a statement that half the room will agree with. Everyone joins on their own phone.'],
  ['Split Decision', `${OLD}/splitdecision/`, 'A strategy game for exactly four players, two against two. Your side has to win, but only one of you wins the game.'],
  ['Hollywood', `${OLD}/Hollywood/`, 'Sign actors and directors and release movies on a $50 million budget. This is a demo, and the box office numbers are made up.']
];
