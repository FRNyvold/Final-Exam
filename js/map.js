const dayFilter = document.querySelector("#daytime");
const weatherFilter = document.querySelector("#weather");
const mapFilter = document.querySelector(".filter__items");
const mapZones = document.querySelector(".map__zones");

const renderFilter = (pokedex) => {
  mapFilter.textContent = "";

  pokedex
    .filter((pokemon) => pokemon.spawn)
    .forEach((pokemon) => {
    const li = document.createElement("li");
    const itemImg = document.createElement("img");
    const itemName = document.createElement("p");

    li.classList.add("map__item");
    itemImg.classList.add("item__image");
    itemName.classList.add("item__name");

    itemImg.src = pokemon.imgUrl;
    itemImg.alt = pokemon.name;

    itemName.textContent = "#" + pokemon.lumidexNr;

    mapFilter.append(li);
    li.append(itemImg, itemName);

    // li.addEventListener("click", () => {
    //   if (mapData.includes(pokemon.name)) {
    //     zoneItem.style.display = "block"
    //   }
    // })
  });
}

// const renderMapAreas = (mapData) => {

//   mapData.forEach((zone) => {
//     const zoneItem = document.createElement("li");
//     const zoneImg = document.createElement("img");

//     zoneItem.classList.add(".zone__item");
//     zoneItem.style.display = "none";
//     zoneImg.classList.add(".zone__image");

//     zoneImg.src = zone.imgUrl;
//     zoneImg.alt = zone.area;

//     mapZones.append(zoneItem);
//     zoneItem.append(zoneImg);
//   });
// }
// renderMapAreas();

//FILTER SORT

const filterWeatherAndTime = () => {
  let filteredItems = [...pokedex];

  if (weatherFilter.value !== "All") {
    filteredItems = filteredItems.filter((pokemon) => pokemon.weather === weatherFilter.value);
  }

  if (dayFilter.value !== "Any") {
    filteredItems = filteredItems.filter((pokemon) => pokemon.time === dayFilter.value);
  }

  return filteredItems;
};

const updateFilter = () => {
  renderFilter(filterWeatherAndTime());
};

weatherFilter.addEventListener("change", updateFilter);
dayFilter.addEventListener("change", updateFilter);

updateFilter();