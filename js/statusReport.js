// js/statusReport.js

document.addEventListener("DOMContentLoaded", () => {
  const articleCountEl = document.getElementById("article-count");
  const imageCountEl = document.getElementById("image-count");

  if (articleCountEl && typeof totalArticles === "number") {
    articleCountEl.textContent = totalArticles;
  }

  if (imageCountEl && typeof totalImages === "number") {
    imageCountEl.textContent = totalImages;
  }
});
