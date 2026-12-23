export interface Game {
  id: string;
  title: string;
  tagline: string;
  players: string;
}

// Titles and artwork (public/games/<id>.svg) come from github.com/knive35/squarehold.
export const games: Game[] = [
  { id: "squarehold", title: "Squarehold", tagline: "Claim the land. Build the biggest square.", players: "2 to 6 players" },
  { id: "gomoku", title: "Gomoku", tagline: "Five in a row wins.", players: "2 players" },
  { id: "hexrecall", title: "Hexrecall", tagline: "Memorize the hive. Race to the sum.", players: "2 to 6 players" },
  { id: "morris", title: "Nine Men's Morris", tagline: "Line up three. Take a piece.", players: "2 players" },
  { id: "twentyorone", title: "Twenty or One", tagline: "Build an equation. Bet high or low.", players: "2 to 6 players" },
  { id: "hangman", title: "Hangman Duel", tagline: "Hide a word. Crack theirs first.", players: "2 players" },
  { id: "fleetfall", title: "Fleetfall", tagline: "Hide your fleet. Hunt theirs.", players: "2 players" },
  { id: "driftlands", title: "Driftlands", tagline: "Settle the shore. Trade your way to ten.", players: "2 to 4 players" },
  { id: "nightheist", title: "Night Heist", tagline: "Steal the city blind. Trust no badge.", players: "3 to 14 players" },
  { id: "cornerstone", title: "Cornerstone", tagline: "Touch corners. Claim the garden.", players: "2 to 4 players" },
  { id: "fivefold", title: "Fivefold", tagline: "Play a card. Claim a space. Make five.", players: "2 to 12 players" },
  { id: "ninegrid", title: "Ninegrid", tagline: "Three in a row, nine boards deep.", players: "2 (or 1 vs bot) players" },
  { id: "hedgerun", title: "Hedgerun", tagline: "Race across the garden. Hedge in your rivals.", players: "2 to 4 players" },
  { id: "veiledpeak", title: "Veiled Peak", tagline: "Race to the summit. The rules are hidden in the clouds.", players: "2 to 8 players" },
  { id: "lastgrain", title: "Last Grain", tagline: "Hold on longer than everyone else. Spend less than anyone.", players: "2 to 8 players" },
  { id: "calledshot", title: "Called Shot", tagline: "Name the hand. Shoot it down.", players: "2 to 6 players" },
  { id: "omendice", title: "Omen Dice", tagline: "Cast three. Foretell your fate.", players: "2 to 6 players" },
  { id: "drystone", title: "Drystone", tagline: "Walk the field. Wall your pasture.", players: "2 to 4 players" },
  { id: "shardcall", title: "Shardcall", tagline: "Call the colours. Doubt the liar.", players: "2 to 8 players" },
  { id: "sumstone", title: "Sumstone", tagline: "Three stones. One number.", players: "1 to 6 players" },
  { id: "fangflock", title: "Fang & Flock", tagline: "Four tigers. Twenty goats. Hem them in or hunt them down.", players: "2 players" },
  { id: "glimpse", title: "Glimpse", tagline: "Sixteen cards. One look.", players: "2 to 8 players" },
  { id: "horses", title: "25 Horses", tagline: "Find the 3 fastest in as few races as you can.", players: "Solo puzzle" },
  { id: "pancakes", title: "Pancake Flip", tagline: "Sort the stack with a spatula and nothing else.", players: "Solo puzzle" },
  { id: "coins", title: "Twelve Coins", tagline: "One coin is fake. You get three weighings.", players: "Solo puzzle" },
  { id: "jugs", title: "Water Jugs", tagline: "No markings, no measuring cup. Just pour.", players: "Solo puzzle" },
  { id: "queens", title: "Eight Queens", tagline: "Eight queens, one board, no attacks.", players: "Solo puzzle" },
  { id: "shikaku", title: "Shikaku", tagline: "Stitch the grid into rectangles, one number each.", players: "Solo puzzle" },
];
