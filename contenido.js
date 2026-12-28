// Todo el texto del sitio vive aquí. Para cambiar algo, edita solo este archivo.
// Lo que quede vacío ("" o []) no aparece en la página.

const CONTENIDO = {
  nombre: "Eydrian",
  titular: "Programo placas, juegos y herramientas de IA.",
  presentacion:
    "Soy Eydrian. Hago proyectos personales de electrónica y software, y aquí muestro algunos y cómo los resolví.",

  // Información más larga sobre ti. Cada texto entre comillas es un párrafo.
  sobreMi: [],

  proyectos: [
    {
      nombre: "Melodía para buzzer",
      tecnologias: ["Arduino", "C++"],
      descripcion:
        "Un sketch que toca una melodía en un buzzer y se enciende o se apaga con un botón.",
      reto: "La primera versión usaba delay(), que detiene todo el programa entre una nota y otra.",
      solucion:
        "Pasé los tiempos a millis() para que la placa siga trabajando mientras suena, y añadí antirrebote al botón.",
      imagen: "", // por ejemplo "img/buzzer.jpg"
      enlace: "", // por ejemplo "https://github.com/usuario/buzzer"
    },
    {
      nombre: "Selector de países en Roblox",
      tecnologias: ["Roblox Studio", "Lua"],
      descripcion:
        "Un hub donde cada jugador elige un país en pantalla y aparece en el lugar que le toca.",
      reto: "Los jugadores no siempre aparecían o se teletransportaban al lugar correcto.",
      solucion:
        "Separé el trabajo: la interfaz corre en el cliente con LocalScripts y la aparición la controlan scripts del servidor.",
      imagen: "",
      enlace: "",
    },
    {
      nombre: "Entorno local de IA",
      tecnologias: ["OpenClaw", "Claude CLI", "Windows", "Linux"],
      descripcion:
        "Una configuración para trabajar con modelos de IA desde mi propia computadora, en Windows y en Linux.",
      reto: "En Windows, el programa no encontraba el ejecutable de Claude y fallaba con spawn claude ENOENT.",
      solucion:
        "La causa era la extensión: Windows necesita .cmd en lo que se instala con npm. Definí la ruta exacta para cada modelo.",
      imagen: "",
      enlace: "",
    },
  ],

  comoTrabajo: [
    {
      titulo: "No reinvento el agua tibia",
      texto:
        "Si ya existe una herramienta que resuelve bien el problema, la uso y dedico el tiempo a lo que falta.",
    },
    {
      titulo: "Empiezo por una base que funcione",
      texto: "Prefiero tener algo sencillo en marcha y mejorarlo con el tiempo.",
    },
    {
      titulo: "Busco la causa del error",
      texto: "Quiero saber por qué falló, para arreglarlo una sola vez.",
    },
  ],

  // Llena los que quieras mostrar.
  contacto: {
    correo: "", // "nombre@correo.com"
    github: "", // "https://github.com/usuario"
    linkedin: "", // "https://www.linkedin.com/in/usuario"
  },
};
