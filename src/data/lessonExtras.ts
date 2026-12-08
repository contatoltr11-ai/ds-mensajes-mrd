// Extras interativos de cada aula do módulo 1: Sophia dice, mini quiz, checklist
// e a resposta personalizada para cada pergunta de reflexão.

export interface QuizQ {
  id: string;
  pregunta: string;
  opciones: string[];
  correcta: number;
  explicacion: string;
}

export interface LessonExtra {
  sophia: string;
  quiz: QuizQ[];
  checklist: { id: string; text: string }[];
  // feedback[questionId][value] = texto personalizado
  feedback: Record<string, Record<string, string>>;
  related?: { label: string; to: string }[];
}

export const lessonExtras: Record<number, LessonExtra> = {
  1: {
    sophia:
      'Muchos hombres me escriben "no sé por qué se fue". Casi siempre lo saben, pero duele mirarlo. Esta lección no es para culparte: es para que dejes de adivinar.',
    quiz: [
      {
        id: 'q1a',
        pregunta: 'Ella dice "necesito tiempo". ¿Qué significa casi siempre?',
        opciones: [
          'Que ya no te quiere',
          'Que está agotada y necesita espacio para pensar',
          'Que tienes que convencerla rápido',
        ],
        correcta: 1,
        explicacion:
          'Es cansancio emocional, no un "nunca". Si la presionas, confirmas su decisión; si respetas el espacio, le das la oportunidad de extrañarte.',
      },
      {
        id: 'q1b',
        pregunta: '¿Cuál es el primer paso antes de escribirle cualquier cosa?',
        opciones: [
          'Entender qué la hizo irse',
          'Mandarle un mensaje largo explicando todo',
          'Preguntarle a sus amigas qué piensa',
        ],
        correcta: 0,
        explicacion:
          'Sin diagnóstico, cualquier mensaje es un tiro al aire. Con diagnóstico, sabes qué mostrarle y qué evitar.',
      },
    ],
    checklist: [
      { id: 'l1c1', text: 'Hice el test interactivo de la sección 1.3' },
      { id: 'l1c2', text: 'Completé mi diagnóstico personalizado' },
      { id: 'l1c3', text: 'Escribí en mis notas cuál fue mi error principal' },
      { id: 'l1c4', text: 'Silencié su chat para dejar de revisar si está en línea' },
    ],
    feedback: {
      motivo_principal: {
        otro_hombre:
          'Sophia: cuando hay otra persona, la peor jugada es competir o atacarlo. Tu ventaja es la calma: que ella compare, en silencio, al hombre seguro que eres hoy con el drama que está viviendo.',
        falta_atencion:
          'Sophia: si ella se sintió invisible, las palabras no la van a convencer. Lo que la convence son detalles concretos que muestren que ahora la ves. El Paquete 2 (Valor) es para ti.',
        comunicacion:
          'Sophia: cuando el problema fue la comunicación, cada mensaje que le mandes ahora es una prueba. Cortos, tranquilos y sin reproches. Empieza leyendo "Qué NUNCA decir".',
        no_se:
          'Sophia: no saber el motivo es más común de lo que crees. Haz el test 1.3 y tu diagnóstico. En 5 minutos vas a tener mucha más claridad.',
      },
      ultimo_mensaje: {
        si: 'Sophia: que te responda es una puerta abierta. Cuídala: no la llenes de mensajes. Uno bueno cada pocos días vale más que diez seguidos.',
        no: 'Sophia: el visto duele, pero no es un "nunca". No le escribas otra vez por ahora. Mira "Qué responder si ella te deja en visto".',
        hace_tiempo:
          'Sophia: el tiempo que pasó juega a tu favor: ella ya no tiene fresca la última pelea. Estás listo para un primer contacto suave como "El regreso tranquilo".',
      },
      otro_hombre: {
        si: 'Sophia: no le preguntes por él ni le escribas a él. Muchas relaciones que empiezan justo después de una ruptura son para llenar un vacío. Tu trabajo es ser la opción tranquila.',
        no: 'Sophia: perfecto, entonces tu foco está 100% en cómo ella te ve a ti. Esa parte sí la puedes cambiar.',
        no_se:
          'Sophia: no investigues. Revisar sus redes o preguntar a sus amigas solo aumenta tu ansiedad y, si ella se entera, te resta mucho.',
      },
    },
    related: [
      { label: 'Hacer mi diagnóstico', to: '/diagnostico' },
      { label: 'Qué NUNCA decir', to: '/nunca-decir' },
    ],
  },
  2: {
    sophia:
      'Los gatillos no son trucos. Son formas de que ella vuelva a sentir lo que sentía al principio: que eres alguien que vale la pena, que tiene su vida y que la hace sentir bien.',
    quiz: [
      {
        id: 'q2a',
        pregunta: '¿Qué activa la "escasez emocional"?',
        opciones: [
          'Ignorarla para que sufra',
          'Dejar de estar disponible todo el tiempo porque tienes tu propia vida',
          'Darle celos con otras mujeres',
        ],
        correcta: 1,
        explicacion:
          'La escasez no es castigo ni juego. Es que tu vida tenga movimiento propio, así tu atención vuelve a tener valor.',
      },
      {
        id: 'q2b',
        pregunta: '¿Cuál es la forma correcta de usar la nostalgia?',
        opciones: [
          'Recordarle todo lo que perdió',
          'Mandarle fotos viejas de los dos',
          'Mencionar un recuerdo concreto y ligero, sin hablar de la relación',
        ],
        correcta: 2,
        explicacion: 'Un recuerdo pequeño y divertido despierta la emoción. Un balance de la relación despierta defensas.',
      },
    ],
    checklist: [
      { id: 'l2c1', text: 'Elegí una actividad para mí que voy a hacer esta semana' },
      { id: 'l2c2', text: 'Anoté 3 recuerdos buenos y concretos que compartimos' },
      { id: 'l2c3', text: 'Identifiqué un cambio real que ella puede ver en mí' },
    ],
    feedback: {
      contacto_actual: {
        diario:
          'Sophia: si se ven o hablan a diario, el gatillo más fuerte para ti es la transformación visible. Ella ve todos los días si el cambio es real.',
        semanal:
          'Sophia: con contacto frecuente, cuida no ser siempre tú quien inicia. Deja que ella también dé pasos.',
        ocasional:
          'Sophia: el contacto ocasional es ideal para la nostalgia controlada: un recuerdo ligero de vez en cuando, sin presión.',
        sin_contacto:
          'Sophia: sin contacto, la escasez ya está activa. Usa este tiempo para trabajar en ti; cuando llegue el momento, el Paquete 1 tiene tu primer mensaje.',
      },
      gatillo_identificado: {
        escasez:
          'Sophia: buena elección si antes estabas siempre disponible. Recuerda: escasez es tener tu vida, no ignorarla.',
        nostalgia:
          'Sophia: la nostalgia funciona mejor cuando ya hay algo de contacto. Mira el script "El recuerdo compartido" del Paquete 1.',
        transformacion:
          'Sophia: la transformación es el gatillo más poderoso a largo plazo. Un solo hecho visible vale más que mil promesas.',
      },
    },
    related: [{ label: 'Scripts de Valor', to: '/mensajes/valor' }],
  },
  3: {
    sophia:
      'El primer mensaje no tiene que lograr nada más que esto: que ella lo lea sin ponerse a la defensiva. Si lo consigues, ganaste el día.',
    quiz: [
      {
        id: 'q3a',
        pregunta: '¿Cuál de estos es un buen primer mensaje?',
        opciones: [
          '"Te extraño mucho, ¿podemos hablar?"',
          '"Hola, hoy me acordé de ti. Espero que estés bien. Un abrazo."',
          '"¿Por qué no me respondes?"',
        ],
        correcta: 1,
        explicacion: 'Corto, cálido y sin pedirle nada. No le da nada que rechazar.',
      },
      {
        id: 'q3b',
        pregunta: 'Mandaste el primer mensaje y no respondió en 2 días. ¿Qué haces?',
        opciones: ['Le escribo otra vez para ver si lo vio', 'Nada. Espero al menos una semana', 'Le escribo a una amiga de ella'],
        correcta: 1,
        explicacion: 'El silencio después de tu mensaje es parte de la estrategia. Insistir borra el efecto del primer mensaje.',
      },
    ],
    checklist: [
      { id: 'l3c1', text: 'Elegí mi primer mensaje del Paquete 1' },
      { id: 'l3c2', text: 'Revisé mi mensaje con el revisor de esta lección' },
      { id: 'l3c3', text: 'Decidí el día y la hora para enviarlo (de día, nunca de noche)' },
    ],
    feedback: {
      cuando_contactar: {
        despues_contacto_cero:
          'Sophia: muy bien. Respetar el tiempo le da a ella espacio para extrañarte y a ti para llegar tranquilo.',
        esta_semana:
          'Sophia: antes de enviarlo, revisa tu diagnóstico. Si le rogaste o discutieron hace poco, espera al menos 21 días.',
        cuando_listo:
          'Sophia: "listo" significa que puedes enviar el mensaje y soltar el celular, sin esperar la respuesta cada minuto. Si todavía no puedes, espera un poco más.',
      },
    },
    related: [{ label: 'Scripts de Reacercamiento', to: '/mensajes/reacercamiento' }],
  },
  4: {
    sophia:
      'Escalar no es apurar. Es subir un escalón solo cuando ella ya subió el anterior contigo.',
    quiz: [
      {
        id: 'q4a',
        pregunta: 'La conversación va muy bien. ¿Qué es lo mejor?',
        opciones: ['Seguir hasta que ella deje de responder', 'Cerrarla tú en el mejor momento', 'Preguntarle si quiere volver'],
        correcta: 1,
        explicacion: 'Quien cierra en el mejor momento deja ganas de más.',
      },
      {
        id: 'q4b',
        pregunta: '¿Cuál es una señal de que ella está invirtiendo en la conversación?',
        opciones: ['Responde "ok"', 'Te hace preguntas y retoma temas', 'Tarda días en responder'],
        correcta: 1,
        explicacion: 'Cuando ella pregunta y retoma temas, está poniendo energía de su parte. Ahí puedes subir un poco.',
      },
    ],
    checklist: [
      { id: 'l4c1', text: 'Cerré al menos una conversación en buen momento' },
      { id: 'l4c2', text: 'Envié un mensaje del Paquete 2 (Valor)' },
      { id: 'l4c3', text: 'Identifiqué 2 señales de interés en sus respuestas' },
    ],
    feedback: {
      nivel_confianza: {
        muy_confiado:
          'Sophia: me alegra. Cuida que la confianza no se convierta en apuro: sigue la regla de subir un escalón a la vez.',
        algo_confiado:
          'Sophia: es lo normal. Practica con los scripts del Paquete 2 y cierra tú las conversaciones. La confianza llega con la práctica.',
        poco_confiado:
          'Sophia: no hay prisa. Escribe tus mensajes en las notas primero y envíalos solo si al día siguiente te siguen pareciendo buenos.',
      },
    },
    related: [{ label: 'Qué responder si ella…', to: '/respuestas' }],
  },
  5: {
    sophia:
      'Cuando ella empieza a ceder, muchos hombres se apuran y lo arruinan. Este es el momento de más calma, no de menos.',
    quiz: [
      {
        id: 'q5a',
        pregunta: 'Ella te escribe primero y está cariñosa. ¿Qué haces?',
        opciones: [
          'Le pregunto si esto significa que vamos a volver',
          'Respondo con calidez, a mi ritmo, y no hablo de la relación todavía',
          'No le respondo para darle escasez',
        ],
        correcta: 1,
        explicacion: 'Te está probando. Calidez sin presión es lo que confirma que algo cambió en ti.',
      },
      {
        id: 'q5b',
        pregunta: 'Ella te reprocha algo del pasado. ¿Qué respondes?',
        opciones: ['"Sí, pero tú también…"', '"Tienes razón. Te fallé en eso y no lo voy a justificar."', 'Cambio de tema'],
        correcta: 1,
        explicacion: 'Reconocer sin excusas desarma la discusión y la hace sentirse escuchada.',
      },
    ],
    checklist: [
      { id: 'l5c1', text: 'Leí "Qué responder si ella…" completo' },
      { id: 'l5c2', text: 'Practiqué el script "Cuando te reclama el pasado"' },
      { id: 'l5c3', text: 'Me comprometí a no preguntar "¿qué somos?" todavía' },
    ],
    feedback: {
      punto_quiebre: {
        mucho:
          'Sophia: entonces deja que ella lo descubra sola. No lo anuncies: cuando ella lo note, responde con "Estoy trabajando en mí".',
        algo: 'Sophia: elige un cambio y hazlo muy visible y constante. Uno sostenido vale más que cinco a medias.',
        poco: 'Sophia: está bien empezar ahora. Elige hoy una sola cosa (tu calma, tu salud, tu tiempo con los hijos) y sostenla 21 días.',
      },
    },
    related: [{ label: 'Resolución de Conflictos', to: '/mensajes/conflictos' }],
  },
  6: {
    sophia:
      'El reencuentro no es una negociación. No vas a convencerla en una cena. Vas a recordarle cómo se siente estar contigo.',
    quiz: [
      {
        id: 'q6a',
        pregunta: '¿Cuál es la mejor primera invitación?',
        opciones: ['Una cena larga en el restaurante de su aniversario', 'Un café de 20 minutos con una salida fácil', 'Ir a su casa sin avisar'],
        correcta: 1,
        explicacion: 'Corto y fácil de aceptar. Un buen café lleva a un segundo encuentro.',
      },
      {
        id: 'q6b',
        pregunta: 'Después del encuentro, ¿qué le escribes?',
        opciones: ['"¿Qué sentiste? ¿Qué somos ahora?"', '"Gracias por venir. La pasé muy bien."', 'Nada por una semana'],
        correcta: 1,
        explicacion: 'Corto y seguro. Le deja la iniciativa para continuar.',
      },
    ],
    checklist: [
      { id: 'l6c1', text: 'Elegí mi invitación del Paquete 3' },
      { id: 'l6c2', text: 'Revisé mi invitación con el revisor de esta lección' },
      { id: 'l6c3', text: 'Preparé mi respuesta por si me dice que no' },
    ],
    feedback: {},
    related: [{ label: 'Invitación Estratégica', to: '/mensajes/invitacion' }],
  },
  7: {
    sophia:
      'Volver es la mitad del camino. La otra mitad es que ella sienta, todos los días, que valió la pena darte otra oportunidad.',
    quiz: [
      {
        id: 'q7a',
        pregunta: 'Ella volvió. ¿Qué es lo más peligroso ahora?',
        opciones: ['Seguir esforzándome', 'Relajarme y volver a la rutina de antes', 'Hablar de lo que pasó'],
        correcta: 1,
        explicacion: 'La recaída en la rutina es la trampa número uno. El esfuerzo que la trajo de vuelta es el que la mantiene.',
      },
      {
        id: 'q7b',
        pregunta: 'Ella vuelve a sacar un tema de la ruptura. ¿Qué haces?',
        opciones: ['"Ya hablamos de eso, déjalo atrás"', 'Escucho sin defenderme y respondo con calma', 'Me enojo porque dijimos que empezábamos de cero'],
        correcta: 1,
        explicacion: 'Las heridas se cierran cuando ella puede hablar de ellas sin que te defiendas.',
      },
    ],
    checklist: [
      { id: 'l7c1', text: 'Escribí 3 cambios que me comprometo a mantener' },
      { id: 'l7c2', text: 'Agendé un momento a solas con ella cada semana' },
      { id: 'l7c3', text: 'Acordamos cómo vamos a manejar las discusiones' },
    ],
    feedback: {},
  },
};

// Revisor de mensagem: dá retorno sobre um texto que o cliente escreveu.
export interface ReviewItem {
  ok: boolean;
  text: string;
}

const riesgos: { re: RegExp; text: string }[] = [
  { re: /extra[ñn]o|no puedo vivir|sin ti/i, text: 'Hablas de tu dolor ("te extraño", "sin ti"). Eso la presiona. Quítalo.' },
  { re: /por favor|te (lo )?ruego|dame (otra|una) oportunidad/i, text: 'Suena a súplica ("por favor", "oportunidad"). Mejor mostrar que estás bien.' },
  { re: /cambi[eé]|te (lo )?juro|prometo/i, text: 'Prometes o anuncias tu cambio. Deja que ella lo vea con el tiempo.' },
  { re: /\bvolver\b|\bvolvamos\b|nosotros|lo nuestro|relaci[oó]n/i, text: 'Mencionas la relación. En esta etapa, es mejor no tocar el tema.' },
  { re: /por qu[eé] no|visto|no me respondes|me ignoras/i, text: 'Hay reclamo por su silencio. Eso confirma que estás pendiente del celular.' },
  { re: /\bamor\b|mi vida|mi reina|bebé/i, text: 'Usas apodos de pareja. Todavía es pronto: usa su nombre.' },
  { re: /despu[eé]s de todo|todo lo que hice/i, text: 'Suena a reproche ("después de todo lo que hice"). Quítalo.' },
  { re: /tenemos que hablar|necesito hablar/i, text: '"Tenemos que hablar" activa sus defensas. Propón algo concreto y ligero.' },
];

export const reviewMessage = (text: string): ReviewItem[] => {
  const t = text.trim();
  if (!t) return [];
  const items: ReviewItem[] = [];
  riesgos.forEach((r) => {
    if (r.re.test(t)) items.push({ ok: false, text: r.text });
  });
  if (t.length > 220) items.push({ ok: false, text: `Es largo (${t.length} caracteres). Intenta dejarlo en menos de 220.` });
  else items.push({ ok: true, text: 'Buen largo: se lee de un vistazo.' });
  if ((t.match(/\?/g) || []).length > 1) items.push({ ok: false, text: 'Tiene varias preguntas. Una o ninguna es mejor.' });
  if ((t.match(/!/g) || []).length > 2) items.push({ ok: false, text: 'Demasiados signos de exclamación. Suena ansioso.' });
  if (items.every((i) => i.ok)) items.push({ ok: true, text: 'No tiene frases de riesgo. Si es corto y tranquilo, está listo.' });
  return items;
};

// Perguntas de texto que recebem o revisor.
export const reviewedQuestions = ['primer_mensaje', 'propuesta_reencuentro'];
