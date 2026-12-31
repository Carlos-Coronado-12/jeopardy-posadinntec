// =========================================================================
// BANCO EXTENSO DE PREGUNTAS PARA JEOPARDY (165 preguntas y retos únicos)
// 6 categorías × 5 niveles ($100-$500) × 5 preguntas por nivel = 150
// + 15 preguntas de Ronda Final = 165 en total con rotación sin repetir
// =========================================================================

const QUESTION_BANK = {
  title: "JEOPARDY",
  subtitle: "Juego de Trivia",
  categories: [
    // ==================== 1. CINE Y MÚSICA ====================
    {
      id: "cine-musica",
      name: "Cine y Música",
      icon: "film",
      isChallenge: false,
      tiers: {
        100: [
          { question: "¿A qué ciudad viaja la familia en Mi Pobre Angelito 1?", answer: "París" },
          { question: "¿Cómo se llama el vaquero protagonista de Toy Story?", answer: "Woody" },
          { question: "¿Qué instrumento musical tiene 88 teclas en su versión estándar?", answer: "El piano" },
          { question: "¿Cómo se llama el personaje verde y gruñón que intenta robarse la Navidad?", answer: "El Grinch" },
          { question: "¿De qué color es el personaje principal de la película Shrek?", answer: "Verde" }
        ],
        200: [
          { question: "Completa la letra: 'Y nos dieron las diez y las once, las doce y la una...'", answer: "'...y las dos y las tres' (Joaquín Sabina)" },
          { question: "¿Qué banda británica cantó 'Bohemian Rhapsody'?", answer: "Queen" },
          { question: "¿Cómo se llama el reino congelado donde viven Elsa y Anna en Frozen?", answer: "Arendelle" },
          { question: "¿Quién canta el éxito mundial 'Thriller'?", answer: "Michael Jackson" },
          { question: "¿Cuál es el nombre del perro de Miguel en la película Coco?", answer: "Dante" }
        ],
        300: [
          { question: "¿Qué director mexicano ganó el Óscar por 'Gravity' y 'Roma'?", answer: "Alfonso Cuarón" },
          { question: "¿Quién canta 'All I Want for Christmas Is You'?", answer: "Mariah Carey" },
          { question: "¿En qué película aparece la frase 'Que la Fuerza te acompañe'?", answer: "Star Wars (La Guerra de las Galaxias)" },
          { question: "¿Qué cantante mexicano es conocido como 'El Sol de México'?", answer: "Luis Miguel" },
          { question: "¿Cómo se llama el pez payaso padre que busca a su hijo en Buscando a Nemo?", answer: "Marlin" }
        ],
        400: [
          { question: "¿Qué película de 1997 empató el récord de 11 premios Óscar, en la que actúa Leonardo DiCaprio?", answer: "Titanic" },
          { question: "¿De qué ciudad inglesa eran originarios The Beatles?", answer: "Liverpool" },
          { question: "¿Cómo se llama el actor que interpreta a Iron Man (Tony Stark) en las películas de Marvel?", answer: "Robert Downey Jr." },
          { question: "¿Cuál fue la primera película coreana (y también la primera en un idioma distinto al inglés) en ganar el Óscar a Mejor Película?", answer: "Parásitos (Parasite, 2019)" },
          { question: "¿Cómo se llama la banda de rock en español autora de 'De Música Ligera'?", answer: "Soda Stereo" }
        ],
        500: [
          { question: "En Los Simpson, ¿cómo se llama el perro que adoptan en el primer episodio de la serie?", answer: "Ayudante de Santa" },
          { question: "¿Qué famoso director dirigió 'Inception' (El Origen), 'Interstellar' y 'Oppenheimer'?", answer: "Christopher Nolan" },
          { question: "¿Qué álbum de Michael Jackson es el más vendido en la historia de la música?", answer: "Thriller (1982)" },
          { question: "¿Cuál fue el primer largometraje animado completamente por computadora de Pixar (1995)?", answer: "Toy Story" },
          { question: "¿Quién compuso la Sinfonía n.º 9 (Himno a la Alegría) estando completamente sordo?", answer: "Ludwig van Beethoven" }
        ]
      }
    },

    // ==================== 2. GEOGRAFÍA ====================
    {
      id: "geografia",
      name: "Geografía",
      icon: "globe",
      isChallenge: false,
      tiers: {
        100: [
          { question: "¿Cuál es el país más grande del mundo en superficie territorial?", answer: "Rusia" },
          { question: "¿En qué continente se encuentra Egipto?", answer: "África" },
          { question: "¿Cuál es la capital de Francia?", answer: "París" },
          { question: "¿Qué océano baña las costas de Acapulco y Mazatlán?", answer: "El Océano Pacífico" },
          { question: "¿En qué país se encuentra la Torre Inclinada de Pisa?", answer: "Italia" }
        ],
        200: [
          { question: "¿Cuál es la capital de Japón?", answer: "Tokio" },
          { question: "¿Cuál es el desierto cálido más grande del mundo?", answer: "El desierto del Sahara" },
          { question: "¿Qué país tiene forma de bota en el mapa de Europa?", answer: "Italia" },
          { question: "¿Cuál es el idioma oficial más hablado en Brasil?", answer: "Portugués" },
          { question: "¿En qué país se encuentra la antigua ciudad inca de Machu Picchu?", answer: "Perú" }
        ],
        300: [
          { question: "¿Cuál es el estado más grande de México en territorio?", answer: "Chihuahua" },
          { question: "¿Qué río atraviesa la ciudad de Londres?", answer: "El río Támesis" },
          { question: "¿Cuál es la capital de Canadá?", answer: "Ottawa" },
          { question: "¿Entre qué dos países se encuentran las Cataratas del Niágara?", answer: "Estados Unidos y Canadá" },
          { question: "¿En qué estado de México se encuentra la zona arqueológica de Chichén Itzá?", answer: "Yucatán" }
        ],
        400: [
          { question: "¿Cuál es la cordillera de montañas más larga del mundo?", answer: "La Cordillera de los Andes" },
          { question: "¿Cuál es el país más pequeño del mundo en superficie?", answer: "Ciudad del Vaticano" },
          { question: "¿Qué estrecho separa a España de Marruecos?", answer: "El Estrecho de Gibraltar" },
          { question: "¿Cuál es la capital de Turquía?", answer: "Ankara" },
          { question: "¿Qué país tiene más islas en el mundo (más de 260,000)?", answer: "Suecia" }
        ],
        500: [
          { question: "¿Cuál es la capital de Australia?", answer: "Canberra" },
          { question: "¿Cuál es el país más poblado del mundo actualmente?", answer: "India" },
          { question: "¿Qué país africano es el único que tiene el español como idioma oficial?", answer: "Guinea Ecuatorial" },
          { question: "¿En qué cordillera se encuentra el Monte Everest?", answer: "El Himalaya" },
          { question: "¿Cuál es la única ciudad del mundo situada entre Europa y Asia?", answer: "Estambul" }
        ]
      }
    },

    // ==================== 3. CULTURA GENERAL ====================
    {
      id: "cultura-general",
      name: "Cultura General",
      icon: "book",
      isChallenge: false,
      tiers: {
        100: [
          { question: "¿Cuál es el océano más grande del planeta Tierra?", answer: "El Océano Pacífico" },
          { question: "¿Cuántos colores tiene el arcoíris tradicionalmente?", answer: "7 colores" },
          { question: "¿Qué deporte se juega en el torneo de Wimbledon?", answer: "Tenis" },
          { question: "¿Cuántos días tiene un año bisiesto?", answer: "366 días" },
          { question: "¿De qué fruto se obtiene el chocolate?", answer: "Del cacao" }
        ],
        200: [
          { question: "¿Cuántas entidades federativas tiene México en total?", answer: "32 (31 estados y la Ciudad de México)" },
          { question: "¿Qué famoso pintor cortó parte de su propia oreja y pintó 'La Noche Estrellada'?", answer: "Vincent van Gogh" },
          { question: "¿Cuántos jugadores titulares de un mismo equipo inician un partido de fútbol?", answer: "11 jugadores" },
          { question: "¿Quién escribió la famosa novela 'Don Quijote de la Mancha'?", answer: "Miguel de Cervantes" },
          { question: "¿Qué moneda se utiliza oficialmente en Japón?", answer: "El yen" }
        ],
        300: [
          { question: "¿Qué artista del Renacimiento pintó 'La Mona Lisa' y 'La Última Cena'?", answer: "Leonardo da Vinci" },
          { question: "¿En qué país nació la tradición del árbol de Navidad moderno?", answer: "Alemania" },
          { question: "¿Cuál es el libro más traducido en toda la historia de la humanidad?", answer: "La Biblia" },
          { question: "¿Cuántos anillos tiene la bandera de los Juegos Olímpicos?", answer: "5 anillos" },
          { question: "¿Qué escritor colombiano ganó el Nobel de Literatura y escribió 'Cien años de soledad'?", answer: "Gabriel García Márquez" }
        ],
        400: [
          { question: "¿En qué año llegó el ser humano a la Luna por primera vez?", answer: "1969 (Apolo 11)" },
          { question: "¿Qué civilización antigua construyó el Coliseo?", answer: "El Imperio Romano" },
          { question: "¿Cuántas casillas en total tiene un tablero de ajedrez?", answer: "64 casillas (8 × 8)" },
          { question: "¿En la mitología griega, quién es el dios del mar?", answer: "Poseidón" },
          { question: "¿Qué famosa escultora y pintora mexicana vivió en la Casa Azul de Coyoacán?", answer: "Frida Kahlo" }
        ],
        500: [
          { question: "¿Qué elemento químico tiene el símbolo W en la tabla periódica?", answer: "Wolframio (o tungsteno)" },
          { question: "¿Cuál es la única maravilla del mundo antiguo que sigue en pie?", answer: "La Gran Pirámide de Guiza" },
          { question: "¿En qué año cayó el Muro de Berlín?", answer: "1989" },
          { question: "¿Qué famoso pintor español creó el cuadro 'Guernica' y fue cofundador del cubismo?", answer: "Pablo Picasso" },
          { question: "¿Qué famoso premio internacional lleva el apellido del inventor de la dinamita?", answer: "El Premio Nobel (Alfred Nobel)" }
        ]
      }
    },

    // ==================== 4. CIENCIA Y NATURALEZA ====================
    {
      id: "ciencia-naturaleza",
      name: "Ciencia y Naturaleza",
      icon: "atom",
      isChallenge: false,
      tiers: {
        100: [
          { question: "¿Cuál es el planeta más cercano al Sol?", answer: "Mercurio" },
          { question: "¿Qué gas necesitan principalmente las plantas para hacer la fotosíntesis?", answer: "Dióxido de carbono (CO₂)" },
          { question: "¿Cuál es el animal terrestre más rápido del mundo?", answer: "El guepardo (chita)" },
          { question: "¿Qué órgano del cuerpo humano bombea la sangre?", answer: "El corazón" },
          { question: "¿A qué temperatura en grados Celsius hierve el agua al nivel del mar?", answer: "100 °C" }
        ],
        200: [
          { question: "¿Cuál es el planeta más grande de nuestro Sistema Solar?", answer: "Júpiter" },
          { question: "¿Qué vitamina obtenemos principalmente al exponernos con moderación a la luz del sol?", answer: "Vitamina D" },
          { question: "¿Cuál es el mamífero más grande que ha existido en la Tierra?", answer: "La ballena azul" },
          { question: "¿Cuál es el símbolo químico del oro?", answer: "Au" },
          { question: "¿Cuántos huesos aproximadamente tiene el cuerpo humano adulto?", answer: "206 huesos" }
        ],
        300: [
          { question: "¿Cuál es el gas más abundante en la atmósfera terrestre?", answer: "Nitrógeno (aprox. 78%)" },
          { question: "¿Qué científico formuló las leyes del movimiento y la gravitación universal?", answer: "Isaac Newton" },
          { question: "¿Cuál es el metal que es líquido a temperatura ambiente?", answer: "El mercurio" },
          { question: "¿Qué parte de la célula contiene el ADN y controla sus funciones?", answer: "El núcleo" },
          { question: "¿Cuántos corazones tiene un pulpo?", answer: "3 corazones" }
        ],
        400: [
          { question: "¿Qué científico propuso la teoría de la relatividad general (E = mc²)?", answer: "Albert Einstein" },
          { question: "¿Cuál es el órgano más grande del cuerpo humano?", answer: "La piel" },
          { question: "¿Qué científica ganó dos premios Nobel en dos disciplinas distintas (Física y Química)?", answer: "Marie Curie" },
          { question: "¿Cuál es el material natural más duro conocido en la escala de Mohs?", answer: "El diamante" },
          { question: "¿Cómo se llama el proceso por el cual el agua pasa de estado sólido a gas sin pasar por líquido?", answer: "Sublimación" }
        ],
        500: [
          { question: "¿Cuál es la velocidad aproximada de la luz en el vacío?", answer: "300,000 km/s (299,792 km/s)" },
          { question: "¿Qué astrónomo descubrió las cuatro lunas más grandes de Júpiter en 1610?", answer: "Galileo Galilei" },
          { question: "¿Qué tipo de sangre se conoce como el 'donante universal' de glóbulos rojos?", answer: "O negativo (O−)" },
          { question: "¿Cuál es el único mamífero capaz de volar de forma sostenida?", answer: "El murciélago" },
          { question: "¿Qué científico descubrió la penicilina por accidente en 1928?", answer: "Alexander Fleming" }
        ]
      }
    },

    // ==================== 5. HISTORIA Y MÉXICO ====================
    {
      id: "historia-mexico",
      name: "Historia y México",
      icon: "compass",
      isChallenge: false,
      tiers: {
        100: [
          { question: "¿En qué fecha se celebra el inicio de la Independencia de México?", answer: "16 de septiembre (Grito el 15 por la noche)" },
          { question: "¿Qué ave aparece devorando una serpiente en el escudo de la bandera de México?", answer: "Un águila real" },
          { question: "¿Cuál era el nombre de la capital del Imperio Azteca (Mexica)?", answer: "Tenochtitlán" },
          { question: "¿En qué año ocurrió la Revolución Mexicana (inicio oficial)?", answer: "1910 (20 de noviembre)" },
          { question: "¿Qué festividad mexicana del 1 y 2 de noviembre es Patrimonio de la Humanidad?", answer: "El Día de Muertos" }
        ],
        200: [
          { question: "¿Quién dio el famoso Grito de Dolores en 1810?", answer: "Miguel Hidalgo y Costilla" },
          { question: "¿Qué ciudad de México es conocida como la 'Perla Tapatía'?", answer: "Guadalajara" },
          { question: "¿Qué batalla histórica se conmemora en México el 5 de mayo?", answer: "La Batalla de Puebla (1862)" },
          { question: "¿Qué presidente mexicano es recordado por la frase 'El respeto al derecho ajeno es la paz'?", answer: "Benito Juárez" },
          { question: "¿De qué planta se extrae el agave azul con el que se produce el tequila?", answer: "Agave tequilana (maguey azul)" }
        ],
        300: [
          { question: "¿Qué emperador francés fue derrotado definitivamente en la Batalla de Waterloo?", answer: "Napoleón Bonaparte" },
          { question: "¿En qué año se promulgó la Constitución Política de México vigente hoy?", answer: "1917 (5 de febrero)" },
          { question: "¿Qué cultura mesoamericana esculpió las famosas cabezas colosales de piedra?", answer: "La cultura Olmeca" },
          { question: "¿En qué año comenzó la Segunda Guerra Mundial?", answer: "1939" },
          { question: "¿Quién fue el primer astronauta en pisar la Luna en 1969?", answer: "Neil Armstrong" }
        ],
        400: [
          { question: "¿En qué año fueron los Juegos Olímpicos celebrados en la Ciudad de México?", answer: "1968" },
          { question: "¿En qué año llegó Cristóbal Colón a América?", answer: "1492" },
          { question: "¿Cómo se llamaba el documento escrito por José María Morelos en 1813?", answer: "Sentimientos de la Nación" },
          { question: "¿Qué famoso caudillo de la Revolución Mexicana era conocido como el 'Centauro del Norte'?", answer: "Francisco 'Pancho' Villa" },
          { question: "¿En qué año se hundió el RMS Titanic?", answer: "1912" }
        ],
        500: [
          { question: "¿Qué tratado firmado en 1848 puso fin a la guerra entre México y Estados Unidos?", answer: "El Tratado de Guadalupe Hidalgo" },
          { question: "¿Qué científico mexicano ganó el Premio Nobel de Química en 1995 por su trabajo sobre la capa de ozono?", answer: "Mario Molina" },
          { question: "¿En qué año comenzó la Primera Guerra Mundial?", answer: "1914" },
          { question: "¿Qué famosa poetisa novohispana del siglo XVII aparece en los billetes mexicanos?", answer: "Sor Juana Inés de la Cruz" },
          { question: "¿Qué antiguo rey de Macedonia conquistó Persia antes de cumplir los 33 años?", answer: "Alejandro Magno" }
        ]
      }
    },

    // ==================== 6. RETOS EXPRÉS ====================
    {
      id: "retos-expres",
      name: "Retos Exprés",
      icon: "zap",
      isChallenge: true,
      tiers: {
        100: [
          { question: "RETO RELÁMPAGO: Tienen 20 segundos para mencionar 8 marcas de autos diferentes, turnándose sin repetir.", answer: "Válido si dicen 8 marcas reales sin repetir antes de que acabe el tiempo." },
          { question: "RETO RELÁMPAGO: Mencionen 8 frutas diferentes en 15 segundos sin repetir ninguna.", answer: "Válido si completan las 8 frutas a tiempo." },
          { question: "RETO RELÁMPAGO: Digan 6 países de América Latina en 15 segundos.", answer: "Válido si mencionan 6 países correctos." },
          { question: "RETO RELÁMPAGO: Mencionen 7 cosas que se encuentran en una cocina en 15 segundos.", answer: "Válido si completan 7 objetos distintos." },
          { question: "RETO RELÁMPAGO: Nombren 6 animales que vivan en el mar en 15 segundos.", answer: "Válido si completan 6 animales marinos." }
        ],
        200: [
          { question: "TARAREA SIN LETRA: Un integrante tararea una canción elegida por el equipo rival para que su equipo la adivine en 20 segundos.", answer: "Se valida si el equipo adivina el nombre de la canción." },
          { question: "DELETREO AL REVÉS: Un integrante debe decir al revés, letra por letra, la palabra que escoja el otro equipo (máximo 7 letras).", answer: "Checa eso bro (se valida si la deletrea bien al revés)." },
          { question: "PALABRAS PROHIBIDAS: Describe la palabra secreta durante 20 segundos sin decir las palabras prohibidas (el anfitrión se la muestra solo al jugador).", answer: "Palabra: AVIÓN — Prohibido decir: volar, aeropuerto, avioneta (y sin hacer mímica de avión)." },
          { question: "RITMO Y PALABRAS: Digan 6 palabras que empiecen con la letra 'M' y tengan al menos 6 letras en 20 segundos.", answer: "Ejemplos: manzana, montaña, mariposa, mercado, música, mochila." },
          { question: "SIN REÍRSE: Dos rivales se miran fijamente 20 segundos; si el representante de tu equipo aguanta sin reírse, gana los puntos.", answer: "Juicio del público." }
        ],
        300: [
          { question: "MÍMICA EXPRESS: Un integrante actúa SIN HABLAR una película o escena elegida por el equipo rival (30 seg).", answer: "Se valida si su equipo adivina la idea principal o el título." },
          { question: "CATEGORÍA EN CADENA: Tienen 30 segundos para decir 15 capitales del mundo sin repetir.", answer: "Válido si todas son capitales reales." },
          { question: "DIBUJO EN EL AIRE: Un integrante 'dibuja' en el aire con el dedo un objeto que elija el rival; su equipo tiene 25 seg para adivinar.", answer: "Válido si el equipo acierta el objeto." },
          { question: "CANTA EL CORO: El equipo rival dice un artista famoso y ustedes deben cantar al menos 2 versos afinados de una de sus canciones.", answer: "Juicio del público." },
          { question: "ESTATUA EN EQUIPO: Todo el equipo tiene 10 segundos para congelarse representando una escena de playa; el público decide si se entiende.", answer: "Juicio del público." }
        ],
        400: [
          { question: "TRABALENGUAS AL VUELO: Un integrante debe decir fluido y sin trabarse el trabalenguas que le ponga el equipo rival.", answer: "Juicio del público: si lo dice claro y fluido, se llevan los $400." },
          { question: "CADENA DE PALABRAS: Tienen 25 segundos para decir 8 palabras donde cada una empiece con la última letra de la anterior (ej. casa → árbol → luna...).", answer: "Válido si completan las 8 palabras encadenadas sin repetir." },
          { question: "MATEMÁTICA MENTAL: Sin calculadora ni papel, resuelvan en 15 segundos: (12 × 5) + 18 − 10.", answer: "68 (60 + 18 = 78; 78 − 10 = 68)" },
          { question: "TRIPLE MÍMICA: Un integrante actúa 3 profesiones distintas en 1 minuto (doctor, chef y futbolista) para que su equipo adivine las 3.", answer: "Válido si adivinan las 3 profesiones antes de que acabe el tiempo." },
          { question: "HISTORIA IMPROVISADA: Cuenten una historia coherente de 20 segundos donde cada integrante dice solo UNA frase a la vez.", answer: "Juicio del público." }
        ],
        500: [
          { question: "MEMORIA DE GRUPO: Menciona el nombre completo de todos los presentes.", answer: "¿Apoco sí se los sabe?" },
          { question: "RELÁMPAGO EXTREMO: Tienen 30 segundos para nombrar 15 países de Europa sin repetir ninguno.", answer: "Válido si los 15 son países europeos reales." },
          { question: "SIN VOCAL 'A': Habla durante 20 segundos seguidos contando qué hiciste ayer SIN pronunciar ni una sola palabra con la letra 'A'.", answer: "Si el público no detecta ninguna 'A', ganan los $500." },
          { question: "DOBLE MÍMICA: Dos integrantes actúan juntos sin hablar un refrán mexicano elegido por el otro equipo (30 seg).", answer: "Válido si su equipo adivina el refrán." },
          { question: "RETO DEL CRONÓMETRO CIEGO: Con los ojos cerrados y sin contar en voz alta, un integrante debe avisar cuando crea que pasaron exactamente 15 segundos (margen ±1.5 s).", answer: "Válido si acierta entre 13.5 s y 16.5 s." }
        ]
      }
    }
  ],

  // ==================== RONDA FINAL (15 PREGUNTAS ROTATIVAS) ====================
  finalJeopardyPool: [
    {
      category: "Cultura y Tradición",
      question: "¿Qué representan tradicionalmente los 7 picos de una piñata mexicana clásica?",
      answer: "Los 7 pecados capitales (soberbia, avaricia, lujuria, ira, gula, envidia y pereza)."
    },
    {
      category: "Ciencia Espacial",
      question: "¿Cuál es el único planeta del Sistema Solar que gira sobre su eje en sentido horario (al revés que la mayoría) y además su día dura más que su año?",
      answer: "Venus"
    },
    {
      category: "Geografía Mundial",
      question: "¿Qué dos países comparten la frontera terrestre internacional más larga del mundo?",
      answer: "Estados Unidos y Canadá (8,891 km)"
    },
    {
      category: "Cine Animado",
      question: "¿Cuál fue el primer largometraje animado de Disney estrenado en 1937?",
      answer: "Blancanieves y los siete enanos"
    },
    {
      category: "Tecnología y Ciencia",
      question: "¿Cómo se llama la empresa fundada por Steve Jobs, Steve Wozniak y Ronald Wayne en un garaje en 1976?",
      answer: "Apple"
    },
    {
      category: "Arte Universal",
      question: "¿En qué museo de París se exhiben juntas 'La Mona Lisa' y la escultura 'La Venus de Milo'?",
      answer: "El Museo del Louvre"
    },
    {
      category: "Maravillas de México",
      question: "¿Qué pirámide en México tiene la base más grande del mundo en volumen, superando incluso a la Gran Pirámide de Guiza?",
      answer: "La Gran Pirámide de Cholula (Tlachihualtépetl, en Puebla)"
    },
    {
      category: "Música Clásica y Pop",
      question: "¿Qué artista tiene el récord histórico de más premios Grammy ganados en toda la historia (más de 32)?",
      answer: "Beyoncé"
    },
    {
      category: "Literatura Universal",
      question: "¿Quién escribió la famosa obra de teatro romántica 'Romeo y Julieta'?",
      answer: "William Shakespeare"
    },
    {
      category: "Naturaleza Extrema",
      question: "¿Cuál es el punto más profundo conocido de todos los océanos de la Tierra?",
      answer: "El Abismo Challenger, en la Fosa de las Marianas (aprox. 10,994 m)"
    },
    {
      category: "Deportes Olímpicos",
      question: "¿Qué nadador estadounidense posee el récord histórico absoluto de más medallas olímpicas ganadas (28 en total, 23 de oro)?",
      answer: "Michael Phelps"
    },
    {
      category: "Gastronomía del Mundo",
      question: "¿Qué especia, obtenida de los estigmas de una flor, es la más cara del mundo por peso?",
      answer: "El azafrán"
    },
    {
      category: "Cuerpo Humano",
      question: "¿Cuál es el hueso más largo y fuerte del cuerpo humano?",
      answer: "El fémur"
    },
    {
      category: "Historia Antigua",
      question: "¿Qué biblioteca de la Antigüedad, fundada en Egipto, fue el mayor centro del saber del mundo mediterráneo?",
      answer: "La Biblioteca de Alejandría"
    },
    {
      category: "Idiomas del Mundo",
      question: "¿Cuál es el idioma con más hablantes nativos en el planeta?",
      answer: "El chino mandarín"
    }
  ]
};

// Genera una partida rotada del banco evitando repetir preguntas ya vistas
function buildRotatedGameData(seenIds = new Set(), categoryCount = 6) {
  const challengeCats = QUESTION_BANK.categories.filter((c) => c.isChallenge);
  const regularCats = QUESTION_BANK.categories.filter((c) => !c.isChallenge);

  const shuffle = (arr) => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  // Elegir categorías: siempre incluir Retos Exprés si existe + (categoryCount - 1) categorías rotadas
  const neededRegular = Math.min(regularCats.length, Math.max(1, categoryCount - challengeCats.length));
  const selectedRegular = shuffle(regularCats).slice(0, neededRegular);
  const selectedCategories = [...selectedRegular, ...challengeCats].slice(0, categoryCount);

  const newlyPickedIds = [];
  const tierValues = [100, 200, 300, 400, 500];

  const categories = selectedCategories.map((cat) => {
    const questions = tierValues.map((val) => {
      const pool = cat.tiers[val] || [];
      const tagged = pool.map((q, idx) => ({
        ...q,
        value: val,
        _bankId: `${cat.id}-${val}-${idx}`
      }));
      const unseen = tagged.filter((q) => !seenIds.has(q._bankId));
      const candidates = unseen.length > 0 ? unseen : tagged;
      const picked = candidates[Math.floor(Math.random() * candidates.length)];
      if (picked) newlyPickedIds.push(picked._bankId);
      return picked
        ? { value: val, question: picked.question, answer: picked.answer, _bankId: picked._bankId }
        : { value: val, question: "", answer: "" };
    });

    return {
      id: cat.id,
      name: cat.name,
      icon: cat.icon,
      isChallenge: Boolean(cat.isChallenge),
      questions
    };
  });

  // Elegir pregunta de Ronda Final sin repetir
  const taggedFinals = QUESTION_BANK.finalJeopardyPool.map((f, idx) => ({
    ...f,
    _bankId: `final-${idx}`
  }));
  const unseenFinals = taggedFinals.filter((f) => !seenIds.has(f._bankId));
  const finalCandidates = unseenFinals.length > 0 ? unseenFinals : taggedFinals;
  const pickedFinal = finalCandidates[Math.floor(Math.random() * finalCandidates.length)];
  if (pickedFinal) newlyPickedIds.push(pickedFinal._bankId);

  return {
    gameData: {
      title: QUESTION_BANK.title,
      subtitle: QUESTION_BANK.subtitle,
      categories,
      finalJeopardy: {
        category: pickedFinal.category,
        question: pickedFinal.question,
        answer: pickedFinal.answer,
        _bankId: pickedFinal._bankId
      }
    },
    pickedIds: newlyPickedIds
  };
}

function getBankStats() {
  let regularCount = 0;
  QUESTION_BANK.categories.forEach((cat) => {
    Object.values(cat.tiers).forEach((arr) => (regularCount += arr.length));
  });
  return {
    categories: QUESTION_BANK.categories.length,
    questions: regularCount,
    finals: QUESTION_BANK.finalJeopardyPool.length,
    total: regularCount + QUESTION_BANK.finalJeopardyPool.length
  };
}

// Datos iniciales por defecto (primera rotación con las 6 categorías)
const DEFAULT_GAME_DATA = buildRotatedGameData(new Set(), 6).gameData;
