// Importación de módulos
const express = require('express');
const path = require('path');

const starWarsService = require('./services/starwars.service');
const starWarsRoutes = require('./routes/starwars.routes');

// Creación de la aplicación Express
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware y configuración de EJS
app.use(express.urlencoded({ extended: true }));
app.use(require('method-override')('_method'));
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));


// Rutas
app.use('/', starWarsRoutes);

// Control de rutas no encontradas
app.use((req, res) => {
    res.status(404).render('error_404', { title: 'Ruta perdida en el hiperespacio' });
});

// Iniciar servidor
app.listen(PORT, async () => {
  // Llamar a la función de carga desde el servicio
  await starWarsService.loadStarWarsData();

  console.log(`Servidor ejecutado en http://localhost:${PORT}`);
});
