// RENDER CHECKLIST

const displayShiny = document.querySelector(".actions__shiny")
const shinyCheck = document.querySelector("#shiny");
const sortBy = document.querySelector(".actions__sort");
const displayOpt = document.querySelector(".actions__display");
const checkList = document.querySelector(".checklist__list");

const renderChecklist = (pokedex) => {
  checkList.textContent = "";

  const shinyChecklist = shinyCheck.checked;

  pokedex.forEach((pokemon) => {
    const li = document.createElement("li");
    const boxContent = document.createElement("div");
    const boxImage = document.createElement("img");
    const boxTitle = document.createElement("div");
    const boxName = document.createElement("p");
    const boxNr = document.createElement("span");

    li.classList.add("list__item");
    boxContent.classList.add("box");
    boxImage.classList.add("box__image");
    boxTitle.classList.add("box__title");
    boxName.classList.add("title__text");
    boxNr.classList.add("box__nr");

    if (shinyChecklist) {
      boxImage.src = pokemon.shinyImgUrl;
      localStorage.setItem("shiny", shinyCheck.checked);
    } else {
      boxImage.src = pokemon.imgUrl;
      // localStorage.removeItem("shiny");
    };

    boxImage.alt = pokemon.name;
    boxName.textContent = pokemon.name;

    if (sortBy.value !== "lumidex") {
      boxNr.textContent = "#" + pokemon.natdexNr;
    } else {
      boxNr.textContent = "#" + pokemon.lumidexNr;
    }

    checkList.append(li);
    li.append(boxContent);
    boxContent.append(boxImage, boxTitle);
    boxTitle.append(boxName, boxNr);

    boxContent.addEventListener("click", () => {
      pokedexStore.addToPokedex(pokemon.id);
      boxImage.classList.toggle("box__image");
      boxImage.classList.toggle("box__image--active");
      renderPokedex();
    })
  });
}


// const registerPokemon = () => {
//   const registeredPokemon = [...pokedex];
//   const boxContent = document.querySelectorAll(".box");
//   const boxImage = document.querySelectorAll(".box__image")

//   boxContent.addEventListener("click", () => {
//     pokedexStore.addToPokedex(pokemon.id);
//     registeredPokemon.push({registered: true});
//     boxImage.classList.toggle("box__image");
//     boxImage.classList.toggle("box__image--active");

//     renderPokedex();
//   })
//   boxContent.addEventListener("dblclick", () => {
//     pokedexStore.removeFromPokedex(entry.pokemonId);

//     registeredPokemon.pop({registered: true});
//     boxImage.classList.toggle("box__image");
//     boxImage.classList.toggle("box__image--active");

//     renderPokedex();
//   });
//   return registeredPokemon;
// };

// FILTER, DISPLAY, SORT


const checklistDisplayAndSort = () => {
  let displayChecklist = [...pokedex];

  // if (displayOpt.value !== "All") {
  //   displayChecklist = displayChecklist.filter((pokemon) => pokemon.registered === true)
  // } 

  if (sortBy.value !== "lumidex") {
    displayChecklist.sort((a, b) => a.natdexNr.localeCompare(b.natdexNr))
  } 

  return displayChecklist;
};

const updateChecklist = () => {
  renderChecklist(checklistDisplayAndSort());
}

shinyCheck.addEventListener("click", updateChecklist);
displayOpt.addEventListener("change", updateChecklist);
sortBy.addEventListener("change", updateChecklist);

updateChecklist();

// const checked = JSON.parse(localStorage.getItem("shiny"));
//     document.getElementById("shiny").checked = checked;