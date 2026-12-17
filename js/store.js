const pokedexStorageKey = "my-pokedex";

const findPokemonById = (pokemonId) => {
  return pokedex.find((pokemon) => pokemon.id === pokemonId) || null;
};

const getPokedex = () => {
  const storedPokedex = localStorage.getItem(pokedexStorageKey);

  if (!storedPokedex) {
    return [];
  }

  const parsedPokedex = JSON.parse(storedPokedex);
  return Array.isArray(parsedPokedex) ? parsedPokedex : [];
};

const savePokedex = (pokedexEntries) => {
  localStorage.setItem(pokedexStorageKey, JSON.stringify(pokedexEntries));
};

const addToPokedex = (pokemonId) => {
  if (!findPokemonById(pokemonId)) {
    return;
  }

  const pokedexEntries = getPokedex();
  const existingEntry = pokedexEntries.find((entry) => entry.pokemonId === pokemonId);

  if (existingEntry) {
    alert ("Pokemon already registered in Pokédex.")
  } else {
    pokedexEntries.push({pokemonId});
  };

  savePokedex(pokedexEntries);
};

const removeFromPokedex = (pokemonId) => {
  const pokedexEntries = getPokedex().filter((entry) => entry.pokemonId !== pokemonId);
  savePokedex(pokedexEntries);
};

const clearPokedex = () => {
  savePokedex([]);
};

const getPokedexDetails = () => {
  return getPokedex()
    .map((entry) => {
      const pokemon = findPokemonById(entry.pokemonId);

      if (!pokemon) {
        return null;
      }

      return {
        ...entry,
        pokemon
      }
    })
    .filter(Boolean);
};

const pokedexStore = {
  findPokemonById,
  getPokedex,
  savePokedex,
  addToPokedex,
  removeFromPokedex,
  clearPokedex,
  getPokedexDetails
}

