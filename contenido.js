// Todo el texto del sitio vive aquí. Para cambiar algo, edita solo este archivo.
// Lo que quede vacío ("" o []) no aparece en la página.

const CONTENIDO = {
  nombre: "Eydrian",
  titular: "Programo bots, asistentes de IA y placas.",
  presentacion:
    "Soy Eydrian. Hago proyectos de electrónica y software, y aquí están los principales.",

  // Información más larga sobre ti. Cada texto entre comillas es un párrafo.
  sobreMi: [],

  // Cada proyecto también acepta: reto, solucion, imagen ("img/foto.jpg") y enlace ("https://...").
  proyectos: [
    {
      nombre: "Isabelle 5",
      tecnologias: ["Node.js", "OpenAI", "WhatsApp", "SQLite"],
      descripcion:
        "Una plataforma para crear bots de WhatsApp con IA desde un panel web, sin programar. Cada bot puede tomar pedidos, dar citas, leer comprobantes y enviar recordatorios.",
    },
    {
      nombre: "Listener",
      tecnologias: ["Python", "FastAPI", "Whisper", "WebSocket"],
      descripcion:
        "Un sistema que transcribe reuniones en vivo desde el navegador y prepara un acta al terminar. El audio se procesa en un equipo propio, sin enviarlo a la nube.",
    },
    {
      nombre: "Alice",
      tecnologias: ["Python", "Whisper", "MediaPipe", "SQLite"],
      descripcion:
        "Un asistente de IA modular con voz, visión por cámara y memoria. Puede usar herramientas de la computadora y pide permiso antes de hacer algo delicado.",
    },
    {
      nombre: "Softia",
      tecnologias: ["Node.js", "Express", "MySQL", "OpenAI"],
      descripcion:
        "Un chat web con IA que tiene cuentas de usuario, varias conversaciones, respuestas en tiempo real y panel de administración.",
    },
    {
      nombre: "Lobby y Deployer",
      tecnologias: ["Node.js", "Linux", "systemd", "Tailscale"],
      descripcion:
        "Un panel para publicar proyectos en un servidor Linux. Recibe un repositorio, lo instala y lo deja funcionando en una red privada.",
    },
    {
      nombre: "Melodía para buzzer",
      tecnologias: ["Arduino", "C++"],
      descripcion:
        "Un sketch que toca una melodía en un buzzer y se enciende o se apaga con un botón, sin detener el resto del programa.",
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
    github: "https://github.com/aduartesperez-tech",
    linkedin: "", // "https://www.linkedin.com/in/usuario"
  },
};
