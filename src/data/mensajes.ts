// Conteúdo do "Protocolo de Mensajes Inteligentes" (o que foi prometido na página de venda).
// Todo texto visível em espanhol neutro (tú, sem voseo/vosotros).

export type Escenario = 'visto' | 'juntos' | 'otro' | 'tiempo' | 'hijos' | 'largo';

export const escenarioLabels: Record<Escenario, string> = {
  visto: 'Me deja en visto',
  juntos: 'Vivimos juntos',
  otro: 'Hay otra persona',
  tiempo: 'Pidió tiempo / se fue',
  hijos: 'Tenemos hijos',
  largo: 'Muchos años juntos',
};

export interface Script {
  id: string;
  title: string;
  when: string;
  text: string;
  why: string;
  scenarios?: Escenario[]; // vazio = serve para todos
  canal?: 'mensaje' | 'en persona';
  avoid?: string;
}

export type PackId = 'reacercamiento' | 'valor' | 'invitacion' | 'conflictos';

export interface Pack {
  id: PackId;
  numero: number;
  title: string;
  subtitle: string;
  icon: string;
  intro: string;
  scripts: Script[];
}

export const packs: Pack[] = [
  {
    id: 'reacercamiento',
    numero: 1,
    title: 'Scripts de Reacercamiento',
    subtitle: 'Romper el hielo sin parecer desesperado',
    icon: '🧊',
    intro:
      'El primer mensaje no tiene que reconquistarla. Tiene una sola misión: que ella lo lea sin ponerse a la defensiva. Corto, tranquilo y sin pedirle nada. Si el mensaje cabe en la pantalla sin bajar, vas bien.',
    scripts: [
      {
        id: 'r1',
        title: 'El regreso tranquilo',
        when: 'Después de 2 a 4 semanas sin escribirle. Ella no te bloqueó.',
        text: 'Hola, [su nombre]. Hoy me acordé de ti y quise saber cómo estás. Espero que todo vaya bien. Un abrazo.',
        why: 'No pregunta "¿podemos hablar?" ni menciona la relación. Le deja una puerta abierta sin obligarla a nada. Si responde, perfecto; si no, no perdiste nada.',
        scenarios: ['visto', 'tiempo', 'largo'],
        avoid: 'No agregues "te extraño" ni "he pensado mucho en nosotros". Eso convierte un saludo en presión.',
      },
      {
        id: 'r2',
        title: 'La disculpa madura (sin pedir nada)',
        when: 'Si después de la ruptura le rogaste, le escribiste mucho o le reclamaste.',
        text: 'Hola, [su nombre]. Estuve pensando en estas semanas. Te presioné y te escribí más de la cuenta, y eso no estuvo bien. No te escribo para pedirte nada. Solo quería que supieras que lo entendí. Cuídate mucho.',
        why: 'Borra la última imagen que ella tiene de ti (el hombre que insiste) y la reemplaza por la de alguien que se hace cargo. Al no pedir nada, ella no tiene nada que rechazar.',
        scenarios: ['visto', 'tiempo', 'otro', 'largo'],
        avoid: 'Después de enviarlo, no escribas nada más aunque no responda. El silencio es parte del mensaje.',
      },
      {
        id: 'r3',
        title: 'El recuerdo compartido',
        when: 'Cuando ya pasó el primer contacto y la conversación quedó en buen tono.',
        text: 'Hoy pasé por [lugar que era de ustedes] y me reí solo acordándome de [momento divertido]. Que tengas un buen día.',
        why: 'Activa la nostalgia por un momento bueno, no por la relación entera. La risa pesa menos que la tristeza, y ella recuerda cómo se sentía contigo.',
        scenarios: ['tiempo', 'largo', 'visto'],
        avoid: 'Nada de "¿te acuerdas cuando éramos felices?". Un recuerdo concreto y ligero, nunca un balance de la relación.',
      },
      {
        id: 'r4',
        title: 'La pregunta práctica',
        when: 'Cuando necesitas una excusa natural y de bajo riesgo para escribirle.',
        text: 'Hola, [su nombre]. Una pregunta rápida: ¿todavía tienes el contacto de [el doctor / el mecánico / la señora que nos ayudaba]? Lo necesito para [motivo]. Gracias.',
        why: 'Es fácil de responder y no tiene carga emocional. Le permite volver a hablar contigo sin sentir que "cedió".',
        scenarios: ['visto', 'tiempo', 'largo'],
        avoid: 'Úsalo una sola vez. Si inventas excusas cada semana, ella lo nota.',
      },
      {
        id: 'r5',
        title: 'Cuando te desbloquea',
        when: 'Ella te desbloqueó, pero todavía no te escribió.',
        text: 'Hola, [su nombre]. Solo quería decirte que me alegra que estés bien. No tienes que responder. Que tengas una linda semana.',
        why: 'Desbloquear ya es una señal. Si le escribes con euforia, ella vuelve a bloquear. Este mensaje le muestra que puede tenerte cerca sin drama.',
        scenarios: ['visto'],
        avoid: 'Nunca le preguntes "¿por qué me desbloqueaste?" ni "¿por qué me tenías bloqueado?".',
      },
      {
        id: 'r6',
        title: 'Su cumpleaños o una fecha importante para ella',
        when: 'Su cumpleaños, el de su mamá o un logro de ella.',
        text: 'Feliz cumpleaños, [su nombre]. Que este año te traiga paz y muchas cosas buenas. Un abrazo grande.',
        why: 'Es el contacto más aceptado socialmente. Corto y cálido, deja una buena sensación sin abrir ningún tema.',
        scenarios: ['visto', 'tiempo', 'otro', 'largo'],
        avoid: 'No conviertas la felicitación en una declaración de amor ni mandes regalos caros.',
      },
      {
        id: 'r7',
        title: 'En casa: romper el hielo cara a cara',
        when: 'Viven juntos y el ambiente está frío. Úsalo en persona, con voz tranquila.',
        text: 'Hice café. ¿Quieres una taza?',
        why: 'Cuando viven juntos, el reacercamiento no se hace por mensajes: se hace con pequeños gestos sin pedir nada a cambio. Si dice que no, sonríes y sigues con tu día.',
        scenarios: ['juntos', 'largo'],
        canal: 'en persona',
        avoid: 'No lo uses como entrada para "hablar de lo nuestro". El gesto es el mensaje completo.',
      },
      {
        id: 'r8',
        title: 'Con hijos: el mensaje logístico impecable',
        when: 'Tienen que coordinar algo de los hijos.',
        text: 'Hola. El sábado recojo a [nombre del hijo] a las 10. Si te queda mejor otro horario, me avisas. Gracias.',
        why: 'Ella espera reproches o indirectas en cada mensaje sobre los hijos. Cuando solo encuentra respeto y puntualidad, empieza a bajar la guardia contigo.',
        scenarios: ['hijos'],
        avoid: 'Nunca uses a los hijos para mandarle recados emocionales ("los niños te extrañan en la casa").',
      },
    ],
  },
  {
    id: 'valor',
    numero: 2,
    title: 'Scripts de Valor',
    subtitle: 'Mostrar tu cambio y reavivar su interés',
    icon: '💎',
    intro:
      'Ella ya escuchó "voy a cambiar" muchas veces. Las palabras no la convencen: los hechos sí. Estos mensajes le muestran tu cambio sin anunciarlo, para que ella llegue sola a la conclusión.',
    scripts: [
      {
        id: 'v1',
        title: 'El logro sin presumir',
        when: 'Hiciste algo que ella te pedía desde hace tiempo (ejercicio, terapia, ordenar algo, un curso).',
        text: 'Hoy terminé [lo que hiciste]. Me acordé de que siempre me lo decías. Tenías razón.',
        why: 'Le das el crédito a ella. No dices "cambié": le muestras un hecho y reconoces que ella lo vio primero. Eso desarma el "tus cambios son momentáneos".',
        scenarios: ['tiempo', 'largo', 'juntos', 'visto'],
        avoid: 'No mandes fotos del gimnasio ni listas de todo lo que estás haciendo. Un hecho, una línea.',
      },
      {
        id: 'v2',
        title: 'La gratitud específica',
        when: 'Cuando hay buena conversación y quieres subir la temperatura sin presionar.',
        text: 'Hoy me di cuenta de algo: nunca te agradecí bien todo lo que hacías por la casa. Gracias, de verdad.',
        why: 'Muchas mujeres se van porque se sienten invisibles. Reconocer algo concreto le dice que ahora la ves.',
        scenarios: ['juntos', 'largo', 'hijos'],
        avoid: 'Que sea específico y corto. Un párrafo de gratitudes suena a estrategia.',
      },
      {
        id: 'v3',
        title: 'Elogiarla como madre',
        when: 'Tienen hijos y pasó algo lindo con ellos.',
        text: '[Nombre del hijo] me dijo hoy [lo que dijo]. Se nota todo lo que le has enseñado. Eres una gran mamá.',
        why: 'Es un elogio que ella no puede rechazar y que no pide nada a cambio. Conecta el presente con la familia que construyeron.',
        scenarios: ['hijos'],
      },
      {
        id: 'v4',
        title: 'Cuando ella nota tu cambio',
        when: 'Ella te dice "te veo diferente", "estás más tranquilo" o "te ves bien".',
        text: 'Gracias. Estoy trabajando en mí y me está haciendo bien.',
        why: 'Cuanto menos lo explicas, más fuerte es. Si ella quiere saber más, va a preguntar, y eso es lo que buscas.',
        avoid: 'No respondas "todo es por ti" ni "lo hago para que vuelvas". Eso convierte tu cambio en una táctica.',
      },
      {
        id: 'v5',
        title: 'Cerrar la conversación en alto',
        when: 'La charla va bien y ella está contestando con ganas.',
        text: 'Me gustó mucho hablar contigo. Tengo que irme, que descanses.',
        why: 'El que termina la conversación cuando está en su mejor momento deja ganas de más. El que la estira hasta que se apaga deja aburrimiento.',
        avoid: 'No esperes a que ella deje de responder. Sal tú primero, en el mejor momento.',
      },
      {
        id: 'v6',
        title: 'Reconocer el error con hechos',
        when: 'Ella menciona algo que hiciste mal en la relación.',
        text: 'Tienes razón. No te voy a decir que cambié; prefiero que lo veas con el tiempo.',
        why: 'Promesas ya hubo muchas. Al no prometer, le transmites seguridad y le das el control de juzgar por sí misma.',
        scenarios: ['tiempo', 'largo', 'juntos'],
      },
      {
        id: 'v7',
        title: 'Compartir algo de tu vida (no de la relación)',
        when: 'Para mantener contacto ligero cuando ya hablan de vez en cuando.',
        text: 'Hoy [algo que te pasó: arreglé el jardín / probé un restaurante nuevo / vi a un amigo después de años]. Fue un buen día.',
        why: 'Le muestra que tu vida tiene movimiento y que estás bien. A ella le atrae más el hombre que está en paz que el que está esperando.',
        scenarios: ['visto', 'tiempo', 'largo', 'otro'],
        avoid: 'No inventes planes ni salidas con otras mujeres para darle celos. Se nota y te resta respeto.',
      },
      {
        id: 'v8',
        title: 'En casa: el cambio que se ve',
        when: 'Viven juntos. No lo digas: hazlo y, si ella lo comenta, responde así.',
        text: 'Sí, quiero que la casa vuelva a ser un lugar tranquilo para los dos.',
        why: 'Ella ve todos los días si el cambio es real. Una frase corta que confirma lo que ella ya está viendo pesa más que cualquier discurso.',
        scenarios: ['juntos'],
        canal: 'en persona',
      },
    ],
  },
  {
    id: 'invitacion',
    numero: 3,
    title: 'Invitación Estratégica',
    subtitle: 'Propón encuentros que ella no querrá rechazar',
    icon: '☕',
    intro:
      'La invitación correcta es corta, concreta y fácil de aceptar: un plan pequeño, con día y hora, y una salida elegante para ella. Nada de "tenemos que hablar".',
    scripts: [
      {
        id: 'i1',
        title: 'El café de 20 minutos',
        when: 'Ya hubo 2 o 3 conversaciones buenas y ella responde con ganas.',
        text: 'Voy a estar por [zona] el [día]. Si te animas a un café de 20 minutos, me encantaría verte. Y si no puedes, no pasa nada.',
        why: '20 minutos no asusta. El "si no puedes, no pasa nada" le quita la presión y, curiosamente, hace más fácil que diga que sí.',
        scenarios: ['visto', 'tiempo', 'largo', 'otro'],
        avoid: 'No propongas una cena larga ni un lugar romántico en la primera invitación.',
      },
      {
        id: 'i2',
        title: 'La excusa concreta',
        when: 'Tienes algo de ella (un objeto, un documento) o hay algo práctico que resolver.',
        text: 'Encontré [objeto suyo] en la casa. ¿Te lo llevo o prefieres pasar tú? Si quieres, aprovechamos para un café rápido.',
        why: 'El encuentro tiene un motivo práctico, así que ella no siente que está "aceptando una cita". La parte del café es opcional y liviana.',
        scenarios: ['tiempo', 'largo'],
      },
      {
        id: 'i3',
        title: 'Plan con los hijos',
        when: 'Tienen hijos y la relación está más tranquila.',
        text: 'El domingo llevo a los niños a [lugar]. Si quieres venir, ellos estarían felices. Tú decides.',
        why: 'Ella vuelve a vivir la familia unida sin tener que hablar de la relación. Muchos reencuentros empiezan con un día normal en familia.',
        scenarios: ['hijos'],
        avoid: 'Ese día no saques el tema de la relación. Deja que el día hable por ti.',
      },
      {
        id: 'i4',
        title: 'En casa: la cena sin problemas',
        when: 'Viven juntos y la convivencia mejoró un poco.',
        text: 'El viernes cocino yo. Me gustaría que cenemos los dos, sin hablar de problemas. ¿Te parece?',
        why: 'Ponerle nombre a la regla ("sin hablar de problemas") le da seguridad. Para ella es un respiro, no una trampa.',
        scenarios: ['juntos', 'largo'],
        canal: 'en persona',
      },
      {
        id: 'i5',
        title: 'Después de un "no"',
        when: 'Ella rechazó la invitación.',
        text: 'Entendido, no te preocupes. Que tengas una buena semana.',
        why: 'Cómo reaccionas al "no" pesa más que la invitación. Si aceptas con calma, ella se queda pensando. Si insistes, confirmas que hizo bien en decir que no.',
        avoid: 'No preguntes "¿por qué?" ni propongas otra fecha en el mismo mensaje. Espera al menos una semana.',
      },
      {
        id: 'i6',
        title: 'Confirmar sin ansiedad',
        when: 'Ella aceptó. El día anterior.',
        text: 'Mañana a las [hora] en [lugar]. Nos vemos.',
        why: 'Una sola línea. No mandas tres mensajes preguntando si sigue en pie: eso transmite miedo.',
      },
      {
        id: 'i7',
        title: 'Después del encuentro',
        when: 'Esa misma noche o a la mañana siguiente.',
        text: 'Gracias por venir. La pasé muy bien.',
        why: 'Corto y seguro. Le deja la iniciativa a ella para continuar. Si quiere más, te lo va a hacer saber.',
        avoid: 'No le preguntes "¿qué sentiste?" ni "¿entonces qué somos?". Eso arruina un buen encuentro.',
      },
      {
        id: 'i8',
        title: 'El segundo encuentro',
        when: 'El primer encuentro salió bien y ella respondió con buen tono.',
        text: 'Me quedé con ganas de seguir la conversación. ¿Te gustaría [plan concreto] el [día]?',
        why: 'Sube un poco la apuesta (un plan algo más largo) apoyándote en algo que ya pasó y fue bueno.',
        scenarios: ['tiempo', 'largo', 'visto', 'otro'],
      },
    ],
  },
  {
    id: 'conflictos',
    numero: 4,
    title: 'Resolución de Conflictos',
    subtitle: 'Maneja reproches y dudas sin perder el control',
    icon: '🛡️',
    intro:
      'En una discusión, el que se altera pierde. Estos mensajes te ayudan a responder reproches, enojos y dudas con calma, para que ella vea a un hombre seguro y no al de antes.',
    scripts: [
      {
        id: 'c1',
        title: 'Cuando te reclama el pasado',
        when: 'Ella saca a la luz algo que hiciste (gritos, celos, ausencia).',
        text: 'Tienes razón en sentirte así. Te fallé en eso y no lo voy a justificar.',
        why: 'Ella espera que te defiendas, como siempre. Cuando reconoces sin excusas, la discusión pierde fuerza y ella se siente escuchada por primera vez.',
        avoid: 'No uses "sí, pero tú también…". El "pero" borra todo lo anterior.',
      },
      {
        id: 'c2',
        title: 'Cuando ella está enojada',
        when: 'Te escribe molesta o la discusión empieza a subir de tono.',
        text: 'Te escucho. Prefiero que lo hablemos con calma cuando los dos estemos tranquilos. ¿Te parece mañana?',
        why: 'No huyes del tema ni entras en la pelea. Le muestras control emocional, que es justo lo que ella sentía que te faltaba.',
      },
      {
        id: 'c3',
        title: 'Pausa antes de explotar',
        when: 'Sientes que te estás enojando y vas a decir algo de lo que te vas a arrepentir.',
        text: 'Me estoy alterando y no quiero decirte algo que no siento. Dame una hora y seguimos.',
        why: 'Reconocer tu emoción en voz alta es lo opuesto a explotar. Ella ve en tiempo real que tu carácter cambió.',
        scenarios: ['juntos', 'hijos', 'largo'],
        avoid: 'Cumple la hora. Si desapareces todo el día, se convierte en castigo.',
      },
      {
        id: 'c4',
        title: '"Tus cambios son momentáneos"',
        when: 'Ella duda de que tu cambio sea real.',
        text: 'Es normal que lo pienses, después de todo lo que pasó. No te voy a pedir que me creas. El tiempo lo va a mostrar.',
        why: 'Discutir para convencerla prueba que no cambiaste. Aceptar su duda con calma es la mejor prueba de que sí.',
      },
      {
        id: 'c5',
        title: 'Cuando la familia o las amigas se meten',
        when: 'Ella repite lo que le dicen su mamá o sus amigas.',
        text: 'Entiendo que se preocupen por ti; te quieren. Yo solo te pido que me juzgues por lo que ves de mí ahora.',
        why: 'Atacar a su familia la obliga a defenderla y a alejarse de ti. Respetarlos te pone por encima del conflicto.',
        avoid: 'Nunca digas "tu mamá te llena la cabeza" ni "tus amigas están solteras y te quieren igual".',
      },
      {
        id: 'c6',
        title: 'Cuando ella te pide una respuesta sobre la relación',
        when: 'Ella pregunta "¿y qué quieres tú?" o "¿qué esperas de esto?".',
        text: 'Quiero que estemos bien. Pero no quiero apurarte; prefiero que esto se construya bien a que se construya rápido.',
        why: 'Eres claro sobre lo que quieres, pero sin presión. Seguridad y paciencia juntas son irresistibles para alguien que tiene miedo de equivocarse.',
      },
      {
        id: 'c7',
        title: 'Disculpa por una infidelidad',
        when: 'Fuiste infiel y ella vuelve a sacar el tema.',
        text: 'Lo que hice te hizo mucho daño y lo sé. No espero que lo olvides. Si algún día decides darme la oportunidad, voy a responder a todas tus preguntas con la verdad.',
        why: 'La herida de una infidelidad no se cierra con "ya pasó". Se cierra cuando ella siente que puede preguntar sin que te defiendas.',
        avoid: 'Nunca digas "ya te pedí perdón, ¿hasta cuándo?".',
      },
      {
        id: 'c8',
        title: 'Después de una discusión fuerte',
        when: 'Al día siguiente de una pelea.',
        text: 'Ayer no me gustó cómo terminó la conversación. Lo siento por mi parte. Cuando quieras, lo hablamos tranquilos.',
        why: 'Tomar la iniciativa de reparar (sin exigir que ella también se disculpe) muestra madurez y baja la guardia de ella.',
        scenarios: ['juntos', 'hijos', 'largo', 'tiempo'],
      },
    ],
  },
];

export const allScripts: Script[] = packs.flatMap((p) => p.scripts);

export const getScriptById = (id: string): Script | undefined =>
  allScripts.find((s) => s.id === id);

export const getPackById = (id: string): Pack | undefined => packs.find((p) => p.id === id);

// ───────────────────────── "Qué responder si ella…" ─────────────────────────

export interface Respuesta {
  id: string;
  ellaDice: string;
  icon: string;
  significa: string;
  responde: string;
  alternativa?: string;
  noHagas: string;
}

export const respuestas: Respuesta[] = [
  {
    id: 'visto',
    ellaDice: 'Te deja en visto',
    icon: '👀',
    significa:
      'Leyó y decidió no responder por ahora. Puede ser enojo, miedo a reabrir el tema o simplemente que todavía no está lista. No es un "nunca".',
    responde: '(No respondas nada. Espera al menos 7 a 10 días antes de volver a escribir.)',
    alternativa:
      'Si pasaron más de 10 días, usa un mensaje nuevo y ligero, sin mencionar el visto: "Hola, [su nombre]. Espero que estés teniendo una buena semana."',
    noHagas: 'No mandes "¿?" ni "¿por qué no me respondes?". Cada mensaje insistente le confirma que hizo bien en no contestar.',
  },
  {
    id: 'seco',
    ellaDice: 'Responde seco: "ok", "jaja", "bien"',
    icon: '🧊',
    significa:
      'Está midiendo. No quiere darte esperanzas, pero tampoco te cerró la puerta: si no le interesara, no respondería.',
    responde: 'Qué bueno. Que tengas un lindo día.',
    alternativa: 'Cierra tú la conversación con buena energía y vuelve a escribir en unos días con algo distinto.',
    noHagas: 'No le reclames que está fría ("¿por qué tan seca?"). Y no intentes estirar la charla con muchas preguntas.',
  },
  {
    id: 'para_que',
    ellaDice: '"¿Para qué me escribes?"',
    icon: '🤨',
    significa: 'Se está protegiendo. Quiere saber si vienes a presionarla.',
    responde: 'Solo quería saber cómo estabas. No te escribo para pedirte nada. Cuídate.',
    noHagas: 'No respondas "porque te extraño" ni "porque necesito hablar contigo". Eso confirma su miedo.',
  },
  {
    id: 'tiempo',
    ellaDice: '"Necesito tiempo" o "necesito espacio"',
    icon: '⏳',
    significa:
      'Está agotada emocionalmente y siente que contigo cerca no puede pensar. Respetar su pedido es la forma más rápida de que vuelva a extrañarte.',
    responde: 'Lo entiendo y lo respeto. Tómate el tiempo que necesites. Aquí estoy.',
    noHagas: 'No preguntes "¿cuánto tiempo?" ni le escribas a los pocos días "¿ya lo pensaste?".',
  },
  {
    id: 'no_siente',
    ellaDice: '"Ya no siento lo mismo"',
    icon: '💔',
    significa:
      'Lo que se apagó es la forma en que se sentía en la relación, no necesariamente el cariño. Los sentimientos cambian cuando cambia la experiencia de estar contigo.',
    responde: 'Gracias por ser honesta. No te voy a pedir que sientas algo que no sientes. Respeto lo que me dices.',
    noHagas: 'No le recuerdes todo lo que hiciste por ella ni le preguntes "¿cómo puedes dejar de sentir después de tantos años?".',
  },
  {
    id: 'no_suficiente',
    ellaDice: '"Te quiero, pero no es suficiente"',
    icon: '🥀',
    significa:
      'Todavía hay amor. Lo que falta es confianza en que estar contigo va a ser distinto. Esa frase deja una puerta abierta.',
    responde: 'Entiendo. Yo también quiero que, si algún día volvemos, sea distinto. No te voy a presionar.',
    noHagas: 'No intentes demostrarle en ese momento que sí es suficiente. Discutir sus sentimientos la aleja.',
  },
  {
    id: 'amigos',
    ellaDice: '"Mejor quedemos como amigos"',
    icon: '🤝',
    significa: 'Quiere mantener el contacto sin el peso de la relación. Es una zona segura para ella.',
    responde: 'Prefiero que estemos bien antes que mal. Por ahora, está bien así.',
    alternativa:
      'Acepta con calma, pero no te conviertas en su confidente: no escuches sus problemas con otros hombres ni estés disponible todo el tiempo.',
    noHagas: 'No respondas "yo no puedo ser tu amigo" con dramatismo, ni aceptes ser su paño de lágrimas.',
  },
  {
    id: 'otro',
    ellaDice: '"Estoy con alguien más"',
    icon: '🧍',
    significa:
      'Duele, pero muchas relaciones nuevas después de una ruptura son una forma de llenar un vacío. Tu mejor arma es no ser parte del drama.',
    responde: 'Gracias por decírmelo. Te deseo que estés bien.',
    noHagas: 'No preguntes quién es, no lo compares contigo y no le escribas a él. Y nada de "él no te conoce como yo".',
  },
  {
    id: 'momentaneo',
    ellaDice: '"Tus cambios son momentáneos" / "No creo que cambies"',
    icon: '🔁',
    significa: 'Ya escuchó promesas antes. Su duda es lógica, y en el fondo te está pidiendo pruebas con el tiempo.',
    responde: 'Es normal que lo pienses. No te voy a pedir que me creas. El tiempo lo va a mostrar.',
    noHagas: 'No hagas una lista de todo lo que cambiaste. Las palabras son justo lo que ella no cree.',
  },
  {
    id: 'no_escribas',
    ellaDice: '"No me escribas más"',
    icon: '🚫',
    significa: 'Se siente presionada. Respetarlo al pie de la letra es lo único que puede cambiar su imagen de ti.',
    responde: 'Está bien, lo respeto. Te deseo lo mejor.',
    alternativa:
      'Después de esto, silencio total por un mínimo de 30 días. Si tienen hijos, solo mensajes de logística, cortos y amables.',
    noHagas: 'No le escribas "solo una última cosa". Cada mensaje después de su pedido borra lo que construiste.',
  },
  {
    id: 'reproche',
    ellaDice: 'Te reprocha cosas del pasado',
    icon: '⚡',
    significa:
      'Está sacando heridas que no se cerraron. Que te lo diga es buena señal: todavía le importa lo que pasó entre ustedes.',
    responde: 'Tienes razón en sentirte así. Te fallé en eso y no lo voy a justificar.',
    noHagas: 'No te defiendas ni le recuerdes lo que ella hizo mal. Hoy escuchas; los dos lados se hablan más adelante.',
  },
  {
    id: 'mejor',
    ellaDice: '"Te mereces a alguien mejor que yo"',
    icon: '🪞',
    significa: 'Es una forma suave de alejarse sin herirte, o una señal de culpa. No es un rechazo a ti como hombre.',
    responde: 'Gracias por decirlo. Yo sé lo que valoro, y no te voy a presionar.',
    noHagas: 'No respondas "no hay nadie mejor que tú" ni le ruegues. Eso refuerza su decisión.',
  },
  {
    id: 'ella_escribe',
    ellaDice: 'Ella te escribe primero o se pone cariñosa',
    icon: '💬',
    significa:
      'Señal positiva. Te está probando: quiere ver si eres el de antes o si algo cambió.',
    responde: 'Qué lindo saber de ti. ¿Cómo has estado?',
    alternativa:
      'Responde con calidez, pero a tu ritmo (no en 10 segundos) y cierra tú la conversación cuando esté en su mejor momento.',
    noHagas: 'No le saques el tema de la relación en ese momento ni le preguntes "¿esto significa que vamos a volver?".',
  },
];

// ───────────────────────── "Qué NUNCA decir" ─────────────────────────

export interface NuncaDecir {
  frase: string;
  porQue: string;
  mejor: string;
}

export const nuncaDecir: NuncaDecir[] = [
  {
    frase: '"No puedo vivir sin ti."',
    porQue: 'Le pone sobre los hombros tu bienestar. Ella se siente responsable y presionada, y la presión aleja.',
    mejor: 'No digas nada sobre tu dolor. Muestra que estás de pie.',
  },
  {
    frase: '"Por favor, dame otra oportunidad."',
    porQue: 'Rogar te pone por debajo de ella. Nadie se siente atraído por quien suplica.',
    mejor: 'Construye la oportunidad con hechos y deja que ella te la ofrezca.',
  },
  {
    frase: '"¿Por qué me dejaste en visto?"',
    porQue: 'Le confirma que estás pendiente del celular y que su silencio te controla.',
    mejor: 'Silencio. Vuelve a escribir días después con algo nuevo y ligero.',
  },
  {
    frase: '"¿Ya estás con otro?"',
    porQue: 'Celos y control: justo lo que muchas mujeres dicen que las hizo irse.',
    mejor: 'No preguntes. Si ella quiere contártelo, lo hará.',
  },
  {
    frase: '"Cambié, te lo juro."',
    porQue: 'Ya escuchó promesas antes. Jurarlo suena igual que todas las veces anteriores.',
    mejor: '"No te voy a pedir que me creas. El tiempo lo va a mostrar."',
  },
  {
    frase: '"Después de todo lo que hice por ti…"',
    porQue: 'Convierte el amor en una deuda. Ella escucha reproche, no amor.',
    mejor: 'Habla de lo que valoras de ella, no de lo que tú diste.',
  },
  {
    frase: '"Tu mamá (o tus amigas) te llenan la cabeza."',
    porQue: 'La obligas a defenderlas, y en esa defensa se aleja de ti.',
    mejor: '"Entiendo que se preocupen por ti. Solo te pido que me juzgues por lo que ves ahora."',
  },
  {
    frase: '"Solo quiero hablar cinco minutos."',
    porQue: 'Repetido, suena a trampa: ella sabe que nunca son cinco minutos.',
    mejor: 'Invitaciones concretas, cortas y con salida fácil (ver Paquete 3).',
  },
  {
    frase: '"Estoy yendo al gimnasio / a terapia por ti."',
    porQue: 'Tu cambio deja de ser real y pasa a ser una táctica para recuperarla.',
    mejor: 'Hazlo por ti. Si ella lo nota, responde: "Estoy trabajando en mí."',
  },
  {
    frase: '"Ok, como quieras." (con rencor)',
    porQue: 'La pasivo-agresividad se nota aunque sean tres palabras. Le muestra resentimiento.',
    mejor: '"Entendido, no te preocupes. Que tengas una buena semana."',
  },
  {
    frase: 'Mensajes largos a las 2 de la mañana.',
    porQue: 'De madrugada todos escribimos desde la herida. Ella lo lee al día siguiente con la cabeza fría.',
    mejor: 'Escríbelo en tus notas, no se lo mandes. Al día siguiente, decide con calma.',
  },
  {
    frase: '"¿Todavía me quieres?"',
    porQue: 'La obliga a definirse cuando todavía no está lista, y lo más fácil para ella es decir que no.',
    mejor: 'No preguntes por sus sentimientos. Crea momentos buenos y deja que ella los sienta.',
  },
  {
    frase: '"Los niños preguntan por qué no estás en la casa."',
    porQue: 'Usar a los hijos para generarle culpa la hace sentir manipulada y le da razones para alejarse.',
    mejor: 'Mensajes sobre los hijos: solo logística, puntuales y respetuosos.',
  },
  {
    frase: '"Si no vuelves, me voy a hacer daño."',
    porQue: 'Es una amenaza, aunque no lo sea en tu intención. Ella se asusta y se aleja.',
    mejor: 'Si sientes que no puedes con el dolor, busca ayuda profesional en tu país hoy mismo. Tu vida vale.',
  },
];

// ───────────────────────── "Sophia dice" ─────────────────────────

export const sophiaTips: string[] = [
  'Antes de mandar cualquier mensaje, léelo como si fueras ella. Si te sentirías presionado, no lo envíes.',
  'Tu ansiedad escribe mensajes largos. Tu seguridad escribe mensajes cortos.',
  'No midas tu día por si está en línea o vio tu historia. Mídelo por lo que hiciste por ti.',
  'Un "no" tranquilo hoy vale más que diez "sí" forzados. Respetar su ritmo es lo que la hace volver a confiar.',
  'Lo que ella necesita ver no es que la extrañas. Es que puedes estar bien, y aun así la eliges.',
  'Cuando una conversación va muy bien, termínala tú. Deja ganas de más.',
  'Si te equivocaste y le escribiste de más, no lo arregles con otro mensaje. Arréglalo con silencio.',
  'Escribe tus mensajes en las notas del celular primero. Envíalos solo si al día siguiente te siguen pareciendo buenos.',
  'Las palabras se olvidan; los cambios que ella ve se quedan. Haz más de lo que dices.',
  'Hoy no tienes que reconquistarla. Hoy solo tienes que no dar un paso atrás.',
];
