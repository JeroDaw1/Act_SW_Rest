const fs = require('fs/promises');
const path = require('path');
const homeworldService = require('./homeworld.service');

// Ubicación del archivo JSON
const JSON_FILE = path.join(__dirname, '..', 'Models', 'starwars.json');
let starWarsData = [];

// Obtener todos los personajes
function getAllCharacters() {
  return starWarsData;
}

// Buscar personajes por consulta, con redirección si solo hay uno
function searchCharacters(query) {
  const queryLower = query.toLowerCase();
  const filteredCharacters = starWarsData.filter(char =>
    char.name.toLowerCase().includes(queryLower)
  );

  let redirectTo = null;
  if (filteredCharacters.length === 1) {
    // Si solo hay un personaje encontrado, redirigir al detalle
    redirectTo = `/starwars/${filteredCharacters[0].name}`;
  }

  return {
    characters: filteredCharacters,
    redirectTo: redirectTo
  };
}

// Buscar un personaje por nombre y obtener los detalles del planeta
async function getCharacterDetails(name) {
  const character = starWarsData.find(char => char.name === name);

  if (!character) return null;

  // Llamar al servicio externo
  const homeworld = await homeworldService.getHomeworldDetails(character.homeworld);

  return {
    character,
    homeworld
  };
}

// Crear y añadir un nuevo personaje
function createCharacter(characterData) {
  const { name, height, mass, photo, homeworld_url } = characterData;

  // Validación básica
  if (!name || !height || !mass || !photo) return null;

  const newCharacter = {
    name,
    height,
    mass,
    photo,
    homeworld: homeworld_url || null,
  };

  starWarsData.push(newCharacter);

  return newCharacter;
}

// Actualizar los campos 'height' y 'mass' de un personaje por nombre
function updateCharacter(name, updateData) {
  const index = starWarsData.findIndex(char => char.name === name);

  if (index === -1) return null;

  starWarsData[index].height = updateData.height;
  starWarsData[index].mass = updateData.mass;

  return starWarsData[index];
}

// Eliminar un personaje por nombre
function deleteCharacter(name) {
  const initialLength = starWarsData.length;
  starWarsData = starWarsData.filter(char => char.name !== name);
  return starWarsData.length !== initialLength;
}

// Lógica de Carga: carga el JSON y añade el campo 'photo'
async function loadStarWarsData() {
  try {
    console.log('Cargando y modificando datos...');

    const data = await fs.readFile(JSON_FILE, 'utf-8');
    const characters = JSON.parse(data);

    starWarsData = characters.map(char => {
      const nameBase = char.name.split(' ')[0];

      char.photo = `images/${nameBase}.jpg`;

      return char;
    });

    console.log(`Datos de ${starWarsData.length} personajes cargados y listos.`);
  } catch (error) {
    console.error("Error al cargar o modificar el JSON:", error.message);

    starWarsData = [];
  }
}

module.exports = {
  loadStarWarsData,
  getAllCharacters,
  searchCharacters,
  getCharacterDetails,
  createCharacter,
  updateCharacter,
  deleteCharacter,
  findCharacterByName: (name) => starWarsData.find(char => char.name === name)
};
