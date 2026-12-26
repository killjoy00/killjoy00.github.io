// The one place to change when the site moves to a new domain.
export const ROOT = 'gamingforward.planitnow.us';
export const NAME = 'Gaming Forward';
export const EMAIL = 'gamingforwardllc@gmail.com';
export const YOUTUBE = 'https://www.youtube.com/@GamingForwardLLC';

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
    support: `${GH}/Poplegends/blob/main/SUPPORT.md`, terms: true,
    facts: { Genre: 'Bubble shooter', Platforms: 'iPhone, iPad and Android', Price: 'Free to download', 'On the App Store since': 'December 22, 2026', 'App Store age rating': '9+' },
    files: [['gameplay', 'Lining up a shot'], ['guardian', 'The Tide Kraken Guardian'], ['upgrades', 'Choosing an upgrade'], ['heroes', 'The heroes'], ['worlds', 'The worlds'], ['popocalypse', 'Popocalypse, the endless mode'], ['forge', 'Upgrades between runs']]
  },
  {
    slug: 'starrun', key: 'star', name: 'Star/Run', kind: 'space shooter', ios: 6834231994, android: 'com.rsm.starrun',
    play: 'A ship surrounded by enemy shots in the Void Citadel',
    line: 'A space shooter where the ship flies and fires for you. You time the abilities and pick the upgrades.',
    body: ['Your ship steers and shoots by itself. You choose when to use its abilities, and which upgrade to take each time you level up.', 'Pick from six ships and six pilots, then try to get through four worlds with a boss in each. The Cores you earn buy permanent upgrades for the next run.'],
    shots: ['A wave of enemies in the Void Citadel', 'A boss charging a beam', 'Choosing one of three upgrades', 'Choosing a ship'],
    support: `${GH}/StarRun/issues`, roblox: 94083437446941,
    facts: { Genre: 'Space shooter', Platforms: 'iPhone and Android. There is a separate Roblox version.', Price: 'Free to download', 'On the App Store since': 'December 20, 2026', 'App Store age rating': '12+' },
    files: [['void-citadel', 'The Void Citadel'], ['boss', 'A boss charging a beam'], ['ion-storm', 'The Ion Storm'], ['upgrades', 'Choosing an upgrade'], ['ships', 'The ships'], ['hangar', 'The Hangar']],
    videoNote: 'These show the Roblox version.',
    videos: [['QyJEjJSsHh4', 'Star/Run on Roblox trailer'], ['gnWKej32ZSQ', 'Same ship, 4 minutes later', 1]]
  },
  {
    slug: 'eztrivia', key: 'ez', name: 'EZ Trivia', kind: 'daily trivia', ios: 6804526553, android: 'com.rsm.eztrivia', quiz: true,
    play: 'A question asking which country the Belgian flag belongs to',
    line: 'Ten questions a day, and everyone gets the same ten.',
    body: ['Play the Daily Challenge, or pick a category and a difficulty and play as many rounds as you like.', 'You can send a friend a link to a round. They get the same ten questions in the same order, and you compare scores.'],
    shots: ['The home screen, with the Daily Challenge, Quick Play and Friend Challenge', 'An answered question with a short explanation', 'A score of ten out of ten'],
    support: `${OLD}/EZTrivia/support.html`,
    facts: { Genre: 'Trivia', Platforms: 'iPhone, iPad and Android', Price: 'Free to download', 'On the App Store since': 'August 28, 2026', 'App Store age rating': '12+' },
    files: [['home', 'The home screen'], ['question', 'A question'], ['answer', 'An answer and its explanation'], ['flag-question', 'A flag question'], ['score', 'A perfect score'], ['dark-mode', 'Dark mode']]
  },
  {
    slug: 'tictactoe', key: 'ttt', name: 'Ultimate Tic/Tac/Toe', kind: 'nine-board tic tac toe', ios: 6835609349, android: 'com.killjoy00.ultttt',
    play: 'Six of the nine boards, with the one you have to play in outlined',
    line: 'Tic tac toe on nine boards. The square you pick decides which board your opponent plays next.',
    body: ['The square you pick decides which board your opponent plays next. Win a small board to claim it, and win three in a row to take the game.', 'Play against the computer on Easy, Medium or Hard, or pass one phone back and forth. On iPhone you can also play a friend online through Game Center.'],
    shots: ['A game in progress, with the next board outlined', 'The first lesson of the tutorial', 'The stats screen'],
    support: `${OLD}/Ultttt/support/`, terms: true, choices: true, readyKit: true,
    facts: { Genre: 'Strategy', Platforms: 'iPhone and Android', Price: 'Free to download', 'On the App Store since': 'December 3, 2026', 'App Store age rating': '4+' },
    files: [['game', 'A game in progress'], ['new-game', 'Starting a game'], ['tutorial', 'The tutorial'], ['stats', 'Stats'], ['settings', 'Settings']],
    videos: [['f6TWiK-n4qI', 'Ultimate Tic/Tac/Toe trailer'], ['pjr6Dv7Pw84', 'Tic tac toe with nine boards?', 1], ['DYAPCY6K2r4', 'Try Hard Mode', 1]]
  },
  {
    slug: 'goldrush', key: 'gold', name: 'Gold Rush Prospecting', kind: 'two-player card game', ios: 6802886860, android: 'com.killjoy00.goldrush',
    play: 'Seven cards split into two piles',
    line: 'A two-player card game. One player splits seven cards into two piles, and the other picks a pile.',
    body: ['When you split the cards, you turn one face down. Your opponent has to choose without knowing what it is.', 'Each player has six scoring cards, so the same pile can be worth a lot to you and very little to them. Play a friend online, pass one phone, or play against the computer.'],
    shots: ['A pack of scoring cards', 'Splitting seven cards into two piles', 'Choosing between two piles, one with a hidden card'],
    support: `${OLD}/GoldRush/`,
    facts: { Genre: 'Card game', Platforms: 'iPhone, iPad and Android', Price: 'Free to download', 'On the App Store since': 'September 1, 2026', 'App Store age rating': '4+' },
    files: [['home', 'The home screen'], ['split', 'Splitting seven cards'], ['choose', 'Choosing a pile'], ['draft', 'Drafting scoring cards'], ['scoring-cards', 'The scoring cards'], ['rules', 'The rules']]
  },
  {
    slug: 'orbrush', key: 'orb', name: 'Orb Rush', kind: 'arena game', only: 'roblox', roblox: 130425295935465,
    line: 'Collect orbs and get them to the bank before the 90 seconds run out.',
    body: ['Run around the arena picking up orbs, then carry them to the bank. Orbs only score once you bank them, so a full bag is worth nothing when time runs out.', 'There are six arenas and six modes. You play against other players and robots, on a computer or a phone.'],
    shots: ['Players collecting orbs around the bank in Lost Temple', 'Players collecting orbs around the bank in Sky Circuit'],
    facts: { Genre: 'Arena game', Platforms: 'Roblox', Price: 'Free to play', Players: 'Up to 15 in a server' },
    files: [['trailer-lost-temple', 'Lost Temple, from the trailer'], ['trailer-sky-circuit', 'Sky Circuit, from the trailer'], ['gameplay', 'Orbs around the bank'], ['art-neon-stadium', 'Neon Stadium artwork'], ['art-sky-circuit', 'Sky Circuit artwork'], ['art-lost-temple', 'Lost Temple artwork'], ['art-reactor-core', 'Reactor Core artwork']],
    videos: [['M0sHABczWik', 'Orb Rush trailer'], ['oKizmrD2N-E', 'Which arena would you pick?', 1], ['k--x9XiuI1g', 'From 4th to 2nd in 23 seconds', 1], ['YKmhziOMB1M', '13 orbs, one second left', 1]]
  },
  {
    slug: 'princesspower', key: 'princess', name: 'Princess Power Tower Defense', kind: 'tower defense game', only: 'roblox', roblox: 121951768917956,
    line: 'A tower defense game where your outfit powers up the towers near you.',
    body: ['Pick a gown, tiara and slippers in the dressing room, then go and defend Moonrose Castle. Build towers along two roads and stand near them to make them stronger.', 'There are 15 waves in three chapters, and the Mirror Witch is at the end. Play alone or with up to three friends.'],
    shots: ['Moonrose Castle at the end of two roads', 'Gowns in the Royal Dressing Room', 'A player standing among their towers', 'A sloth pet next to a tower'],
    facts: { Genre: 'Tower defense', Platforms: 'Roblox', Price: 'Free to play', Players: '1 to 4' },
    files: [['towers', 'A sloth pet and a tower'], ['castle', 'Moonrose Castle'], ['dressing-room', 'The Royal Dressing Room'], ['battle', 'Towers near the player'], ['two-roads', 'Towers along the road'], ['tiara', 'Casting a tiara']],
    videos: [['eBuiJLHe7yI', 'Princess Power Tower Defense trailer'], ['QTQx_aX1okU', 'Dress up, then defend the castle', 1], ['CFejivLveik', 'What would you wear into battle?', 1]]
  }
];

export const browser = [
  ['Polarized', 'https://polarized.planitnow.us', 'A party game. Write a statement that half the room will agree with. Everyone joins on their own phone.'],
  ['Split Decision', `${OLD}/splitdecision/`, 'A strategy game for exactly four players, two against two. Your side has to win, but only one of you wins the game.'],
  ['Hollywood', `${OLD}/Hollywood/`, 'Sign actors and directors and release movies on a $50 million budget. This is a demo, and the box office numbers are made up.']
];
