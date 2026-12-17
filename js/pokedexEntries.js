const dexSearchInput = document.querySelector(".searchbar");
const dexFilter = document.querySelector(".type__filter");
const dexSortBy = document.querySelector(".pokedex__sort");
const dexCards = document.querySelector(".pokedex__cards");

const renderPokedex = () => {
  const dexEntries = pokedexStore.getPokedexDetails();
  dexCards.textContent = "";

  dexEntries.forEach((entry) => {
    const dexEntryItem = document.createElement("li");
    const dexCard = document.createElement("div");
    const dexInfo = document.createElement("div");
    const dexName = document.createElement("div");
    const entryName = document.createElement("p");
    const dexNr = document.createElement("div");
    const entryNr = document.createElement("p");
    const dexImageCont = document.createElement("div");
    const dexImage = document.createElement("img");
    const dexType = document.createElement("div");
    const dexTypeTitle = document.createElement("p");
    const dexTypeIcons = document.createElement("div");
    const clearButton = document.createElement("button");

    dexEntryItem.classList.add("pokedex__card");
    dexCard.classList.add("pokedex__card-content");
    dexInfo.classList.add("pokedex__info");
    dexName.classList.add("pokedex__name");
    entryName.classList.add("name__text");
    dexNr.classList.add("pokedex__number");
    entryNr.classList.add("number__text");
    dexImageCont.classList.add("pokedex__image-container");
    dexImage.classList.add("pokedex__image");
    dexType.classList.add("pokedex__type");
    dexTypeTitle.classList.add("type__title");
    dexTypeIcons.classList.add("type__icons");
    clearButton.classList.add("clear__button");

    clearButton.type = "button";
    clearButton.setAttribute("aria-label", `Remove ${entry.pokemon.name} from Pokédex.`)

    if (dexSortBy.value !== "lumiose-dex") {
      entryNr.textContent = "#" + entry.pokemon.natdexNr;
    } else {
      entryNr.textContent = "#" + entry.pokemon.lumidexNr;
    }

    dexImage.src = entry.pokemon.imgUrl;
    dexImage.alt = entry.pokemon.name;

    entryName.textContent = entry.pokemon.name;
    dexTypeTitle.textContent = "Type";
    clearButton.textContent = "X";

    dexCards.append(dexEntryItem);
    dexEntryItem.append(dexCard, clearButton);
    dexCard.append(dexInfo, dexImageCont, dexType);
    dexImageCont.append(dexImage);
    dexInfo.append(dexName, dexNr);
    dexName.append(entryName);
    dexNr.append(entryNr);
    dexType.append(dexTypeTitle, dexTypeIcons);

    clearButton.addEventListener("click", () => {
      pokedexStore.removeFromPokedex(entry.pokemonId);
      renderPokedex();
    })
  })
};

const clearAll = document.querySelector(".clear__all")

clearAll.addEventListener("click", () => {
  pokedexStore.clearPokedex();
  renderPokedex();
});

renderPokedex();

// const pokedexSortandFilter = () => {
//   const dexEntries = pokedexStore.getPokedexDetails();
//   let filteredPokedex = dexEntries;

//   if (dexFilter.value !== "All") {
//     filteredPokedex = filteredPokedex.filter((entry) => entry.pokemon.type === dexFilter.value);
//   }

//   switch (dexSortBy.value) {
//     case "name-a-z":
//       filteredPokedex.sort((a, b) => a.pokemon.name.localeCompare(b.name));
//       break;
//     case "name-z-a":
//       filteredPokedex.sort((a, b) => b.name.localeCompare(a.name));
//       break;
//     case "lumiose-dex":
//       filteredPokedex.sort((a, b) => a.lumidexNr.localeCompare(b.lumidexNr))
//       break;
//     case "national-dex":
//       filteredPokedex.sort((a, b) => a.natdexNr.localeCompare(b.natdexNr))
//       break;
//     default:
//       break;
//   }
//   return filteredPokedex;
// }

// const updatePokedex = () => {
//   renderPokedex(pokedexSortandFilter());
// }

// dexFilter.addEventListener("change", updatePokedex);
// dexSortBy.addEventListener("change", updatePokedex);

// updatePokedex();