const path = require('path');
const starWarsService = require('../services/starwars.service');

// Buscar personajes
exports.searchPage = (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'search.html'));
};

// Listar o buscar personajes
exports.listOrSearchCharacters = (req, res) => {
  const { q } = req.query;

  if (q) {
    // Llamar al servicio que contiene la lógica de búsqueda y redirección
    const result = starWarsService.searchCharacters(q);

    if (result.redirectTo) {
      // Manejar la redirección HTTP
      return res.redirect(result.redirectTo);
    }

    const title = result.characters.length > 0
      ? `Resultados de la búsqueda para "${q}"`
      : `No se encontraron resultados para "${q}"`;

    res.render('list_characters', {
      characters: result.characters,
      title
    });
  } else {
    // Listar todos los personajes
    const characters = starWarsService.getAllCharacters();

    res.render('list_characters', {
      characters: characters,
      title: 'Todos los Personajes de Star Wars'
    });
  }
};

// Formulario para crear un nuevo personaje
exports.newCharacterForm = (req, res) => {
  res.render('new_character', { title: 'Crear Nuevo Personaje' });
};

// Crear un nuevo personaje
exports.createCharacter = (req, res) => {
  const newCharacter = starWarsService.createCharacter(req.body);

  if (!newCharacter) return res.status(400).send("Faltan campos obligatorios para crear el personaje.");

  // Redirigir al detalle del nuevo personaje
  res.redirect(`/starwars/${newCharacter.name}`);
};

// Página para mostrar los detalles de un personaje
exports.showCharacter = async (req, res) => {
  const name = decodeURIComponent(req.params.nombre);

  // Llamar al servicio para obtener el personaje y el detalle del planeta
  const details = await starWarsService.getCharacterDetails(name);

  if (!details) return res.status(404).render('error_404', { title: 'Personaje no encontrado' });


  // Mostrar los detalles del personaje y del planeta
  res.render('character_details', {
    character: details.character,
    homeworld: details.homeworld,
    title: details.character.name
  });
};

// Formulario para editar un personaje
exports.editCharacterForm = (req, res) => {
  const name = decodeURIComponent(req.params.nombre);
  // Función de utilidad del servicio para obtener datos simples
  const character = starWarsService.findCharacterByName(name);

  if (!character) return res.status(404).send(`Personaje "${name}" no encontrado para edición.`);

  res.render('edit_character', { character, title: `Editar ${name}` });
};

// Actualizar los campos 'height' y 'mass' de un personaje
exports.updateCharacter = (req, res) => {
  const name = decodeURIComponent(req.params.nombre);
  const { height, mass } = req.body;

  const updatedCharacter = starWarsService.updateCharacter(name, { height, mass });

  if (!updatedCharacter) return res.status(404).send(`Personaje "${name}" no encontrado para actualizar.`);

  res.redirect(`/starwars/${name}`);
};

// Eliminar un personaje
exports.deleteCharacter = (req, res) => {
  const name = decodeURIComponent(req.params.nombre);

  const wasDeleted = starWarsService.deleteCharacter(name);

  if (!wasDeleted) return res.status(404).send(`Personaje "${name}" no encontrado para eliminar.`);

  res.redirect('/starwars');
};
