// Banco de preguntas definitivo para JEOPARDY POSADINNTEC (6 categorías × 5 preguntas = 30 casillas)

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
          question: "¿A qué ciudad viaja la familia en Mi Pobre Angelito 1?",
          answer: "París"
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
          question: "¿Quién canta la canción All I Want for Christmas Is You?",
          answer: "Mariah Carey"
        },
        {
          value: 500,
          question: "En Los Simpson, ¿cómo se llama el perro que adoptan en el primer episodio navideño de la serie?",
          answer: "Ayudante de Santa"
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
          question: "¿En qué deporte se utiliza el término home run (jonrón)?",
          answer: "Baseball"
        },
        {
          value: 300,
          question: "¿Cuántos puntos vale un touchdown en el fútbol americano antes del punto extra?",
          answer: "6 puntos"
        },
        {
          value: 400,
          question: "¿Qué piloto ostenta el récord histórico de más victorias en Grandes Premios de Fórmula 1?",
          answer: "Lewis Hamilton (105 victorias)"
        },
        {
          value: 500,
          question: "¿Quién es el máximo ganador de títulos individuales de Grand Slam en la historia del tenis masculino?",
          answer: "Novak Djokovic"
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
          question: "¿Qué elemento químico tiene el símbolo W en la tabla periódica?",
          answer: "Wolframio (o tungsteno)"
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
          question: "¿Aproximadamente cuántos años de vida útil tiene un panel solar moderno?",
          answer: "25 a 30 años"
        },
        {
          value: 500,
          question: "¿Cuál es el principal elemento químico semiconductor con el que se fabrican la mayoría de las celdas fotovoltaicas?",
          answer: "Silicio"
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
          answer: "Vale"
        },
        {
          value: 200,
          question: "¿De qué forma tenemos agregada a Vale todos en la oficina?",
          answer: "Vale Daravisa"
        },
        {
          value: 300,
          question: "¿En qué año se fundó la empresa?",
          answer: "Rafa nos puede confirmar"
        },
        {
          value: 400,
          question: "¿Qué dos personas compraron burritos de 200 pesos sin darse cuenta?",
          answer: "José Ángel y Diego"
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
