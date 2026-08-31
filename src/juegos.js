function formatearJuego(juego, index) {
  const estado = juego.disponible ? "Disponible" : "No disponible";
  return `${index + 1}. ${juego.titulo}\n   Editorial y año: ${juego.editorial} - ${juego.anio}\n   Participantes: ${juego.jugadoresMin} a ${juego.jugadoresMax}\n   Categorias: ${juego.categorias.join(", ")}\n   Estado: ${estado}`;
}

function crearInforme(juegos) {
  const lineas = juegos.map((juego, index) => formatearJuego(juego, index));
  return `CATÁLOGO DE JUEGOS DE MESA\n===========================\nCantidad de juegos: ${juegos.length}\n\n${lineas.join("\n\n")}\n`;
}

module.exports = { crearInforme };