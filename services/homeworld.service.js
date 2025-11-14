async function getHomeworldDetails(url) {
  if (!url) return null;

  try {
    const response = await fetch(url);

    if (!response.ok) throw new Error(`Error al llamar a la API externa: ${response.statusText}`);

    const planet = await response.json();

    return {
      name: planet.name,
      rotation_period: planet.rotation_period,
      orbital_period: planet.orbital_period
    };
  } catch (error) {
    // En caso de error en la llamada externa
    console.warn(`Advertencia: Falló la obtención de datos de homeworld: ${error.message}`);

    return {
      error: "No se pudieron cargar los datos del planeta (API Externa Fallida)"
    };
  }
}

module.exports = { getHomeworldDetails };
