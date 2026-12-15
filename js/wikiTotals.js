// js/wikiTotals.js

const wikiArticleLists = {
  ammo: [],
  characters: [],
  games: [],
  troops: [],
  weapons: []
};

// Individual category totals
const wikiCategoryTotals = {
  ammo: wikiArticleLists.ammo.length,
  characters: wikiArticleLists.characters.length,
  games: wikiArticleLists.games.length,
  troops: wikiArticleLists.troops.length,
  weapons: wikiArticleLists.weapons.length
};

// Combined total of all category lists
const totalArticles = Object.values(wikiCategoryTotals).reduce(
  (sum, count) => sum + count,
  0
);