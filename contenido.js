// Todo el texto del sitio vive aquí. Para cambiar algo, edita solo este archivo.
// Lo que quede vacío ("" o []) no aparece en la página.

const CONTENIDO = {
  nombre: "Eydrian",
  titular: "Programo bots, asistentes de IA y placas.",
  presentacion:
    "Soy Eydrian. Hago proyectos de electrónica y software, y aquí muestro algunos y cómo los resolví.",

  // Información más larga sobre ti. Cada texto entre comillas es un párrafo.
  sobreMi: [],

  proyectos: [
    {
      nombre: "Isabelle 5",
      tecnologias: ["Node.js", "OpenAI", "WhatsApp", "SQLite"],
      descripcion:
        "Una plataforma para crear bots de WhatsApp con IA desde un panel web, sin programar. Cada bot puede tomar pedidos, dar citas, leer comprobantes y enviar recordatorios.",
      reto: "La gente escribe varios mensajes seguidos, y el bot contestaba uno sin haber visto el anterior.",
      solucion:
        "Cada persona tiene su propia fila: sus mensajes se atienden en orden, mientras las demás conversaciones siguen en paralelo. El proyecto tiene 343 pruebas automáticas.",
      imagen: "", // por ejemplo "img/isabelle.jpg"
      enlace: "", // por ejemplo "https://github.com/usuario/proyecto"
    },
    {
      nombre: "Listener",
      tecnologias: ["Python", "FastAPI", "Whisper", "WebSocket"],
      descripcion:
        "Transcribe reuniones en vivo desde el navegador y procesa el audio en un servidor propio, sin enviarlo a la nube.",
      reto: "Whisper no está hecho para transcribir en vivo: repetir el mismo audio gasta procesador y hace parpadear el texto.",
      solucion:
        "Un detector de voz corta el audio en frases y cada una se transcribe una sola vez. Al terminar, un modelo más grande repasa toda la grabación para el acta final.",
      imagen: "",
      enlace: "",
    },
    {
      nombre: "Alice",
      tecnologias: ["Python", "LM Studio", "Whisper", "MediaPipe"],
      descripcion:
        "Un asistente de IA modular que corre en mi computadora, con voz, visión por cámara y memoria entre sesiones.",
      reto: "Quería agregar capacidades nuevas sin tener que cambiar el resto del sistema.",
      solucion:
        "Los módulos solo se comunican por eventos, y cada capacidad es una carpeta que Alice descubre al arrancar. Si el modelo de IA no está disponible, sigue respondiendo con los datos en crudo.",
      imagen: "",
      enlace: "",
    },
    {
      nombre: "Softia",
      tecnologias: ["Node.js", "Express", "MySQL", "OpenAI"],
      descripcion:
        "Un chat web con IA que tiene cuentas de usuario, varias conversaciones, respuestas en tiempo real y panel de administración.",
      reto: "El bot necesitaba información actual sin repetir la misma búsqueda una y otra vez.",
      solucion:
        "Le conecté un buscador web opcional y guardo cada resultado durante 24 horas.",
      imagen: "",
      enlace: "",
    },
    {
      nombre: "Lobby y Deployer",
      tecnologias: ["Node.js", "Linux", "systemd", "Tailscale"],
      descripcion:
        "Un panel para publicar proyectos en un servidor Linux: recibía un repositorio, lo instalaba y lo dejaba funcionando en una red privada. Ese servidor ya no está activo.",
      reto: "Instalar un servicio exige permisos de administrador, pero el código de cada proyecto no debía tenerlos.",
      solucion:
        "El instalador trabajaba aparte y solo aceptaba pedidos del propio servidor. Los proyectos corrían con un usuario sin privilegios.",
      imagen: "",
      enlace: "",
    },
    {
      nombre: "Melodía para buzzer",
      tecnologias: ["Arduino", "C++"],
      descripcion:
        "Un sketch que toca una melodía en un buzzer y se enciende o se apaga con un botón.",
      reto: "La primera versión usaba delay(), que detiene todo el programa entre una nota y otra.",
      solucion:
        "Pasé los tiempos a millis() para que la placa siga trabajando mientras suena, y añadí antirrebote al botón.",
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
    github: "https://github.com/aduartesperez-tech",
    linkedin: "", // "https://www.linkedin.com/in/usuario"
  },
};
