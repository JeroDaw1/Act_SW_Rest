const express = require('express');
const router = express.Router();
const starWarsController = require('../controllers/starwars.controller');

// Rutas de Star Wars
router.get('/', starWarsController.searchPage);

// Listar o Buscar (si hay queryString)
router.get('/starwars', starWarsController.listOrSearchCharacters);

// Nuevo (Formulario)
router.get('/starwars/new', starWarsController.newCharacterForm);

// Crear (CRUD - Create)
router.post('/starwars', starWarsController.createCharacter);

// Mostrar detalle
router.get('/starwars/:nombre', starWarsController.showCharacter);

// Editar (Formulario)
router.get('/starwars/:nombre/edit', starWarsController.editCharacterForm);

// Actualizar (CRUD - Update) - Usa PATCH o PUT con method-override
router.patch('/starwars/:nombre', starWarsController.updateCharacter);

// Destruir (CRUD - Delete) - Usa DELETE con method-override
router.delete('/starwars/:nombre', starWarsController.deleteCharacter);

module.exports = router;
