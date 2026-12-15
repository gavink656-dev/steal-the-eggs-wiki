//navboxRenderer.js

function renderNavboxTable(navData, targetElementId) {
  const currentPage = window.location.pathname.split("/").pop().replace(".html", "").toLowerCase();
  const linkOverrideMap = {
    // Knives
    "Carbon Steel Knife": "weapons_carbonSteelKnife.html",
    // Swords
    "Carbon Steel Sword": "weapons_carbonSteelSword.html",
    "Kinetic Blade": "weapons_kineticBlade.html",
    // Axes
    "Brass Hog Hatchet": "weapons_brassHogHatchet.html",
    // Hammers
    "Brass Hog Sledge Hammer": "weapons_brassHogSledgeHammer.html",
    // Clubs
    "Brass Hog Baton": "weapons_brassHogBaton.html",
    // Improvised Weapons
    "Brass Hog Crowbar": "weapons_brassHogCrowbar.html",
  };

  const missingPages = [
    "weapons_m202A1FLASH.html"
  ];



  let html = `
    <table style="width:80%; border-collapse:collapse; font-size:10px; margin:0 auto;">
      <tr>
        <th colspan="3" style="padding:8px; border:1px solid #444; text-align:center; background-color:yellow;">
          ${currentPage === "lists_carbonSteel"
            ? `<span style="color:black; font-weight:bold;">${navData.title}</span>`
            : `<a href="lists_carbonSteel.html" style="color:magenta; font-weight:bold; text-decoration:none;">${navData.title}</a>`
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
          const filename = linkOverrideMap[item] || `lists_carbonSteel_${item.replace(/\s+/g, '').replace(/[^\w\-]/g, '')}.html`;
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
        const filename = linkOverrideMap[item] || `lists_carbonSteel_${item.replace(/\s+/g, '').replace(/[^\w\-]/g, '')}.html`;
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

