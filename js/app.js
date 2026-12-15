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
    } else {
      boxImage.src = pokemon.imgUrl;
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

// checkList.addEventListener("click", function(event) {
//   if (event.target.tagName === "li" ) {
//     event.target.classList.toggle("checked");
//   }
// });

// FILTER, DISPLAY, SORT


const checklistDisplayAndSort = () => {
  let displayChecklist = [...pokedex]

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

// CHECKLIST ADD

// const checkBox = document.querySelectorAll(".box__image")

// checkBox.addEventListener("click", () => {
//  document.querySelector(".box__image").style.filter = 'none';
// })