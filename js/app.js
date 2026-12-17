// RENDER CHECKLIST

const displayShiny = document.querySelector(".actions__shiny")
const shinyCheck = document.querySelector("#shiny");
const sortBy = document.querySelector(".actions__sort");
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
      localStorage.removeItem("shiny");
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
      
      const isChecked = boxImage.classList.toggle("box__image--active");
      localStorage.setItem("checkbox", isChecked ? "active" : "inactive");

      renderPokedex();
    })
  });
}

// FILTER, DISPLAY, SORT
const checklistDisplayAndSort = () => {
  let displayChecklist = [...pokedex];

  if (sortBy.value !== "lumidex") {
    displayChecklist.sort((a, b) => a.natdexNr.localeCompare(b.natdexNr))
  } 

  return displayChecklist;
};

const updateChecklist = () => {
  renderChecklist(checklistDisplayAndSort());
}

shinyCheck.addEventListener("click", updateChecklist);
sortBy.addEventListener("change", updateChecklist);

updateChecklist(renderChecklist);

const checked = JSON.parse(localStorage.getItem("shiny"));
document.getElementById("shiny").checked = checked;

const checkbox = JSON.parse(localStorage.getItem("checkbox"));
if (checkbox === "active") {
  boxImage.classList.add("box__image--active");
}
