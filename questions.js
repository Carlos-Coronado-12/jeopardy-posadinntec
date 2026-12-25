// Banco de preguntas definitivo para JEOPARDY POSADINNTEC (5 categorías × 5 preguntas = 25 casillas)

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
      id: "geografia",
      name: "Geografía",
      icon: "🗺️",
      isChallenge: false,
      questions: [
        {
          value: 100,
          question: "¿Cuál es el país más grande del mundo en superficie territorial?",
          answer: "Rusia"
        },
        {
          value: 200,
          question: "¿Cuál es la capital de Japón?",
          answer: "Tokio"
        },
        {
          value: 300,
          question: "¿Cuál es el estado más grande de México en territorio?",
          answer: "Chihuahua"
        },
        {
          value: 400,
          question: "¿Cuál es la cordillera de montañas más larga del mundo?",
          answer: "La Cordillera de los Andes"
        },
        {
          value: 500,
          question: "¿Cuál es la capital de Australia?",
          answer: "Canberra"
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
          question: "Di el nombre completo de al menos 5 familiares que no están aquí hoy.",
          answer: "Si dice los 5 nombres completos correctamente, se lleva los $500."
        }
      ]
    },
    {
      id: "familia",
      name: "Familia",
      icon: "👨‍👩‍👧‍👦",
      isChallenge: false,
      questions: [
        {
          value: 100,
          question: "¿Cómo se llama el lugar donde se reclaman las maletas en el aeropuerto?",
          answer: "Bagash Cleim"
        },
        {
          value: 200,
          question: "¿A dónde mandan siempre a Fua en los aeropuertos?",
          answer: "AL CUARTITO"
        },
        {
          value: 300,
          question: "¿Cuál era el pretexto que dio Luisito para no decirle a Tiky qué película iba a ver con su nina?",
          answer: "Unaaaaa de navidaaaad"
        },
        {
          value: 400,
          question: "¿Qué es lo que Otty ama más en este mundo?",
          answer: "Piecitos o su masaje tailandés"
        },
        {
          value: 500,
          question: "En el viaje de Nueva York, cuando vieron que no traían ropa adecuada para el clima, ¿a qué tienda tuvo que llegar la familia a comprar ropa de invierno?",
          answer: "H&M"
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
