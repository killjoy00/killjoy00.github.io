// The one place to change when the site moves to a new domain.
export const ROOT = 'gamingforward.planitnow.us';
export const NAME = 'Gaming Forward';
export const EMAIL = 'gamingforwardllc@gmail.com';
export const YOUTUBE = 'https://www.youtube.com/@GamingForwardLLC';
export const YOUTUBE_ID = 'UCDon7DiR19PjstfvKWdhVmA';

const OLD = 'https://killjoy00.github.io';

// Each game is served at https://<slug>.<ROOT>/
// `ios` and `android` add the store buttons and `roblox` adds the Roblox button. `robloxLink` is the game's Roblox Share Link (launch data web_home),
// which counts visits from this site. Without one, the button opens the game's normal Roblox page. `also` links a game's phone and Roblox versions.
// Videos are in videos.json, which updates itself from YouTube.
// Copy follows docs/PACK-ONE-WRITING-GUIDELINES.md in mtg-ev-analyzer: say what the player does, skip the pitch.
export const games = [
  {
    slug: 'poplegends', key: 'pop', name: 'Pop Legends', kind: 'bubble shooter', ios: 6843517985, android: 'com.rsm.poplegends',
    play: 'The Tide Kraken Guardian under a row of bubbles, with the aim line bouncing off the wall',
    line: 'A bubble shooter with heroes and boss fights. You pick an upgrade after each stage.',
    body: ['Choose a hero, clear stages and pick an upgrade after each one. At the end you fight a Guardian, and each one needs a different kind of shot.', 'There are eight heroes, five worlds and ten Guardians. There’s also a daily challenge, and an endless mode called Popocalypse. It works offline and doesn’t need an account.'],
    shots: ['A board with a dotted line showing where the next shot will bounce', 'A fight with the Tide Kraken Guardian', 'Choosing one of three upgrades', 'The world list'],
    terms: true,
    facts: { Genre: 'Bubble shooter', Platforms: 'iPhone, iPad and Android', Price: 'Free to download', 'On the App Store since': 'December 22, 2026', 'App Store age rating': '9+' },
    files: [['gameplay', 'Lining up a shot'], ['guardian', 'The Tide Kraken Guardian'], ['upgrades', 'Choosing an upgrade'], ['heroes', 'The heroes'], ['worlds', 'The worlds'], ['popocalypse', 'Popocalypse, the endless mode'], ['forge', 'Upgrades between runs']]
  },
  {
    slug: 'starrun', key: 'star', name: 'Star/Run', kind: 'space shooter', ios: 6834231994, android: 'com.rsm.starrun',
    play: 'A ship surrounded by enemy shots in the Void Citadel',
    line: 'A space shooter where the ship flies and fires for you. You time the abilities and pick the upgrades.',
    body: ['Your ship steers and shoots by itself. You choose when to use its abilities, and which upgrade to take each time you level up.', 'Pick from six ships and six pilots, then try to get through four worlds with a boss in each. The Cores you earn buy permanent upgrades for the next run.'],
    shots: ['A wave of enemies in the Void Citadel', 'A boss charging a beam', 'Choosing one of three upgrades', 'Choosing a ship'],
    also: 'starrunroblox',
    facts: { Genre: 'Space shooter', Platforms: 'iPhone and Android', Price: 'Free to download', 'On the App Store since': 'December 20, 2026', 'App Store age rating': '12+' },
    files: [['void-citadel', 'The Void Citadel'], ['boss', 'A boss charging a beam'], ['ion-storm', 'The Ion Storm'], ['upgrades', 'Choosing an upgrade'], ['ships', 'The ships'], ['hangar', 'The Hangar']]
  },
  {
    slug: 'eztrivia', key: 'ez', name: 'EZ Trivia', kind: 'daily trivia', ios: 6804526553, android: 'com.rsm.eztrivia', quiz: true, daily: true,
    play: 'A question asking which country the Belgian flag belongs to',
    line: 'Ten questions a day, and everyone gets the same ten.',
    body: ['Play the Daily Challenge, or pick a category and a difficulty and play as many rounds as you like.', 'You can send a friend a link to a round. They get the same ten questions in the same order, and you compare scores.'],
    shots: ['The home screen, with the Daily Challenge, Quick Play and Friend Challenge', 'An answered question with a short explanation', 'A score of ten out of ten'],
    also: 'eztriviashowdown',
    facts: { Genre: 'Trivia', Platforms: 'iPhone, iPad and Android', Price: 'Free to download', 'On the App Store since': 'August 28, 2026', 'App Store age rating': '12+' },
    files: [['home', 'The home screen'], ['question', 'A question'], ['answer', 'An answer and its explanation'], ['flag-question', 'A flag question'], ['score', 'A perfect score'], ['dark-mode', 'Dark mode']]
  },
  {
    slug: 'tictactoe', key: 'ttt', name: 'Ultimate Tic/Tac/Toe', kind: 'nine-board tic tac toe', ios: 6835609349, android: 'com.killjoy00.ultttt',
    play: 'Six of the nine boards, with the one you have to play in outlined',
    line: 'Tic tac toe on nine boards. The square you pick decides which board your opponent plays next.',
    body: ['The square you pick decides which board your opponent plays next. Win a small board to claim it, and win three in a row to take the game.', 'Play against the computer on Easy, Medium or Hard, or pass one phone back and forth. You can also play online. iPhone and iPad use Game Center. On Android, find an opponent or send a friend an invitation code.'],
    shots: ['A game in progress, with the next board outlined', 'The first lesson of the tutorial', 'The stats screen'],
    terms: true, choices: true, readyKit: true,
    facts: { Genre: 'Strategy', Platforms: 'iPhone, iPad and Android', Price: 'Free to download', 'On the App Store since': 'December 3, 2026', 'App Store age rating': '4+' },
    files: [['game', 'A game in progress'], ['new-game', 'Starting a game'], ['tutorial', 'The tutorial'], ['stats', 'Stats'], ['settings', 'Settings']]
  },
  {
    slug: 'goldrush', key: 'gold', name: 'Gold Rush Prospecting', kind: 'two-player card game', ios: 6802886860, android: 'com.killjoy00.goldrush',
    play: 'Seven cards split into two piles',
    line: 'A two-player card game. One player splits seven cards into two piles, and the other picks a pile.',
    body: ['When you split the cards, you turn one face down. Your opponent has to choose without knowing what it is.', 'Each player has six scoring cards, so the same pile can be worth a lot to you and very little to them. Play a friend online, pass one phone, or play against the computer.'],
    shots: ['A pack of scoring cards', 'Splitting seven cards into two piles', 'Choosing between two piles, one with a hidden card'],
    facts: { Genre: 'Card game', Platforms: 'iPhone, iPad and Android', Price: 'Free to download', 'On the App Store since': 'September 1, 2026', 'App Store age rating': '4+' },
    files: [['home', 'The home screen'], ['split', 'Splitting seven cards'], ['choose', 'Choosing a pile'], ['draft', 'Drafting scoring cards'], ['scoring-cards', 'The scoring cards'], ['rules', 'The rules']]
  },
  {
    slug: 'orbrush', key: 'orb', name: 'Orb Rush', kind: 'arena game', roblox: 130425295935465, robloxLink: 'https://www.roblox.com/join/6xixb',
    line: 'Collect orbs and get them to the bank before the 90 seconds run out.',
    body: ['Run around the arena picking up orbs, then carry them to the bank. Orbs only score once you bank them, so a full bag is worth nothing when time runs out.', 'There are six arenas and six modes. You play against other players and robots, on a computer or a phone.'],
    shots: ['Players collecting orbs around the bank in Lost Temple', 'Players collecting orbs around the bank in Sky Circuit'],
    facts: { Genre: 'Arena game', Platforms: 'Roblox', Price: 'Free to play', Players: 'Up to 15 in a server' },
    files: [['trailer-lost-temple', 'Lost Temple, from the trailer'], ['trailer-sky-circuit', 'Sky Circuit, from the trailer'], ['gameplay', 'Orbs around the bank'], ['art-neon-stadium', 'Neon Stadium artwork'], ['art-sky-circuit', 'Sky Circuit artwork'], ['art-lost-temple', 'Lost Temple artwork'], ['art-reactor-core', 'Reactor Core artwork']]
  },
  {
    slug: 'princesspower', key: 'princess', name: 'Princess Power Tower Defense', kind: 'tower defense game', roblox: 121951768917956, robloxLink: 'https://www.roblox.com/join/xj1lw',
    line: 'A tower defense game where your outfit powers up the towers near you.',
    body: ['Pick a gown, tiara, slippers and hairstyle, then go and defend Moonrose Castle. There are 12 towers to build along two roads, and they get stronger when you stand near them.', 'There are 15 waves, and the Mirror Witch is at the end. If you win, you can keep going in Endless Night until the castle gate falls. Play alone or with up to three friends.', 'You can earn pets that follow you and add a small power. Between battles, dress up to a theme and walk the runway in the Fashion Show.'],
    shots: ['Moonrose Castle, with towers along two roads', 'Gowns in the Royal Dressing Room', 'A crowd of foes on the road beside a Kitty Archer tower', 'A baby dragon pet in the Royal Dressing Room', 'Walking the runway in the Fashion Show', 'A battle at night in Endless Night'],
    facts: { Genre: 'Tower defense', Platforms: 'Roblox', Price: 'Free to play', Players: '1 to 4' },
    files: [['princess', 'The princess at Moonrose Castle'], ['castle', 'Moonrose Castle'], ['dressing-room', 'The Royal Dressing Room'], ['battle', 'A battle beside a tower'], ['two-roads', 'Towers along the road'], ['tiara', 'Casting a tiara'], ['pet', 'A baby dragon pet'], ['fashion-show', 'The Fashion Show'], ['endless-night', 'Endless Night']]
  },
  {
    slug: 'starrunroblox', key: 'rstar', name: 'Star/Run on Roblox', kind: 'space shooter', roblox: 94083437446941, robloxLink: 'https://www.roblox.com/join/9zegq', also: 'starrun',
    line: 'The Roblox version of Star/Run, with a mode where two to four players fly together.',
    body: ['Your ship flies and shoots by itself. You choose when to use its abilities, and which upgrade to take each time you level up.', 'There are seven ships and four worlds with a boss in each, then an endless mode. In Convoy, two to four players share one fight. There’s also a daily run that’s the same for everyone.'],
    shots: ['A ship blocking the Storm Carrier’s beam with its shield', 'A ship firing at the Crucible Engine and its escorts', 'Choosing one of three upgrades', 'A shielded ship facing a wave of enemies in the Debris Belt', 'The Void Regent charging a beam', 'A ship lifting off from the Starport'],
    facts: { Genre: 'Space shooter', Platforms: 'Roblox', Price: 'Free to play', Players: 'Alone, or 2 to 4 in Convoy' },
    files: [['storm-carrier', 'The Storm Carrier'], ['crucible-engine', 'The Crucible Engine'], ['upgrades', 'Choosing an upgrade'], ['debris-belt', 'The Debris Belt'], ['void-regent', 'The Void Regent'], ['starport', 'The Starport']]
  },
  {
    slug: 'eztriviashowdown', key: 'show', name: 'EZ Trivia: Showdown', kind: 'trivia game show', roblox: 104059448588974, also: 'eztrivia',
    line: 'A trivia game show where you answer by running to the right platform.',
    body: ['Every question has four answers, and each one has its own platform. Get to the one you think is right before the timer runs out.', 'You can play Classic, Team Showdown, Survival with three lives, or Rapid Fire with five quick questions. If nobody else is around, you play against robots. There are over 5,000 questions in 23 categories.'],
    shots: ['Artwork of robots on four answer platforms', 'Artwork of the red and blue teams in Team Showdown', 'Artwork of Survival, where each player has three lives', 'Artwork of Showtime Studio, with its arcade and prizes'],
    facts: { Genre: 'Trivia', Platforms: 'Roblox', Price: 'Free to play', Players: 'Alone against robots, or with others' },
    files: [['art-answer-platforms', 'Answer platforms, artwork'], ['art-team-showdown', 'Team Showdown, artwork'], ['art-survival', 'Survival, artwork'], ['art-showtime-studio', 'Showtime Studio, artwork'], ['art-rapid-fire', 'Rapid Fire, artwork']]
  },
  {
    slug: 'deeptrouble', key: 'deep', name: 'Under Pressure: Deep Trouble', kind: 'diving game', roblox: 111700655370661,
    line: 'Stay in the submarine for more points, or escape before the hull bursts.',
    body: ['As the submarine goes down, everyone secretly picks Stay or Escape. The deeper you are when you escape, the more points you get. If the hull bursts while you’re still inside, you get nothing for that dive.', 'A match is six dives, and the highest total wins. Play with friends, or practice alone with bots. You play as an animal, and you can unlock outfits and escape pods.'],
    shots: ['Artwork of three animals in a yellow submarine, choosing to escape or stay', 'Artwork of submarines at Dive Club Harbor', 'Artwork of three animals in their escape pods'],
    facts: { Genre: 'Party game', Platforms: 'Roblox', Price: 'Free to play', Players: 'Alone with bots, or with others' },
    files: [['art-submarine', 'The submarine, artwork'], ['art-harbor', 'Dive Club Harbor, artwork'], ['art-escape-pods', 'Escape pods, artwork']]
  }
];

export const browser = [
  ['Polarized', 'https://polarized.planitnow.us', 'A party game. Write a statement that half the room will agree with. Everyone joins on their own phone.'],
  ['Split Decision', `${OLD}/splitdecision/`, 'A strategy game for exactly four players, two against two. Your side has to win, but only one of you wins the game.'],
  ['Hollywood', `${OLD}/Hollywood/`, 'Sign actors and directors and release movies on a $50 million budget. This is a demo, and the box office numbers are made up.']
];
