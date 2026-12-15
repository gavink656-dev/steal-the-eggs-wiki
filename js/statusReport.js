// js/statusReport.js

document.addEventListener("DOMContentLoaded", () => {
  const articleCountEl = document.getElementById("article-count");

  if (articleCountEl && typeof totalArticles === "number") {
    articleCountEl.textContent = totalArticles;
  }
});