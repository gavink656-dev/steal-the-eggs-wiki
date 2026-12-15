// js/wikiTotals.js

// 1. ARTICLES
const wikiArticleLists = {
  ammo: [],
  characters: [],
  games: [],
  troops: [],
  weapons: []
};

const wikiArticleCategoryTotals = {
  ammo: wikiArticleLists.ammo.length,
  characters: wikiArticleLists.characters.length,
  games: wikiArticleLists.games.length,
  troops: wikiArticleLists.troops.length,
  weapons: wikiArticleLists.weapons.length
};

const totalArticles = Object.values(wikiArticleCategoryTotals).reduce(
  (sum, count) => sum + count,
  0
);

// 2. IMAGES
const wikiImageLists = {
  ammo: [],
  characters: ["character_kingPig-face.png"],
  thumbnails: [],
  troops: [],
  weapons: []
};

const wikiImageCategoryTotals = {
  ammo: wikiImageLists.ammo.length,
  characters: wikiImageLists.characters.length,
  thumbnails: wikiImageLists.thumbnails.length,
  troops: wikiImageLists.troops.length,
  weapons: wikiImageLists.weapons.length
};

const totalImages = Object.values(wikiImageCategoryTotals).reduce(
  (sum, count) => sum + count,
  0
);
