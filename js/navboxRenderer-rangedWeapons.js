//navboxRenderer.js

function renderNavboxTable(navData, targetElementId) {
  const currentPage = window.location.pathname.split("/").pop().replace(".html", "").toLowerCase();
  const linkOverrideMap = {
    // Handguns
    // Pistols
    "Beretta 92FS": "weapons_beretta92FS.html",
    "Beretta Pico": "weapons_berettaPico.html", 
    "Borchardt C-93": "weapons_borchardtC93.html",
    "Browning Hi Power": "weapons_browningHP.html",
    "Colt M1911": "weapons_coltM1911.html",
    "Desert Eagle": "weapons_deagle.html",
    "Fightlite SCR Raider": "weapons_fightliteSCR.html",
    "FN Five-seven": "weapons_fnFiveSeven.html",
    "FN FNX": "weapons_fnFNX.html",
    "Glock 17": "weapons_glock.html",
    "Glock 40": "weapons_glock.html",
    "Glock 50": "weapons_glock50.html",
    "Gyrojet": "weapons_gyrojet.html",
    "H&K USP 45": "weapons_h&kUSP.html",
    "H&K USP Elite 45": "weapons_h&kUSP.html",
    "Luger P08": "weapons_lugerP08.html",
    "Norinco QSZ-92": "weapons_norincoQSZ.html",
    "Protogun": "weapons_protogun.html",
    "RSh-12 Assault Revolver": "weapons_RSh-12AssaultRevolver.html",
    "S&W 22 Victory": "weapons_s&w22Victory.html",
    "SIG Sauer M17": "weapons_sigSauerM17.html",
    "Staccato XL": "weapons_staccatoXL.html",
    "Sunngard Pistol": "weapons_sunngardPistol.html",
    "Walther Models 1-9": "weapons_waltherModelSeries.html",
    "Walther PP": "weapons_waltherPP.html",
    "Walther PPK": "weapons_waltherPP.html",
    // Machine Pistols
    "BHX S-Type": "weapons_sunngardPistol.html",
    "Glock 18": "weapons_glock.html",
    "Maxim 9": "weapons_maxim9.html",
    "Micro Uzu": "weapons_microUzi.html",
    // Revolvers
    "Alphapig's Gun": "weapons_alphapigGun.html", 
    "BHX Compact Revolver": "weapons_bhxCompactRevolver.html",
    "Blockbuster Pistol": "weapons_blockbusterPistol.html",
    "Colt M1861 Navy Revolver": "weapons_coltM1861NavyRevolver.html",
    "Colt Python": "weapons_coltPython.html",
    "Pfeifer-Zeliska 600 Nitro Express Revolver": "weapons_zeliska600NitroExpressRevolver.html",
    "S&W Model 500": "weapons_s&wModel500.html",
    // Submachine Guns
    "BHX T-9000": "weapons_bhxT9000.html", 
    "FN P90": "weapons_fnP90.html", 
    "Thompson M1928": "weapons_thompson.html", 
    "H&K MP5": "weapons_h&kMP5.html",
    "H&K UMP": "weapons_h&kUMP.html",
    "SIG Sauer MPX": "weapons_sigSauerMPX.html",
    "Uzi": "weapons_uzi.html",
    "Walther MPL": "weapons_waltherMPL.html",
    // Shotguns
    // Manual
    "Adler A-110": "weapons_adlerA110.html", 
    "BHX A-1337": "weapons_bhxA1337.html", 
    "BHX D-Terminator": "weapons_cobrayTerminator.html", 
    "Blunderbuss": "weapons_blunderbuss.html", 
    "Browning A5": "weapons_browningA5.html", 
    "Cobray Terminator": "weapons_cobrayTerminator.html", 
    "Mossberg 500": "weapons_mossberg500.html",
    "Norinco Type 97 Shotgun": "weapons_norincoType97Shotgun.html",
    "Punt Gun": "weapons_puntGun.html",
    "Remington Model 870": "weapons_remingtonModel870.html",
    "Remington V3": "weapons_remingtonV3.html",
    "Winchester Model 12": "weapons_winchesterModel12.html",
    "Winchester Model 1887": "weapons_winchesterModel1887.html",
    "Winchester Model 1897": "weapons_winchesterModel1897.html",
    "Winchester Model 1901": "weapons_winchesterModel1901.html",
    // Combat
    "AA-12": "weapons_aa12.html", 
    "Armsel Striker": "weapons_armselStriker.html", 
    "Benelli M2": "weapons_benelliM2.html", 
    "BHX Auto Shotgun": "weapons_bhxAutoShotgun.html", 
    "BHX Mag-Slug Shotgun": "weapons_bhxMagSlug.html", 
    "Origin 12": "weapons_origin12.html", 
    "Remington Model 887 Nitromag": "weapons_remingtonModel887Nitromag.html", 
    "Serbu Super-Shorty": "weapons_serbuSuperShorty.html",
    "SPAS 12": "weapons_spas12.html", 
    "SPAS 15": "weapons_spas15.html", 
    "USAS 12": "weapons_usas12.html", 
    // Multi-Barrel
    "DP-12": "weapons_dp12.html", 
    "DX-12 Punisher": "weapons_dx12Punisher.html", 
    "Winchester Liberator": "weapons_winchesterLiberator.html", 
    // Rifles
    // Semi-Automatic Rifles
    "Colt AR-15": "weapons_coltAR-15.html", 
    "Walther WA 2000": "weapons_waltherWA2000.html",
    // Assault Rifles
    "AK-47": "weapons_ak47.html", 
    "BHX Assault Rifle": "weapons_bhxAssaultRifle.html", 
    "Colt Canada C7A1": "weapons_coltCanadaC7A1.html", 
    "Colt M16": "weapons_coltM16.html", 
    "FAMAS": "weapons_famas.html", 
    "FN F2000": "weapons_fnF2000.html", 
    "FN SCAR": "weapons_fnSCAR.html", 
    "H&K G36": "weapons_h&kG36.html", 
    "Steyr AUG": "weapons_steyrAUG.html", 
    // Battle Rifles
    "FN FAL": "weapons_fnFAL.html", 
    "H&K G3A3": "weapons_h&kG3A3.html", 
    "M14": "weapons_m14.html", 
    "Mk14 EBR": "weapons_mk14EBR.html", 
    // Carbines
    "Colt M4A1": "weapons_coltM4A1.html", 
    "H&K 416": "weapons_h&k416.html", 
    "SIG Sauer M7": "weapons_sigSauerM7.html", 
    // Sniper Rifles
    "ArmaLite AR-1": "weapons_armaLiteAR-1.html", 
    "Barrett M107": "weapons_barrettM107SniperRifle.html", 
    "Mauser Kar98k": "weapons_mauserKar98k.html",
    "PzB 39": "weapons_pzb39.html",
    "Serbu BFG-50A": "weapons_serbuBFG-50A.html", 
    "Winchester Model 1866": "", 
    // Other Rifles
    "BHX Dart Gun": "weapons_bhxDartGun.html", 
    "Cybergun": "weapons_cybergun.html", 
    "Savage Arms Model 24": "weapons_savageModel24.html",
    "McMillan Brothers 700 Nitro Rimless Rifle": "weapons_mcmillanBros700NitroRimlessRifle.html",
    "William Christian Firearms 4 Bore Rifle": "weapons_wcf4BoreRifle.html", 
    // Machine Guns
    "BHX Laser Machine Gun": "weapons_bhxLaserMachineGun.html", 
    "BHX Minigun": "weapons_bhxMinigun.html", 
    "Browning Machine Gun": "weapons_browningMachineGun.html",
    "Lewis Gun": "weapons_lewisGun.html",
    "M249 SAW": "weapons_m249SAW.html",
    "M60": "weapons_m60.html",
    "MG 42": "weapons_mg.html",
    "MG 5": "weapons_mg.html",
    // Launchers
    // Grenade Launchers
    "M202A1 FLASH": "weapons_m202A1FLASH.html",
    // Rocket Launchers
    "BHX Cluster Rocket Launcher": "weapons_bhxClusterRocketLauncher.html",
    "Compact Rocket Launcher": "weapons_compactRocketLauncher.html",
    "FGM-148 Javelin": "weapons_fgm148Javelin.html",
    "FIM-92 Stinger": "weapons_fim92Stinger.html",
    "RPG-7": "weapons_rpg7.html",
    // Other
    "Blaster Cannon": "weapons_blasterCannon.html",
    "Fireball Launcher": "weapons_fireballLauncher.html",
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
          ${currentPage === "weapons"
            ? `<span style="color:black; font-weight:bold;">${navData.title}</span>`
            : `<a href="weapons.html" style="color:magenta; font-weight:bold; text-decoration:none;">${navData.title}</a>`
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
          const filename = linkOverrideMap[item] || `weapons_${item.replace(/\s+/g, '').replace(/[^\w\-]/g, '')}.html`;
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
        const filename = linkOverrideMap[item] || `weapons_${item.replace(/\s+/g, '').replace(/[^\w\-]/g, '')}.html`;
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

