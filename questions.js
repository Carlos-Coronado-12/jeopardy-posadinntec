// Banco de preguntas para JEOPARDY POSADINNTEC (5 categorías × 5 preguntas = 25 casillas)
// Valores: $100, $200, $300, $400, $500

const DEFAULT_GAME_DATA = {
  title: "JEOPARDY POSADINNTEC",
  subtitle: "Edición Posada 2026 🎄⚡",
  categories: [
    {
      id: "cine-musica",
      name: "Cine y Música",
      icon: "🎬",
      isChallenge: false,
      questions: [
        {
          value: 100,
          question: "¿Qué película navideña trata de un niño llamado Kevin que se queda solo en casa mientras su familia viaja a París?",
          answer: "Mi Pobre Angelito (Home Alone)"
        },
        {
          value: 200,
          question: "Completa la letra de este clásico de fiestas mexicanas: 'Y nos dieron las diez y las once, las doce y la una...'",
          answer: "'...y las dos y las tres' (Y nos dieron las diez - Joaquín Sabina)"
        },
        {
          value: 300,
          question: "¿Cómo se llama el personaje verde y gruñón que intenta robarse la Navidad en Villa Quién?",
          answer: "El Grinch"
        },
        {
          value: 400,
          question: "¿Qué cantante mexicano es conocido como 'El Sol' y tiene el disco navideño más famoso en español ('Navidades')?",
          answer: "Luis Miguel"
        },
        {
          value: 500,
          question: "¿Qué película animada de Pixar ganó el Óscar y cuenta la historia de Miguel viajando a la Tierra de los Muertos?",
          answer: "Coco (2017)"
        }
      ]
    },
    {
      id: "deportes",
      name: "Deportes",
      icon: "⚽",
      isChallenge: false,
      questions: [
        {
          value: 100,
          question: "¿Cuántos jugadores titulares de un mismo equipo hay en la cancha al iniciar un partido de fútbol?",
          answer: "11 jugadores"
        },
        {
          value: 200,
          question: "¿Cuál es el planeta más grande de nuestro Sistema Solar?",
          answer: "Júpiter"
        },
        {
          value: 300,
          question: "¿En qué ciudad de México se encuentra la famosa pirámide de Kukulkán (una de las 7 maravillas del mundo moderno)?",
          answer: "Chichén Itzá (Yucatán)"
        },
        {
          value: 400,
          question: "¿Qué país ha ganado más Copas del Mundo de la FIFA en toda la historia?",
          answer: "Brasil (5 títulos)"
        },
        {
          value: 500,
          question: "¿Cuál es el elemento químico cuyo símbolo en la tabla periódica es 'Au'?",
          answer: "Oro (del latín Aurum)"
        }
      ]
    },
    {
      id: "cultura-general",
      name: "Cultura General",
      icon: "🌎",
      isChallenge: false,
      questions: [
        {
          value: 100,
          question: "¿Cuál es el océano más grande del planeta Tierra?",
          answer: "El Océano Pacífico"
        },
        {
          value: 200,
          question: "¿Cuántas entidades federativas tiene México en total (estados + Ciudad de México)?",
          answer: "32 entidades (31 estados y la Ciudad de México)"
        },
        {
          value: 300,
          question: "¿Qué famoso artista del Renacimiento pintó 'La Mona Lisa' y 'La Última Cena'?",
          answer: "Leonardo da Vinci"
        },
        {
          value: 400,
          question: "¿En qué país nació la tradición del árbol de Navidad moderno?",
          answer: "Alemania"
        },
        {
          value: 500,
          question: "¿Cuál es el órgano más grande del cuerpo humano?",
          answer: "La piel"
        }
      ]
    },
    {
      id: "retos-expres",
      name: "Retos Exprés",
      icon: "🎭",
      isChallenge: true,
      questions: [
        {
          value: 100,
          question: "⚡ RETO RELÁMPAGO EN EQUIPO: Tienen 20 segundos para mencionar 8 marcas de autos diferentes, turnándose entre todos los integrantes del equipo sin repetir.",
          answer: "Ejemplos: Nissan, Toyota, VW, Chevrolet, Ford, Honda, Mazda, Kia, Hyundai, BMW, Audi, etc."
        },
        {
          value: 200,
          question: "🎶 TARAREA SIN LETRA: Un integrante pasa al frente y debe tararear una canción que escoja el otro equipo para que su equipo adivine en menos de 20 seg.",
          answer: "Se valida si el equipo dice la canción."
        },
        {
          value: 300,
          question: "🕺 MÍMICA EXPRESS: Un integrante actúa SIN HABLAR una escena que escoja el otro equipo (tiene 30 seg).",
          answer: "Se valida si el equipo dice la idea principal."
        },
        {
          value: 400,
          question: "🗣️ TRABALENGUAS AL VUELO: Un integrante del equipo debe decir un trabalenguas que ponga el otro equipo.",
          answer: "¡Juicio del público! Si lo dice fluido y sin trabarse, se llevan los $400."
        },
        {
          value: 500,
          question: "Di el nombre de al menos 10 trabajadores de Inttec.",
          answer: "Si los dice, se queda con los puntos."
        }
      ]
    },
    {
      id: "paneles-solares",
      name: "Paneles Solares",
      icon: "☀️",
      isChallenge: false,
      questions: [
        {
          value: 100,
          question: "¿Qué tipo de corriente eléctrica generan directamente los paneles solares antes de pasar por el inversor?",
          answer: "Corriente Directa (CD / DC)"
        },
        {
          value: 200,
          question: "¿Cuál es el equipo encargado de convertir la corriente directa de los paneles en corriente alterna para usarla en casa o negocio?",
          answer: "El inversor (o microinversor)"
        },
        {
          value: 300,
          question: "En México (hemisferio norte), ¿hacia qué punto cardinal se recomienda orientar los paneles solares para captar la mayor energía durante el año?",
          answer: "Hacia el Sur"
        },
        {
          value: 400,
          question: "Según el Manual de Cortes y Medidas de Inttec, ¿cada cuántos metros se recomienda colocar un punto de apoyo (pata) en la estructura?",
          answer: "Cada 2 metros"
        },
        {
          value: 500,
          question: "Según el Manual de Cortes y Medidas, menciona al menos 2 piezas o accesorios que se usan para armar y sujetar la estructura de los paneles.",
          answer: "Ejemplos válidos: Mid Clamp, End Clamp, L-Foot, Climber, Tilt, Riel Connector o Barrenanclas."
        }
      ]
    },
    {
      id: "la-empresa",
      name: "Vida en Inttec",
      icon: "🏢",
      isChallenge: false,
      questions: [
        {
          value: 100,
          question: "¿Quién es la persona del equipo que SIEMPRE llega primero?",
          answer: "Vale Daravisa"
        },
        {
          value: 200,
          question: "¿Cuál es la frase típica que más se escucha en la oficina o en el grupo de WhatsApp del trabajo?",
          answer: "¡Personalízala en el Editor con su frase interna favorita!"
        },
        {
          value: 300,
          question: "¿En qué año se fundó la empresa?",
          answer: "¡Agrega aquí el dato real de Inttec desde el Editor!"
        },
        {
          value: 400,
          question: "[EDITABLE] ¿Quién del equipo tiene la mejor excusa cuando llega tarde o siempre se le olvida algo en las instalaciones?",
          answer: "¡Pon aquí el nombre (con puro cariño de posada) en el Editor!"
        },
        {
          value: 500,
          question: "Menciona 3 compañeros presentes hoy y su comida o bebida favorita.",
          answer: "Verificación en vivo con los compañeros presentes."
        }
      ]
    }
  ],
  finalJeopardy: {
    category: "🎄 Gran Final: Posada y Cultura",
    question: "¿Qué representan tradicionalmente los 7 picos de una piñata mexicana clásica?",
    answer: "Los 7 pecados capitales (soberbia, avaricia, lujuria, ira, gula, envidia y pereza)."
  }
};
