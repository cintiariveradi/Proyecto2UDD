class Encuesta {
  constructor() {
    this.preguntas = []; 
  }

  // Método para agregar una pregunta con sus opciones
  agregarPregunta(texto, opciones) { 
    this.preguntas.push({
      texto: texto,              
      opciones: opciones,         
      votos: Array(opciones.length).fill(0) // Lista de votos, todos en 0
    });
  }

  // Método para registrar un voto y mostrar resultados al instante
  votar(preguntaIndex, opcionIndex) { 
    const pregunta = this.preguntas[preguntaIndex]; 
    if (pregunta && pregunta.votos[opcionIndex] !== undefined) { 
      pregunta.votos[opcionIndex]++; // Incrementar el voto
      this.mostrarResultadosPregunta(preguntaIndex); // Mostrar resultados tras votar
    } else {
      console.log(" Voto inválido."); 
    }
  }

  // Mostrar resultados de una sola pregunta
  mostrarResultadosPregunta(index) { 
    const pregunta = this.preguntas[index]; 
    console.log(`\n Resultados de: ${pregunta.texto}`); 
    pregunta.opciones.forEach((opcion, i) => { 
      console.log(` - ${opcion}: ${pregunta.votos[i]} voto(s)`); 
    });
  }


  // Método principal para crear y ejecutar la encuesta
 iniciarEncuesta() {
  const cantidad = parseInt(prompt("¡Hola, Bienvenido/a a crear encuestas! ¿Cuántas preguntas desea crear? (mínimo 8)"));

  if (isNaN(cantidad) || cantidad < 8) {
    console.log("Debes ingresar al menos 8 preguntas.");
    return;
  }
// bucle para crear las preguntas
  for (let i = 0; i < cantidad; i++) { 
    const texto = prompt(`Pregunta ${i + 1}:`);
    const opciones = prompt("Escribe 3 opciones separadas por coma:")
      .split(",")
      .map(op => op.trim())
      .filter(op => op !== "");

    if (opciones.length !== 3) {
      console.log("Debes ingresar exactamente 3 opciones válidas.");
      i--;
      continue;
    }

    this.agregarPregunta(texto, opciones);
  }

// bucle para votar en cada pregunta
this.preguntas.forEach((pregunta, i) => {
  const respuesta = prompt(
    `\nPregunta ${i + 1}:\n${pregunta.texto}\nOpciones: ${pregunta.opciones.join(", ")}\nEscribe tu opción exacta:`
  ).trim();
  const opcionIndex = pregunta.opciones.indexOf(respuesta);
  this.votar(i, opcionIndex);
});

  console.log("\nEncuesta finalizada.");
}

}


// Ejecutar el programa
const encuesta = new Encuesta();
encuesta.iniciarEncuesta();
