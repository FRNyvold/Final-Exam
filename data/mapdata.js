const mapData = [
  { id: 1,  area: 'wild zone 01', imgUrl: './assets/images/map/wildZone01.png', spawns: ['Bunnelby', 'Fletchling', 'Mareep', 'Pidgey', 'Scatterbug', 'Weedle', 'Pichu'] },
  { id: 2, area: 'wild zone 02', imgUrl: './assets/images/map/wildZone02.png', spawns: ['Binacle', 'Budew', 'Magikarp', 'Patrat', 'Staryu', 'Kakuna'] },
  { id: 3, area: 'wild zone 03', imgUrl: './assets/images/map/wildZone03.png', spawns: ['Flabébé', 'Litleo', 'Pikachu', 'Skiddo', 'Espurr', 'Pancham', 'Fletchling'] },
  { id: 4, area: 'wild zone 04', imgUrl: './assets/images/map/wildZone04.png', spawns: ['Spinarak', 'Ekans', 'Patrat', 'Gastly', 'Spewpa', 'Honedge', 'Sableye'] },
  { id: 5, area: 'wild zone 05', imgUrl: './assets/images/map/wildZone05.png', spawns: ['Bellsprout', 'Bunnelby', 'Pidgey', 'Abra', 'Venipede', 'Electrike', 'Pidgeotto', 'Whirlipede'] },
  { id: 6, area: 'wild zone 06', imgUrl: './assets/images/map/wildZone06.png', spawns: ['Buneary', 'Houndour', 'Magikarp', 'Swablu', 'Binacle', 'Flaafy', 'Meditite', 'Houndoom', 'Pikachu'] },
  { id: 7, area: 'wild zone 07', imgUrl: './assets/images/map/wildZone07.png', spawns: ['Kakuna', 'Vanillite', 'Audino', 'Floette',  'Hippopotas', 'Roselia', 'Shuppet', 'Fletchinder'] },
  { id: 8, area: 'wild zone 08', imgUrl: './assets/images/map/wildZone08.png', spawns: ['Drilbur', 'Numel', 'Sandile', 'Gible', 'Machop', 'Krokorok', 'Camerupt'] },
  { id: 9, area: 'wild zone 09', imgUrl: './assets/images/map/wildZone09.png', spawns: ['Espurr', 'Fletchinder', 'Mawile', 'Carbink', 'Kadabra', 'Sableye', 'Manectric', 'Meowstic'] },
  { id: 10, area: 'wild zone 10', imgUrl: './assets/images/map/wildZone10.png', spawns: ['Bellsprout', 'Carvanha', 'Slowpoke', 'Watchog', 'Arbok', 'Staryu', 'Tynamo', 'Sharpedo'] },
  { id: 11, area: 'wild zone 11', imgUrl: './assets/images/map/wildZone11.png', spawns: ['Magikarp', 'Clauncher', 'Furfrou', 'Slowpoke', 'Gyarados', 'Inkay', 'Stunfisk', 'Clawitzer', 'Slowbro'] },
  { id: 12, area: 'wild zone 12', imgUrl: './assets/images/map/wildZone12.png', spawns: ['Bergmite', 'Delibird', 'Gogoat', 'Machop', 'Snorunt', 'Snover', 'Machoke', 'Vanillite', 'Abomasnow', 'Avalugg']},
  { id: 13, area: 'wild zone 13', imgUrl: './assets/images/map/wildZone13.png', spawns: ['Heracross', 'Phantump', 'Pinsir', 'Vivillon', 'Weepinbell', 'Scyther', 'Trevenant'] },
  { id: 14, area: 'wild zone 14', imgUrl: './assets/images/map/wildZone14.png', spawns: ['Aron', 'Drilbur', 'Emolga', 'Helioptile', 'Onix', 'Excadrill', 'Lairon'] },
  { id: 15, area: 'wild zone 15', imgUrl: './assets/images/map/wildZone15.png', spawns: ['Haunter', 'Larvitar', 'Shuppet', 'Whirlipede', 'Beedrill', 'Pumpkaboo', 'Scolipede', 'Banette', 'Gourgeist']},
  { id: 16, area: 'wild zone 16', imgUrl: './assets/images/map/wildZone16.png', spawns: ['Froakie', 'Flaaffy', 'Medicham', 'Barbaracle', 'Falinks', 'Starmie', 'Florges', 'Ampharos'] },
  { id: 17, area: 'wild zone 17', imgUrl: './assets/images/map/wildZone17.png', spawns: ['Chespin', 'Diggersby', 'Klefki', 'Pyroar', 'Lampent', 'Skarmory', 'Mawile'] },
  { id: 18, area: 'wild zone 18', imgUrl: './assets/images/map/wildZone18.png', spawns: ['Fennekin',  'Gastly', 'Bagon', 'Noibat', 'Swablu', 'Altaria', 'Noivern', 'Lopunny', 'Salamence'] },
  { id: 19, area: 'wild zone 19', imgUrl: './assets/images/map/wildZone19.png', spawns: ['Clefairy', 'Eevee', 'Furfrou', 'Cleffa', 'Drampa', 'Audino', 'Kangaskhan'] },
  { id: 20, area: 'wild zone 20', imgUrl: './assets/images/map/wildZone20.png', spawns: ['Bulbasaur', 'Charmander', 'Dragalge', 'Garbodor', 'Gardevoir', 'Roserade', 'Squirtle', 'Aggron', 'Chikorita', 'Hippowdon', 'Lucario', 'Malamar', 'Scrafty', 'Tepig', 'Totodile', 'Ariados', 'Carbink', 'Clefable', 'Dedenne', 'Delibird', 'Diggersby', 'Flareon', 'Froslass', 'Furfrou', 'Gengar', 'Glaceon', 'Gogoat', 'Gourgeist', 'Hawlucha', 'Heracross', 'Jolteon', 'Klefki', 'Krookodile', 'Leafeon', 'Medicham', 'Metagross', 'Noivern', 'Pinsir', 'Raichu', 'Sableye', 'Scolipede', 'Simipour', 'Simisage', 'Simisear', 'Skarmory', 'Starmie', 'Stunfisk', 'Sylveon', 'Talonflame', 'Vanilluxe', 'Vaporeon', 'Victreebel', 'Vivillon', 'Absol', 'Aegislash', 'Alakazam', 'Altaria', 'Barbaracle', 'Chandelure', 'Dragonite', 'Drampa', 'Eelektross', 'Falinks', 'Florges', 'Gallade', 'Garchomp', 'Goodra', 'Gyarados', 'Heliolisk', 'Kangaskhan', 'Machamp', 'Pangoro', 'Tyranitar'] }
];



// const wildZoneOne = [
//   'Bunnelby', 'Fletchling', 'Mareep', 'Pidgey', 'Scatterbug', 'Weedle', 'Pichu'
// ];

// const wildZoneTwo = [
//   'Binacle', 'Budew', 'Magikarp', 'Patrat', 'Staryu', 'Kakuna'
// ]

// const wildZoneThree = [
//   'Flabébé', 'Litleo', 'Pikachu', 'Skiddo', 'Espurr', 'Pancham', 'Fletchling'
// ]

// const wildZoneFour = [
//   'Spinarak', 'Ekans', 'Patrat', 'Gastly', 'Spewpa', 'Honedge', 'Sableye'
// ]

// const wildZoneFive = [
//   'Bellsprout', 'Bunnelby', 'Pidgey', 'Abra', 'Venipede', 'Electrike', 'Pidgeotto', 'Whirlipede'
// ]

// const wildzoneSix = [
//   'Buneary', 'Houndour', 'Magikarp', 'Swablu', 'Binacle', 'Flaafy', 'Meditite', 'Houndoom', 'Pikachu'
// ]

// const wildZoneSeven = [
//   'Kakuna', 'Vanillite', 'Audino', 'Floette',  'Hippopotas', 'Roselia', 'Shuppet', 'Fletchinder'
// ]

// const wildZoneEight = [
//   'Drilbur', 'Numel', 'Sandile', 'Gible', 'Machop', 'Krokorok', 'Camerupt'
// ]

// const wildZoneNine = [
//   'Espurr', 'Fletchinder', 'Mawile', 'Carbink', 'Kadabra', 'Sableye', 'Manectric', 'Meowstic'
// ]

// const wildZoneTen = [
//   'Bellsprout', 'Carvanha', 'Slowpoke', 'Watchog', 'Arbok', 'Staryu', 'Tynamo', 'Sharpedo'
// ]

// const wildZoneEleven = [
//   'Magikarp', 'Clauncher', 'Furfrou', 'Slowpoke', 'Gyarados', 'Inkay', 'Stunfisk', 'Clawitzer', 'Slowbro'
// ]

// const wildZoneTwelve = [
//   'Bergmite', 'Delibird', 'Gogoat', 'Machop', 'Snorunt', 'Snover', 'Machoke', 'Vanillite', 'Abomasnow', 'Avalugg'
// ]

// const wildZoneThirteen = [
//   'Heracross', 'Phantump', 'Pinsir', 'Vivillon', 'Weepinbell', 'Scyther', 'Trevenant'
// ]

// const wildZoneFourteen = [
//   'Aron', 'Drilbur', 'Emolga', 'Helioptile', 'Onix', 'Excadrill', 'Lairon'
// ]

// const wildZoneFifteen = [
//   'Haunter', 'Larvitar', 'Shuppet', 'Whirlipede', 'Beedrill', 'Pumpkaboo', 'Scolipede', 'Banette', 'Gourgeist'
// ]

// const wildZoneSixteen = [
//   'Froakie', 'Flaaffy', 'Medicham', 'Barbaracle', 'Falinks', 'Starmie', 'Florges', 'Ampharos'
// ]

// const wildZoneSeventeen = [
//   'Chespin', 'Diggersby', 'Klefki', 'Pyroar', 'Lampent', 'Skarmory', 'Mawile'
// ]

// const wildZoneEighteen = [
//   'Fennekin',  'Gastly', 'Bagon', 'Noibat', 'Swablu', 'Altaria', 'Noivern', 'Lopunny', 'Salamence'
// ]

// const wildZoneNineteen = [
//   'Clefairy', 'Eevee', 'Furfrou', 'Cleffa', 'Drampa', 'Audino', 'Kangaskhan'
// ]

// const wildZoneTwenty = [
//   'Bulbasaur', 'Charmander', 'Dragalge', 'Garbodor', 'Gardevoir', 'Roserade', 'Squirtle', 'Aggron', 'Chikorita', 'Hippowdon', 'Lucario', 'Malamar', 'Scrafty', 'Tepig', 'Totodile', 'Ariados', 'Carbink', 'Clefable', 'Dedenne', 'Delibird', 'Diggersby', 'Flareon', 'Froslass', 'Furfrou', 'Gengar', 'Glaceon', 'Gogoat', 'Gourgeist', 'Hawlucha', 'Heracross', 'Jolteon', 'Klefki', 'Krookodile', 'Leafeon', 'Medicham', 'Metagross', 'Noivern', 'Pinsir', 'Raichu', 'Sableye', 'Scolipede', 'Simipour', 'Simisage', 'Simisear', 'Skarmory', 'Starmie', 'Stunfisk', 'Sylveon', 'Talonflame', 'Vanilluxe', 'Vaporeon', 'Victreebel', 'Vivillon', 'Absol', 'Aegislash', 'Alakazam', 'Altaria', 'Barbaracle', 'Chandelure', 'Dragonite', 'Drampa', 'Eelektross', 'Falinks', 'Florges', 'Gallade', 'Garchomp', 'Goodra', 'Gyarados', 'Heliolisk', 'Kangaskhan', 'Machamp', 'Pangoro', 'Tyranitar'
// ]
