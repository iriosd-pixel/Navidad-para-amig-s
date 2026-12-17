/* Edita aquí la fecha, los nombres y los mensajes de amistad. */
window.NAVIDAD_AMIGOS = {
  unlockAt: '2026-12-25T00:00:00-05:00', // Ecuador
  countdownPhrases: [
    'Hay amistades que iluminan incluso las noches más largas.',
    'Un regalo pequeño puede guardar una sonrisa enorme.',
    'Falta menos para celebrar nuestra amistad esta Navidad.',
    'Cada estrella trae un deseo bonito para los cuatro.',
    'Que esta Navidad nos regale tiempo para volver a reír juntos.',
    'Sandra, Sthefania, Axel e Ismael: cuatro historias bajo el mismo cielo.',
    'La mejor luz del árbol es la amistad que compartimos.',
    'Si cae una estrella, pidamos otro año lleno de buenos momentos.'
  ],
  starWishes: [
    'Que las buenas amistades nos acompañen en cada aventura.',
    'Ojalá el próximo año nos encuentre riendo juntos otra vez.',
    'Un deseo para los cuatro: tiempo, salud y momentos felices.',
    'Que cada estrella nos recuerde una historia compartida.'
  ],
  starChallenge: '¡Conseguiste diez estrellas! El mejor regalo de este cielo es tener amigos con quienes compartirlo.',
  giftMilestones: {
    5: 'Cinco regalos atrapados: ¡ya llenaste de alegría esta noche!',
    10: 'Diez regalos: ojalá nunca nos falten motivos para celebrar juntos.',
    20: 'Veinte regalos: la amistad también es una sorpresa que se abre cada día.'
  },
  pairsWin: '¡Encontraste todas las parejas! Que esta Navidad nos regale recuerdos tan bonitos como nuestra amistad.',
  // Las canciones se comparten desde el otro repositorio público; se cargan solo al pulsar Reproducir.
  musicTracks: [
    { name: 'Rudolph y canciones de Navidad · 1 hora', segments: Array.from({length: 12}, (_, i) => `https://iriosd-pixel.github.io/Navidad-/audios/navidad-${String(i).padStart(2, '0')}.m4a`) },
    { name: 'All I Want for Christmas Is You · Mariah Carey', src: 'https://iriosd-pixel.github.io/Navidad-/audios/mariah-navidad.mp3' },
    { name: 'Dulce Navidad · Villancico', src: 'https://iriosd-pixel.github.io/Navidad-/audios/dulce-navidad.mp3' },
    { name: 'Villancicos de invierno · 1 hora', segments: Array.from({length: 13}, (_, i) => `https://iriosd-pixel.github.io/Navidad-/audios/coleccion-${String(i).padStart(2, '0')}.m4a`) }
  ],
  people: {
    ismael: {
      name: 'Ismael Ríos', short: 'Ismael', aliases: ['Ismael', 'Ismael Ríos', 'Ismael Rios'],
      page: 'ismael.html', color: '#d7ae73', secondary: '#74b4aa', symbol: '✦',
      heading: 'Una Navidad para seguir creando',
      intro: 'Ismael, esta noche también guarda una sorpresa para ti. Gracias por reunir a este grupo y por cuidar los momentos que compartimos.',
      closing: 'Que nunca falten amigos con quienes reír, aprender y comenzar historias nuevas. Feliz Navidad, Ismael.',
      gifts: [
        ['Una chispa', 'Por las ideas que hacen que un día común se vuelva especial. Que nunca se te acaben las ganas de crear.'],
        ['Un descanso merecido', 'Que encuentres tiempo para respirar, disfrutar y celebrar todo lo que has conseguido.'],
        ['Más aventuras', 'Que el año nuevo traiga planes inesperados y buenos amigos para vivirlos contigo.'],
        ['Una sonrisa', 'Por cada ocasión en que una pequeña broma cambió el ánimo del grupo.'],
        ['Confianza', 'Que recuerdes que puedes intentar algo nuevo, equivocarte, aprender y seguir adelante.'],
        ['Nuestro grupo', 'Este regalo celebra el valor de compartir la Navidad con Sandra, Sthefania y Axel.']
      ]
    },
    sandra: {
      name: 'Sandra Alvarado', short: 'Sandra', aliases: ['Sandra', 'Sandra Alvarado'],
      page: 'sandra.html', color: '#a3d8ff', secondary: '#e9b6f4', symbol: '✦',
      heading: 'Una Navidad azul para Sandra',
      intro: 'Sandra, este rincón se llenó de azul, estrellas y Stitch para celebrar tu amistad. Aquí cada regalo guarda una sonrisa de nuestro grupo.',
      galleryTitle: 'Un corazón lleno de Stitch',
      galleryIntro: 'Un pequeño álbum azul para volver a sonreír cuando quieras.',
      gallery: [
        { image: 'assets/friends/stitch-saludo.webp', caption: 'Una amistad que siempre encuentra cómo saludar' },
        { image: 'assets/friends/stitch-navidad.webp', caption: 'Una noche azul, luces y mucha alegría' },
        { image: 'assets/friends/stitch-collage.webp', caption: 'Hay espacio para cada versión de ti' },
        { image: 'assets/friends/stitch-sonrisa.webp', caption: 'Tu sonrisa también es parte de esta Navidad' },
        { image: 'assets/friends/stitch-alegria.webp', caption: 'Un abrazo de amistad, a nuestra manera' }
      ],
      closing: 'Ojalá esta Navidad te regale tranquilidad, risas sinceras y personas que sepan apreciar tu amistad. Feliz Navidad, Sandra.',
      gifts: [
        ['Una flor de invierno', 'Incluso en los días fríos pueden crecer cosas hermosas. Que siempre encuentres motivos para florecer.'],
        ['Una risa compartida', 'Por esas conversaciones que terminan siendo mejores de lo que esperábamos.'],
        ['Un deseo de calma', 'Que la vida te conceda pausas bonitas y días en los que te sientas en paz.'],
        ['Un abrazo de amistad', 'Para recordar que no tienes que atravesar todos los días difíciles por tu cuenta.'],
        ['Una nueva historia', 'Que el próximo año te sorprenda con oportunidades y recuerdos felices.'],
        ['Gracias, Sandra', 'Por ser parte de este grupo. Nuestra Navidad tiene más luz porque estás aquí.']
      ]
    },
    sthefania: {
      name: 'Sthefania Cedeño', short: 'Sthefania', aliases: ['Sthefania', 'Sthefania Cedeño', 'Sthefania Cedeno'],
      page: 'sthefania.html', color: '#d7b5ff', secondary: '#91d8ff', symbol: '✧',
      heading: 'Tu universo de invierno y anime',
      intro: 'Sthefania, Gojo, Grimmjow e Itto llegaron a esta Navidad para acompañar tus seis regalos. Que nunca te falten aventuras ni amigos con quienes reír.',
      galleryTitle: 'Tu galería de personajes',
      galleryIntro: 'Tres mundos de anime bajo un mismo cielo navideño.',
      gallery: [
        { image: 'assets/friends/grimmjow-collage.webp', caption: 'Grimmjow · una chispa de energía' },
        { image: 'assets/friends/grimmjow-luna.webp', caption: 'Grimmjow · un cielo para soñar' },
        { image: 'assets/friends/itto-festival.webp', caption: 'Itto · el espíritu de la fiesta' },
        { image: 'assets/friends/itto-retrato.webp', caption: 'Itto · una aventura inesperada' },
        { image: 'assets/friends/anime-luz.webp', caption: 'Una pausa entre luces de invierno' },
        { image: 'assets/friends/gojo-invierno.webp', caption: 'Gojo · una sonrisa entre estrellas' }
      ],
      closing: 'Que sigas encontrando caminos propios, motivos para sonreír y amigos que celebren tus logros. Feliz Navidad, Sthefania.',
      gifts: [
        ['Una estrella', 'Para que recuerdes que tus ideas y tus sueños merecen un lugar en el cielo.'],
        ['Una buena noticia', 'Ojalá el nuevo año llegue con sorpresas que te hagan sonreír de verdad.'],
        ['Una conversación', 'Por las palabras sencillas que, entre amigos, pueden alegrar un día entero.'],
        ['Un cielo tranquilo', 'Que siempre haya un momento de calma para mirar lo lejos que has llegado.'],
        ['Nuevos comienzos', 'Que tengas el valor de probar, aprender y seguir creciendo a tu manera.'],
        ['Nuestra amistad', 'Gracias por formar parte de este pequeño universo navideño de cuatro amigos.']
      ]
    },
    axel: {
      name: 'Axel Jiménez', short: 'Axel', aliases: ['Axel', 'Axel Jiménez', 'Axel Jimenez'],
      page: 'axel.html', color: '#8bcbd1', secondary: '#e8be85', symbol: '❄',
      heading: 'Tu aventura anime de Navidad',
      intro: 'Axel, esta noche tiene su propia aventura: un cielo de invierno, seis regalos y un rincón con estilo anime hecho para ti.',
      galleryTitle: 'Tu rincón de anime',
      galleryIntro: 'Una escena original de invierno para tu aventura. Pronto podremos sumar tus personajes favoritos.',
      closing: 'Que el próximo año te encuentre con energía para tus proyectos, buenos momentos y amigos a tu lado. Feliz Navidad, Axel.',
      gifts: [
        ['Una brújula', 'Para recordar que siempre puedes encontrar caminos nuevos, aunque aún no sepas a dónde llevan.'],
        ['Una chispa de humor', 'Por esos momentos en los que reír juntos es el mejor plan.'],
        ['Una aventura', 'Que lleguen lugares, experiencias e historias que valga la pena contar.'],
        ['Un momento de paz', 'También está bien detenerse un rato y disfrutar lo que ya has conseguido.'],
        ['Un buen comienzo', 'Que el año nuevo te abra puertas y te anime a cruzarlas con confianza.'],
        ['Cuatro amigos', 'Gracias por sumar tu historia a esta Navidad compartida con Ismael, Sandra y Sthefania.']
      ]
    }
  }
};
