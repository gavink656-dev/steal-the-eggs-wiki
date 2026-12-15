//navboxRenderer.js

function renderNavboxTable(navData, targetElementId) {
  const currentPage = window.location.pathname.split("/").pop().replace(".html", "").toLowerCase();
  const linkOverrideMap = {
    // Swords
    "Titanium Claymore": "weapons_titaniumClaymore.html",
    "Titanium Durendal": "weapons_titaniumDurendal.html",
    "Titanium Falchion": "weapons_titaniumFalchion.html",
    // Axes
    "Titanium War Axe": "weapons_titaniumWaraxe.html",
    // Polearms
    "Titanium Glaive": "weapons_titaniumGlaive.html",
  };

  const missingPages = [
    "weapons_TBD.html"
  ];



  let html = `
    <table style="width:80%; border-collapse:collapse; font-size:10px; margin:0 auto;">
      <tr>
        <th colspan="3" style="padding:8px; border:1px solid #444; text-align:center; background-color:yellow;">
          ${currentPage === "lists_titanium"
            ? `<span style="color:black; font-weight:bold;">${navData.title}</span>`
            : `<a href="lists_titanium.html" style="color:magenta; font-weight:bold; text-decoration:none;">${navData.title}</a>`
          }
        </th>
      </tr>
  `;

  navData.categories.forEach(category => {
    if (category.subcategories && category.subcategories.length > 0) {
      category.subcategories.forEach((subcat, index) => {
        html += `<tr>`;

        // First column with rowspan for the category name
        if (index === 0) {
          html += `<td rowspan="${category.subcategories.length}" style="width:15%; border:1px solid #444; padding:6px; background-color:#01bc3f;">
            ${category.name}
          </td>`;
        }

        // Second column: Subcategory name
        html += `<td style="width:15%; border:1px solid #444; padding:6px; background-color:#01bc3f;">
          ${subcat.name}
        </td>`;

        // Third column: Weapon links
        html += `<td style="width:70%; border:1px solid #444; padding:6px;">`;
        subcat.items.forEach((item, i) => {
          const filename = linkOverrideMap[item] || `lists_titanium_${item.replace(/\s+/g, '').replace(/[^\w\-]/g, '')}.html`;
          const linkText = item;

          const isMissing = missingPages.includes(filename);
            const linkHtml = filename.replace(".html", "").toLowerCase() === currentPage
              ? `<strong style="margin-right:6px;">${linkText}</strong>`
              : `<a href="${filename}" class="navbox-link${isMissing ? ' missing' : ''}" style="margin-right:6px;">${linkText}</a>`;


          html += linkHtml;

          // Add divider unless it's the last item
          if (i !== subcat.items.length - 1) {
            html += `<span style="margin:0 4px;">•</span>`;
          }
        });



        html += `</td></tr>`;
      });
    } else {
      // Category with no subcategories — colspan=2 merges first and second columns
      html += `<tr>
        <td colspan="2" style="width:30%; border:1px solid #444; padding:6px; background-color:#01bc3f;">
          ${category.name}
        </td>
        <td style="width:70%; border:1px solid #444; padding:6px;">`;
      category.items.forEach((item, i) => {
        const filename = linkOverrideMap[item] || `lists_titanium_${item.replace(/\s+/g, '').replace(/[^\w\-]/g, '')}.html`;
        const linkText = item;

        const isMissing = missingPages.includes(filename);
        const linkHtml = filename.replace(".html", "").toLowerCase() === currentPage
          ? `<strong style="margin-right:6px;">${linkText}</strong>`
          : `<a href="${filename}" class="navbox-link${isMissing ? ' missing' : ''}" style="margin-right:6px;">${linkText}</a>`;


        html += linkHtml;

        // Add divider unless it's the last item
        if (i !== category.items.length - 1) {
          html += `<span style="margin:0 4px;">•</span>`;
        }
      });

    }
  });

  html += `</table>`;
  document.getElementById(targetElementId).innerHTML = html;

}

