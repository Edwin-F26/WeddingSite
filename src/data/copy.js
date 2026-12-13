/**
 * Guest-facing copy in English and Spanish.
 * Names, the street address, and the venue name stay as proper nouns.
 */

export const copy = {
  en: {
    meta: {
      title: 'Edwin & Maria — You Are Invited',
      description:
        'Edwin & Maria are getting married. You are invited — find the date, venue, schedule, dress code, and RSVP details here.',
    },
    lang: {
      switchLabel: 'View the site in Spanish',
      button: 'Español',
    },
    nav: {
      sections: 'Sections',
      links: [
        { href: '#invitation', label: 'Invitation' },
        { href: '#location', label: 'Location' },
        { href: '#schedule', label: 'Itinerary' },
        { href: '#dress-code', label: 'Dress Code' },
        { href: '#rsvp', label: 'RSVP' },
      ],
    },
    intro: {
      eyebrow: 'An evening in Miami',
      button: 'Draw the curtains',
      aria: (first, second) =>
        `Draw back the curtains for ${first} and ${second}'s invitation`,
    },
    invitation: {
      lead: 'You are invited to witness',
      band: 'A note for our guests',
    },
    scripture: {
      text: 'We love each other because he loved us first.',
      reference: '1 John 4:19',
    },
    event: {
      dateLong: 'Thursday, September 30, 2027',
    },
    venue: {
      subtitle: 'A Private Tropical Estate',
      description:
        'A private wedding estate where lush tropical gardens meet timeless celebrations. From our ceremony to the last dance, every moment of the evening will unfold together in one beautiful setting.',
      garden: 'Every moment of the evening, in one garden.',
      view: 'View Venue',
      map: 'Open Map',
    },
    countdown: {
      days: 'Days',
      hours: 'Hours',
      minutes: 'Minutes',
      seconds: 'Seconds',
      today: 'Today is the day!',
      aria: 'Countdown to the wedding',
    },
    schedule: {
      heading: 'Itinerary',
      aria: 'Wedding day program',
      items: [
        { time: '3:30 PM', label: 'arrival' },
        { time: '4:00 PM', label: 'ceremony' },
        { time: '4:45 PM', label: 'cocktails' },
        { time: '5:45 PM', label: 'dinner' },
        { time: '10:00 PM', label: 'farewell' },
      ],
    },
    dress: {
      heading: 'Dress Code',
      formal: 'Formal Attire',
      intro: 'Think: one step above cocktail.',
      womenTitle: 'Women',
      menTitle: 'Men',
      avoidTitle: 'Avoid',
      women: [
        'Floor-length gown or elegant midi/maxi dress',
        'Sophisticated accessories',
      ],
      men: ['Dark suit', 'Dress shirt', 'Tie required'],
      avoid: [
        'Casual fabrics',
        'Open-toe shoes',
        'Loafers without socks (unless exceptionally stylish)',
      ],
      note: 'Please refrain from wearing white or ivory, as these colors are reserved for the bride.',
      onlyBlack: 'No other color additional to black is allowed.',
      paletteLabel: 'Suggested colour',
      palette: [{ name: 'Black', hex: '#000000' }],
    },
    rsvp: {
      title: 'Kindly Respond',
      by: 'by',
      form: 'using the form below',
      link: 'using the RSVP here',
      aria: (deadline) => `RSVP by ${deadline}`,
      note: 'We would love to know if you can join us. Please respond by',
      button: 'RSVP',
      deadline: 'August 30, 2027',
    },
    form: {
      name: 'Full name',
      email: 'Email',
      emailHint: '(we would love to send you a thank you letter)',
      optional: '(optional)',
      oneEach: 'Each person needs to send their own RSVP.',
      emailRequired: 'Please enter your email.',
      emailInvalid: 'Enter a real email address, like name@gmail.com or name@yahoo.com.',
      joining: 'Will you be joining us?',
      accept: 'Joyfully accept',
      decline: 'Regretfully decline',
      dietary: 'Dietary needs',
      allergies: '(allergies)',
      message: 'A note for the couple',
      send: 'Send RSVP',
      sending: 'Sending…',
      thanks: (name) => `Thank you, ${name}!`,
      yes: 'We can’t wait to celebrate with you.',
      no: 'We’ll miss you, and we appreciate you letting us know.',
      missing: 'The RSVP table has not been created yet.',
      error: 'Something went wrong sending your response. Please try again.',
    },
    footer: {
      love: 'With love,',
    },
  },
  es: {
    meta: {
      title: 'Edwin y Maria — Están invitados',
      description:
        'Edwin y Maria se casan. Están invitados: aquí encuentran la fecha, el lugar, el itinerario, el código de vestimenta y la confirmación.',
    },
    lang: {
      switchLabel: 'View the site in English',
      button: 'English',
    },
    nav: {
      sections: 'Secciones',
      links: [
        { href: '#invitation', label: 'Invitación' },
        { href: '#location', label: 'Lugar' },
        { href: '#schedule', label: 'Itinerario' },
        { href: '#dress-code', label: 'Vestimenta' },
        { href: '#rsvp', label: 'Confirmar' },
      ],
    },
    intro: {
      eyebrow: 'Una noche en Miami',
      button: 'Descorre las cortinas',
      aria: (first, second) =>
        `Descorre las cortinas de la invitación de ${first} y ${second}`,
    },
    invitation: {
      lead: 'Los invitamos a presenciar',
      band: 'Una nota para nuestros invitados',
    },
    scripture: {
      text: 'Nos amamos unos a otros porque él nos amó primero.',
      reference: '1 Juan 4:19',
    },
    event: {
      dateLong: 'Jueves, 30 de septiembre de 2027',
    },
    venue: {
      subtitle: 'Una finca tropical privada',
      description:
        'Una finca privada para bodas, donde los jardines tropicales se unen a una celebración atemporal. De la ceremonia al último baile, cada momento de la noche transcurrirá en un mismo lugar.',
      garden: 'Cada momento de la noche, en un mismo jardín.',
      view: 'Ver el lugar',
      map: 'Abrir el mapa',
    },
    countdown: {
      days: 'Días',
      hours: 'Horas',
      minutes: 'Minutos',
      seconds: 'Segundos',
      today: '¡Hoy es el día!',
      aria: 'Cuenta regresiva para la boda',
    },
    schedule: {
      heading: 'Itinerario',
      aria: 'Programa del día de la boda',
      items: [
        { time: '3:30 p. m.', label: 'llegada' },
        { time: '4:00 p. m.', label: 'ceremonia' },
        { time: '4:45 p. m.', label: 'cóctel' },
        { time: '5:45 p. m.', label: 'cena' },
        { time: '10:00 p. m.', label: 'despedida' },
      ],
    },
    dress: {
      heading: 'Código de vestimenta',
      formal: 'Vestimenta formal',
      intro: 'Piensen: un paso por encima del cóctel.',
      womenTitle: 'Mujeres',
      menTitle: 'Hombres',
      avoidTitle: 'Evitar',
      women: [
        'Vestido largo o vestido midi/maxi elegante',
        'Accesorios sofisticados',
      ],
      men: ['Traje oscuro', 'Camisa de vestir', 'Corbata obligatoria'],
      avoid: [
        'Telas casuales',
        'Zapatos abiertos',
        'Mocasines sin calcetines (salvo que sean excepcionalmente elegantes)',
      ],
      note: 'Por favor, absténganse de usar blanco o marfil, pues esos colores están reservados para la novia.',
      onlyBlack: 'No se permite ningún otro color además del negro.',
      paletteLabel: 'Color sugerido',
      palette: [{ name: 'Negro', hex: '#000000' }],
    },
    rsvp: {
      title: 'Les rogamos confirmar',
      by: 'antes del',
      form: 'con el formulario de abajo',
      link: 'desde este enlace',
      aria: (deadline) => `Confirmar antes del ${deadline}`,
      note: 'Nos encantaría saber si pueden acompañarnos. Por favor, respondan antes del',
      button: 'Confirmar',
      deadline: '30 de agosto de 2027',
    },
    form: {
      name: 'Nombre completo',
      email: 'Correo',
      emailHint: '(nos encantaría enviarte una carta de agradecimiento)',
      optional: '(opcional)',
      oneEach: 'Cada persona debe enviar su propia confirmación.',
      emailRequired: 'Escribe tu correo.',
      emailInvalid: 'Escribe un correo real, como nombre@gmail.com o nombre@yahoo.com.',
      joining: '¿Nos acompañarán?',
      accept: 'Acepto con alegría',
      decline: 'Lamento no poder asistir',
      dietary: 'Necesidades alimentarias',
      allergies: '(alergias)',
      message: 'Una nota para la pareja',
      send: 'Enviar confirmación',
      sending: 'Enviando…',
      thanks: (name) => `¡Gracias, ${name}!`,
      yes: 'Nos hace mucha ilusión celebrar con ustedes.',
      no: 'Los extrañaremos, y agradecemos que nos lo hayan hecho saber.',
      missing: 'La tabla de confirmaciones aún no ha sido creada.',
      error: 'Algo salió mal al enviar tu respuesta. Inténtalo de nuevo.',
    },
    footer: {
      love: 'Con amor,',
    },
  },
};
