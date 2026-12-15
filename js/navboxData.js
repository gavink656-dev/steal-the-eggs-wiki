// navboxData.js

const rangedWeapons = {
  title: "Ranged Weapons",
  categories: [
    {
      name: "Handguns",
      subcategories: [
        { name: "Pistols", 
          items: [
            "Beretta 92FS", 
            "Beretta Pico", 
            "Borchardt C-93",
            "Browning Hi Power",
            "Colt M1911",
            "Desert Eagle",
            "Fightlite SCR Raider",
            "FN Five-seven",
            "FN FNX",
            "Glock 17",
            "Glock 40",
            "Glock 50",
            "Gyrojet",
            "H&K USP 45",
            "H&K USP Elite 45",
            "Luger P08",
            "Norinco QSZ-92",
            "Protogun",
            "S&W 22 Victory",
            "SIG Sauer M17",
            "Staccato XL",
            "Sunngard Pistol",
            "Walther Models 1-9",
            "Walther PP",
            "Walther PPK"
          ] 
        },
        { name: "Machine Pistols", 
          items: [
            "BHX S-Type",
            "Glock 18",
            "Maxim 9",
            "Micro Uzi"
          ] 
        },
        { name: "Revolvers", 
          items: [
            "Alphapig's Gun", 
            "BHX Compact Revolver",
            "Blockbuster Pistol",
            "Colt M1861 Navy Revolver",
            "Colt Python",
            "Pfeifer-Zeliska 600 Nitro Express Revolver",
            "RSh-12 Assault Revolver",
            "S&W Model 500"
          ] 
        }
      ]
    },
    {
      name: "Submachine Guns",
      items: [
        "BHX T-9000",
        "FN P90", 
        "Thompson M1928", 
        "H&K MP5",
        "H&K UMP",
        "SIG Sauer MPX",
        "Uzi",
        "Walther MPL"
      ]
    },
    {
      name: "Shotguns",
      subcategories: [
        { name: "Manual", 
          items: [
            "Adler A-110",
            "BHX A-1337",
            "BHX D-Terminator",
            "Blunderbuss",
            "Browning A5",
            "Cobray Terminator",
            "Mossberg 500",
            "Norinco Type 97 Shotgun",
            "Punt Gun",
            "Remington Model 870",
            "Remington V3",
            "Serbu Super-Shorty",
            "Winchester Model 12",
            "Winchester Model 1887",
            "Winchester Model 1897",
            "Winchester Model 1901"
          ] 
        },
        { name: "Combat", 
          items: [
            "AA-12",
            "Armsel Striker",
            "Benelli M2",
            "BHX Auto Shotgun",
            "BHX Mag-Slug Shotgun",
            "Origin 12",
            "Remington Model 887 Nitromag",
            "SPAS 12",
            "SPAS 15",
            "USAS 12"
          ] 
        },
        { name: "Multi-Barrel", 
          items: [
            "DP-12",
            "DX-12 Punisher",
            "Winchester Liberator"
          ] 
        }
      ]
    },
    {
      name: "Rifles",
      subcategories: [
        { name: "Semi-Automatic Rifles", 
          items: [
            "Colt AR-15",
            "Walther WA 2000"
          ] 
        },
        { name: "Assault Rifles", 
          items: [
            "AK-47",
            "BHX Assault Rifle",
            "Colt Canada C7A1",
            "Colt M16",
            "FAMAS",
            "FN F2000",
            "FN SCAR",
            "H&K G36",
            "Steyr AUG"
          ] 
        },
        { name: "Battle Rifles", 
          items: [
            "FN FAL",
            "H&K G3A3",
            "M14",
            "Mk14 EBR"
          ] 
        },
        { name: "Carbines", 
          items: [
            "Colt M4A1",
            "H&K 416",
            "SIG Sauer M7"
          ] 
        },
        { name: "Sniper Rifles", 
          items: [
            "ArmaLite AR-1",
            "Barrett M107",
            "Mauser Kar98k",
            "PzB 39",
            "Serbu BFG-50A",
            "Winchester Model 1866"
          ] 
        },
        { name: "Other Rifles", 
          items: [
            "BHX Dart Gun",
            "Cybergun",
            "Savage Arms Model 24",
            "McMillan Brothers 700 Nitro Rimless Rifle",
            "William Christian Firearms 4 Bore Rifle"
          ] 
        }
      ]
    },
    {
      name: "Machine Guns",
      items: [
        "BHX Laser Machine Gun", 
        "BHX Minigun", 
        "Browning Machine Gun",
        "Lewis Gun",
        "M249 SAW",
        "M60",
        "MG 42",
        "MG 5"
      ]
    },
    {
      name: "Launchers",
      subcategories: [
        { name: "Grenade Launchers", 
          items: [
            "M202A1 FLASH"
          ] 
        },
        { name: "Rocket launchers", 
          items: [
            "BHX Cluster Rocket Launcher",
            "Compact Rocket Launcher",
            "FGM-148 Javelin",
            "FIM-92 Stinger",
            "RPG-7"
          ] 
        },
        { name: "Other", 
          items: [
            "Blaster Cannon",
            "Fireball Launcher"
          ] 
        }
      ]
    },
    // Add more categories...
  ]
};

const troops = {
  title: "Troops",
  categories: [
    {
      name: "Royal Piggies",
      subcategories: [
        { name: "Basic Troops", 
          items: [
            "Falling Pig",
            "Grunt",
            "Large Grunt",
            "Jumping Pig",
            "Helmet Pig"
          ] 
        },
        { name: "Desert Troops", 
          items: [
            "Desert Swordsman",
            "Desert Gunner",
            "Desert Bruiser"
          ] 
        },
        { name: "Reef Troops", 
          items: [
            "Recruit"
          ] 
        },
        { name: "Mountain Troops", 
          items: [
            "Mountain Swordsman",
            "Mountain Soldier"
          ] 
        },
        { name: "Capital Troops", 
          items: [
            "King Pig Soldier",
            "King Pig Swordsman",
            "King Pig Warrior",
            "King Pig Gunner",
            "King Pig Archer",
            "King Pig Longbow Archer",
            "King Pig Air Swordsman",
            "King Pig Air Ranger",
            "Heavy King Pig Soldier",
            "Heavy King Pig Gunner"
          ] 
        },
        { name: "Elite Forces", 
          items: [
            "Elite King Pig Soldier"
          ] 
        }
      ]
    },
    {
      name: "Brass Hogs",
      subcategories: [
        { name: "Army", 
          items: [
            "Soldier"
          ] 
        },
        { name: "Air Force", 
          items: [
            "Air Swordsman"
          ] 
        }
      ]
    }
  ]
};

const carbonSteelStuff = {
  title: "Carbon Steel",
  categories: [
    {
      name: "Knives",
      items: [
        "Carbon Steel Knife"
      ]
    },
    {
      name: "Swords",
      items: [
        "Carbon Steel Sword",
        "Kinetic Blade"
      ]
    },
    {
      name: "Axes",
      items: [
        "Brass Hog Hatchet"
      ]
    },
    {
      name: "Hammers",
      items: [
        "Brass Hog Sledge Hammer"
      ]
    },
    {
      name: "Clubs",
      items: [
        "Brass Hog Baton"
      ]
    },
    {
      name: "Improvised Weapons",
      items: [
        "Brass Hog Crowbar"
      ]
    }
  ]
};

const titaniumStuff = {
  title: "Titanium",
  categories: [
    {
      name: "Swords",
      items: [
        "Titanium Claymore",
        "Titanium Durendal",
        "Titanium Falchion"
      ]
    },
    {
      name: "Axes",
      items: [
        "Titanium War Axe"
      ]
    },
    {
      name: "Polearms",
      items: [
        "Titanium Glaive"
      ]
    }
  ]
};

const cobaltStoneStuff = {
  title: "Cobalt Stone",
  categories: [
    {
      name: "Knives",
      items: [
        "Cobalt Dagger"
      ]
    },
    {
      name: "Swords",
      items: [
        "Cobalt Cutlass"
      ]
    },
    {
      name: "Axes",
      items: [
        "Cobalt Axe"
      ]
    },
    {
      name: "Polearms",
      items: [
        "Cobalt Lance"
      ]
    }
  ]
};