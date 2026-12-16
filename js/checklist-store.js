const checkListStorageKey = "my-checklist";

const findPokemonById = (pokemonId) => {
  return pokedexStorageKey.find((pokemon) => pokemon.id === pokemonId) || null;
};

const getChecklist = () => {
  const storedChecklist = localStorage.getItem(checkListStorageKey);

  if (!storedChecklist) {
    return [];
  }

  const parsedChecklist = JSON.parse(storedChecklist);
  return Array.isArray(parsedChecklist) ? parsedChecklist : [];
}

const saveChecklist = (checklistSaved) => {
  localStorage.setItem(checkListStorageKey, JSON.stringify(checklistSaved));
};
