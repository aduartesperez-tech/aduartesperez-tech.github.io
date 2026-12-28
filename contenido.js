// Todo el texto del sitio vive aquí. Para cambiar algo, edita solo este archivo.
// Lo que quede vacío ("" o []) no aparece en la página.

const CONTENIDO = {
  nombre: "Eydrian",
  titular: "Programo bots, asistentes de IA y placas.",
  presentacion:
    "Soy Eydrian. Hago proyectos de electrónica y software, y aquí están los principales.",

  // Cada texto entre comillas es un párrafo.
  sobreMi: [
    "Me gusta probar, entender y construir tecnología. Combino programación, inteligencia artificial, infraestructura y seguridad, y me interesa tanto cómo funciona cada cosa por dentro como para qué sirve en la vida real.",
    "En inteligencia artificial ejecuto modelos en mi propio equipo y construyo sistemas que los combinan con voz, imágenes y otras aplicaciones.",
    "Mi objetivo es desarrollar tecnología, compartir lo que aprendo y acercar la IA a necesidades reales.",
  ],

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

  areas: [
    {
      nombre: "Inteligencia artificial",
      texto:
        "Modelos de lenguaje, también en ejecución local, procesamiento de texto, reconocimiento de voz y generación de imágenes.",
    },
    {
      nombre: "Ingeniería de software",
      texto: "Aplicaciones web, frontend y backend, integración de API y automatización.",
    },
    {
      nombre: "Ciberseguridad",
      texto:
        "Análisis de vulnerabilidades, reconocimiento de redes, evaluación de riesgos y auditorías técnicas.",
    },
    {
      nombre: "Infraestructura y servidores",
      texto: "Linux, virtualización, Docker, servicios web, redes privadas y despliegue de aplicaciones.",
    },
    {
      nombre: "Hardware",
      texto: "Ensamblaje, diagnóstico, mantenimiento y optimización de equipos.",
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
    {
      titulo: "Entiendo antes de adaptar",
      texto: "Voy a los fundamentos de una tecnología para poder cambiarla y aprovecharla mejor.",
    },
    {
      titulo: "Prefiero lo abierto y lo propio",
      texto:
        "Me inclino por el código abierto y por sistemas que corren en infraestructura propia, sin depender tanto de otras plataformas.",
    },
    {
      titulo: "Comparto lo que aprendo",
      texto: "Me interesa enseñar inteligencia artificial, programación y seguridad informática.",
    },
  ],

  // Llena los que quieras mostrar.
  contacto: {
    correo: "", // "nombre@correo.com"
    github: "https://github.com/aduartesperez-tech",
    linkedin: "", // "https://www.linkedin.com/in/usuario"
  },
};
