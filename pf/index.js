// Función para crear una pregunta
const crearPregunta = (texto, opciones) => ({
texto,
opciones,
  votos: opciones.map(() => 0), // Inicializa votos en 0 para cada opción
});

// Función para crear la encuesta
const crearEncuesta = (preguntas) => preguntas;

// Función para votar y mostrar resultados al instante
const votarYMostrar = (pregunta, index) => {
const respuesta = prompt(
    `\nPregunta ${index + 1}:\n${pregunta.texto}\nOpciones: ${pregunta.opciones.join(", ")}\nEscribe tu opción exacta:`
).trim();

const i = pregunta.opciones.indexOf(respuesta);

if (i !== -1) {
    pregunta.votos[i]++;
    mostrarResultados(pregunta);
} else {
    console.log("Opción inválida. No se registró el voto.");
}
};

// Función para mostrar resultados de una pregunta
const mostrarResultados = (pregunta) => {
console.log(`\nResultados de: ${pregunta.texto}`);
pregunta.opciones.forEach((opcion, i) => {
    console.log(`- ${opcion}: ${pregunta.votos[i]} voto(s)`);
});
};

// Función principal para ejecutar el programa
const ejecutarEncuesta = () => {
const cantidad = parseInt(prompt("¡Hola, Bienvenido/a a crear encuestas! ¿Cuántas preguntas desea crear? (mínimo 8)"));

if (isNaN(cantidad) || cantidad < 8) {
    console.log("Debes ingresar al menos 8 preguntas.");
    return;
}
// bucle para crear las preguntas
const preguntas = Array.from({ length: cantidad }, (_, i) => {
    const texto = prompt(`Pregunta ${i + 1}:`);
    const opciones = prompt("Escribe 3 opciones separadas por coma:")
    .split(",") 
    .map(op => op.trim())
    .filter(op => op !== "");

    if (opciones.length !== 3) {
    console.log("Debes ingresar exactamente 3 opciones.");
    return null;
    }

    return crearPregunta(texto, opciones);
}).filter(Boolean);
// Verificar si todas las preguntas fueron creadas correctamente
if (preguntas.length < cantidad) {
    console.log("Encuesta incompleta. Intenta de nuevo.");
    return;
}
// Crear la encuesta
const encuesta = crearEncuesta(preguntas);
console.log("\nEncuesta creada. Comencemos a votar.");

encuesta.forEach((pregunta, index) => votarYMostrar(pregunta, index));

console.log("\nEncuesta finalizada. Gracias por participar.");
};

// Ejecutar
ejecutarEncuesta();

