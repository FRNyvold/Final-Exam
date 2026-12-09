// RENDER CHECKLIST

const shinyCheck = document.querySelector("#shiny");
const sortBy = document.querySelector(".actions__sort");
const displayOpt = document.querySelector(".actions__display");
const checkList = document.querySelector(".checklist__list");

const renderChecklist = (pokedex) => {
  checkList.textContent = "";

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

    boxImage.src = pokemon.imgUrl;
    boxImage.alt = pokemon.name;

    boxName.textContent = pokemon.name;
    boxNr.textContent = pokemon.lumidexNr;

    checkList.append(li);
    li.append(boxContent);
    boxContent.append(boxImage, boxTitle);
    boxTitle.append(boxName, boxNr);

    shinyCheck.addEventListener("check", () =>{
      boxImage.src = pokemon.shinyImgUrl;
      renderChecklist();
    })
  });
}