// js/wikiTotals.js

// 1. ARTICLES
const wikiArticleLists = {
  ammo: [],
  characters: ["characters_kingPig",
              "characters_p1"],
  games: ["games_ste1.html"],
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
  characters: ["character_kingPigEmotional-laserShoot",
              "character_kingPig-face.png",
              "character_kingPig-idle",
              "character_p1-idle"],
  thumbnails: ["ste1-goldRush.png",
              "ste1-thumbnail.png"],
  troops: [],
  weapons: ["weapon_blockbusterPistol.png",
            "weapon_bomb.png",
            "weapon_bulletproofShield.png",
            "weapon_cudgel.png",
            "weapon_directionalAttack-diagonal",
            "weapon_directionalAttack-down",
            "weapon_quickAttack",
            "weapon_dynamite.png",
            "weapon_fnFAL.png",
            "weapon_fnP90(PorkChopCustom).png",
            "weapon_ironBattleAxe.png",
            "weapon_ironBroadsword.png",
            "weapon_ironShield.png",
            "weapon_ironShortsword.png",
            "weapon_ironPitchfork.png",
            "weapon_metalPipe.png",
            "weapon_steyrAUG.png",
            "weapon_stoneHammer.png",
            "weapon_woodenBat.png"],
  other: ["perk_aggressive-Relentless",
          "perk_healing-GetALife",
          "perk_healing-LastStand,"
          "perk_passive-ToughGuy,"
          "projectile_fireball,"
          "rank_pi_k-king_of_piggy_island"
]
};

const wikiImageCategoryTotals = {
  ammo: wikiImageLists.ammo.length,
  characters: wikiImageLists.characters.length,
  thumbnails: wikiImageLists.thumbnails.length,
  troops: wikiImageLists.troops.length,
  weapons: wikiImageLists.weapons.length,
  other: wikiImageLists.other.length
};

const totalImages = Object.values(wikiImageCategoryTotals).reduce(
  (sum, count) => sum + count,
  0
);

// 3. GITHUB REPO WATCHERS (cached per browser tab session)
const WIKI_REPO_API = "https://api.github.com/repos/gavink656-dev/steal-the-eggs-wiki";
const WATCHER_CACHE_KEY = "steal_the_eggs_watchers";

async function fetchRepoWatcherCount(fallbackCount = 1) {
  const cached = sessionStorage.getItem(WATCHER_CACHE_KEY);
  if (cached !== null) {
    const parsed = Number(cached);
    return Number.isFinite(parsed) ? parsed : fallbackCount;
  }

  try {
    const response = await fetch(WIKI_REPO_API);
    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`);
    }

    const repoData = await response.json();
    const watchers =
      typeof repoData.subscribers_count === "number"
        ? repoData.subscribers_count
        : fallbackCount;

    sessionStorage.setItem(WATCHER_CACHE_KEY, String(watchers));
    return watchers;
  } catch (error) {
    return fallbackCount;
  }
}
