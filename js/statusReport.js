// js/statusReport.js

document.addEventListener("DOMContentLoaded", async () => {
  const articleCountEl = document.getElementById("article-count");
  const imageCountEl = document.getElementById("image-count");
  const watcherCountEl = document.getElementById("watcher-count");

  if (articleCountEl && typeof totalArticles === "number") {
    articleCountEl.textContent = totalArticles;
  }

  if (imageCountEl && typeof totalImages === "number") {
    imageCountEl.textContent = totalImages;
  }

  if (watcherCountEl && typeof fetchRepoWatcherCount === "function") {
    const watchers = await fetchRepoWatcherCount(1);
    watcherCountEl.textContent = watchers;
  }
});
