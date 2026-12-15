// js/headerText.js
document.addEventListener("DOMContentLoaded", function () {
    const headerElement = document.querySelector("header");
    
    if (headerElement) {
        headerElement.innerHTML = `
            <div class="header-flex-container">
                <div class="header-left">
                    <h3>
                        Steal the Eggs Wiki | 
                        <a href="wiki_homepage.html">Homepage</a> | 
                        <a href="content.html">Content</a>
                    </h3>
                </div>

                <div class="header-right">
                    <div class="search-box">
                        <input type="text" id="wikiSearch" placeholder="Search..." onkeyup="searchWiki()">
                        <ul id="searchResults"></ul>
                    </div>
                </div>
            </div>
        `;
    }
});

function searchWiki() {
    let input = document.getElementById('wikiSearch').value.toLowerCase();
    let resultsList = document.getElementById('searchResults');
    resultsList.innerHTML = ''; // Clear previous results

    if (input.length < 2) return; // Don't search until 2 characters are typed

    // Filter the index (assuming wiki_index.js is loaded)
    let filtered = wikiPages.filter(page => 
        page.name.toLowerCase().includes(input) || 
        page.cat.toLowerCase().includes(input)
    );

    filtered.forEach(page => {
        let li = document.createElement('li');
        li.innerHTML = `<a href="${page.url}">${page.name}</a>`;
        resultsList.appendChild(li);
    });
}