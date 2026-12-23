/* ================================================================
   AQUÍ SE EDITA TODO. No necesitas tocar index.html.

   FOTOS:      están en la carpeta "fotos". Para agregar una, métela ahí
               y escribe su nombre abajo, por ejemplo  src: "fotos/28.jpg"
   CANCIONES:  la portada y el fragmento se buscan solos con el título y
               el artista. En "link" puedes pegar el enlace de Spotify
               (Compartir → Copiar enlace); si lo dejas vacío, el botón
               "Completa en Spotify" abre la búsqueda de esa canción.
   TEXTOS:     escribe entre las comillas. Para un salto de línea usa \n
   OJO:        cada elemento termina con coma, y no borres las comillas.
   ================================================================ */

window.CONTENIDO = {

  para: "Kenya",
  de: "Juan",

  // Cuando ya revises pies de foto, cartas y notitas, cámbialo a false
  // para que desaparezca la etiqueta de "ejemplo".
  ejemplo: true,

  // La fecha en que empezaron, en formato año-mes-día, por ejemplo "2024-06-15".
  // Mientras esté vacía, el contador de días no aparece.
  desde: "2025-10-26",

  frase: "Lo mejor de mi año tiene tu nombre",
  intro: "Hice esta página para guardar nuestro año en un solo lugar: las fotos, las canciones que me hacen pensar en ti y unas cositas que a veces no te digo en voz alta. Es tu regalo extra de Navidad.",

  // ---------- GALERÍAS ----------
  // Las tres primeras fotos de la primera galería salen en la portada.
  galerias: [
    {
      titulo: "Nosotros",
      fotos: [
        { src: "fotos/17.jpg", pie: "Tú, yo y ese mar" },
        { src: "fotos/10.jpg", pie: "Besito robado" },
        { src: "fotos/09.jpg", pie: "Paseando por los jardines" },
        { src: "fotos/05.jpg", pie: "Los más cool del lugar" },
        { src: "fotos/11.jpg", pie: "Día de alberca" },
        { src: "fotos/08.jpg", pie: "Mi lugar favorito: a tu lado" },
        { src: "fotos/21.jpg", pie: "Otra de alberca, porque sí" },
        { src: "fotos/23.jpg", pie: "De la mano, siempre" },
        { src: "fotos/26.jpg", pie: "Tú de rojo y yo enamorado" },
        { src: "fotos/04.jpg", pie: "Selfie de elevador" },
        { src: "fotos/16.jpg", pie: "Foto en el espejo, clásico" },
        { src: "fotos/07.jpg", pie: "Tirados en el pasto" },
      ],
    },
    {
      titulo: "Tú",
      fotos: [
        { src: "fotos/19.jpg", pie: "Flores para la más bonita" },
        { src: "fotos/02.jpg", pie: "Así de guapa" },
        { src: "fotos/22.jpg", pie: "Esa mirada" },
        { src: "fotos/18.jpg", pie: "La catrina más hermosa" },
        { src: "fotos/03.jpg", pie: "Uñas de artista" },
        { src: "fotos/15.jpg", pie: "Bonita hasta trabajando" },
        { src: "fotos/27.jpg", pie: "La jefa del barco" },
      ],
    },
    {
      titulo: "Gatitos",
      fotos: [
        { src: "fotos/13.jpg", pie: "Abrazo gatuno" },
        { src: "fotos/06.jpg", pie: "Cara de quiero algo" },
        { src: "fotos/12.jpg", pie: "Siesta oficial" },
        { src: "fotos/20.jpg", pie: "Escondite secreto" },
        { src: "fotos/25.jpg", pie: "Posando como modelo" },
      ],
    },
    {
      titulo: "Momentos",
      fotos: [
        { src: "fotos/14.jpg", pie: "Salud por nosotros" },
        { src: "fotos/24.jpg", pie: "Algodón de azúcar rosa, obvio" },
        { src: "fotos/01.jpg", pie: "El vestido de princesa" },
      ],
    },
  ],

  // ---------- CANCIONES QUE ME RECUERDAN A TI ----------
  // "buscar" es opcional: úsalo si la portada que sale no es la correcta.
  canciones: [
    { titulo: "Run Away With Me", artista: "Carly Rae Jepsen", link: "", porque: "Porque contigo me iría a donde sea, sin pensarlo." },
    { titulo: "Radio", artista: "Bershy", link: "", porque: "La de Dispatch. Desde que la oí, la pongo pensando en ti." },
    { titulo: "Flower in a Hurricane", artista: "Justice, SZA y Tame Impala", buscar: "Justice Flower in a Hurricane", link: "", porque: "Tú y yo contra lo que venga." },
    { titulo: "Electric Love", artista: "BØRNS", link: "", porque: "Así se siente cuando te veo llegar el sábado." },
    { titulo: "Shut Up and Dance", artista: "Walk the Moon", link: "", porque: "Para bailarla contigo aunque ninguno sepa bailar." },
    { titulo: "Levitating", artista: "Dua Lipa", link: "", porque: "Contigo ando flotando, literal." },
    { titulo: "Por ti", artista: "Belanova", link: "", porque: "La de extra. Será por ti, porque todo lo bonito de este año fue por ti." },
  ],

  // País de la tienda donde se buscan las portadas y fragmentos.
  pais: "MX",

  // ---------- CARTAS "ÁBRELA CUANDO..." ----------
  cartas: [
    {
      sobre: "Ábrela cuando me extrañes",
      texto: "Si estás leyendo esto es porque todavía falta para el sábado.\nYo también estoy contando los días.\n\nMientras tanto ponle play a Run Away With Me y haz de cuenta que te estoy abrazando, porque en mi cabeza eso estoy haciendo.",
    },
    {
      sobre: "Ábrela cuando tengas un día pesado",
      texto: "Hoy te tocó un día difícil, ya lo sé.\nPero acuérdate de algo: haces todo con un cuidado y un detalle que ya quisiera el mundo entero.\n\nDescansa las manos, mi amor. Ya casi nos vemos.",
    },
    {
      sobre: "Ábrela cuando dudes de lo bonita que eres",
      texto: "Spoiler: muchísimo.\nY no lo digo nomás por quedar bien. Ve la galería que se llama Tú y luego hablamos.",
    },
    {
      sobre: "Ábrela el 31 a medianoche",
      texto: "Gracias por este año.\nPor la paciencia, por las risas y por elegirme también los días feos.\n\nQue el 2027 nos agarre igual de juntos. Te amo.",
    },
  ],

  // ---------- NOTITAS (frases cortitas) ----------
  notitas: [
    "Me encanta cómo te ríes de tus propios chistes",
    "Gracias por las llamadas de cada noche",
    "Eres mi persona favorita para no hacer nada",
    "Todavía me pongo nervioso cuando llegas",
    "Tus abrazos arreglan semanas enteras",
    "Te debo un algodón de azúcar (o varios)",
  ],

  despedida: "Feliz Navidad, mi amor. Por un 2027 igual de bonito, pero contigo todavía más cerca.",
};
