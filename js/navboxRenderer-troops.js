//navboxRenderer.js

function renderNavboxTable(navData, targetElementId) {
  const currentPage = window.location.pathname.split("/").pop().replace(".html", "").toLowerCase();
  const linkOverrideMap = {
    // Royal Piggies
    // Basic Troops
    "Falling Pig": "troops_fallingPig.html",
    "Grunt": "troops_grunt.html",
    "Large Grunt": "troops_gruntLarge.html",
    "Jumping Pig": "troops_jumpingPig.html",
    "Helmet Pig": "troops_helmetPig.html",
    // Desert Troops
    "Desert Swordsman": "troops_desertSwordsman.html",
    "Desert Gunner": "troops_desertGunner.html",
    "Desert Bruiser": "troops_desertBruiser.html", 
    // Reef troops
    "Recruit": "troops_recruit.html", 
    // Mountain troops
    "Mountain Swordsman": "troops_mountainSwordsman.html", 
    "Mountain Soldier": "troops_mountainSoldier.html", 
    // Capital Troops
    "King Pig Soldier": "troops_kpSoldier.html",
    "King Pig Swordsman": "troops_kpSwordsman.html",
    "King Pig Warrior": "troops_kpWarrior.html",
    "King Pig Gunner": "troops_kpGunner.html",
    "King Pig Archer": "troops_kpArcher.html",
    "King Pig Longbow Archer": "troops_kpLongbowArcher.html",
    "King Pig Air Swordsman": "troops_kpAirSwordsman.html",
    "King Pig Air Ranger": "troops_kpAirRanger.html",
    "Heavy King Pig Soldier": "troops_kpSoldierHeavy.html",
    "Heavy King Pig Gunner": "troops_kpGunnerHeavy.html",
    // Elite Forces
    "Elite King Pig Soldier": "weapons_sunngardPistol.html",
    // Brass Hogs
    // Army
    "Brass Hog Soldier": "weapons_adlerA110.html", 
    // Air Force
    "Brass Hog Air Ranger": "weapons_fireballLauncher.html"
  };

  const missingPages = [
    "weapons_m202A1FLASH.html",
    "weapons_compactRocketLauncher.html",
    "weapons_bhxClusterRocketLauncher.html",
    "weapons_fireballLauncher.html",
  ];



  let html = `
    <table style="width:80%; border-collapse:collapse; font-size:10px; margin:0 auto;">
      <tr>
        <th colspan="3" style="padding:8px; border:1px solid #444; text-align:center; background-color:yellow;">
          ${currentPage === "troops"
            ? `<span style="color:black; font-weight:bold;">${navData.title}</span>`
            : `<a href="troops.html" style="color:magenta; font-weight:bold; text-decoration:none;">${navData.title}</a>`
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
          const filename = linkOverrideMap[item] || `troops_${item.replace(/\s+/g, '').replace(/[^\w\-]/g, '')}.html`;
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
        const filename = linkOverrideMap[item] || `troops_${item.replace(/\s+/g, '').replace(/[^\w\-]/g, '')}.html`;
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

