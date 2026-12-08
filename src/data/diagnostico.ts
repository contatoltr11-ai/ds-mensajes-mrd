// Diagnóstico do caso: perguntas + regras que devolvem um plano personalizado.
import { getScriptById, Script } from './mensajes';

export interface DiagOption {
  value: string;
  label: string;
  icon?: string;
}

export interface DiagQuestion {
  id: keyof DiagAnswers;
  question: string;
  help?: string;
  options: DiagOption[];
}

export interface DiagAnswers {
  situacion: string;
  tiempo: string;
  contacto: string;
  frase: string;
  despues: string;
  hijos: string;
  error: string;
}

export const diagQuestions: DiagQuestion[] = [
  {
    id: 'situacion',
    question: '¿Cuál describe mejor tu situación hoy?',
    options: [
      { value: 'visto', label: 'Me deja en visto o me bloqueó', icon: '👀' },
      { value: 'juntos', label: 'Vivimos juntos, pero me siento invisible', icon: '🏠' },
      { value: 'otro', label: 'Ella está con otra persona', icon: '🧍' },
      { value: 'tiempo', label: 'Me pidió tiempo, se fue o me pidió que me fuera', icon: '🚪' },
      { value: 'largo', label: 'Muchos años juntos y dice que dejó de sentir', icon: '🕰️' },
    ],
  },
  {
    id: 'tiempo',
    question: '¿Hace cuánto tiempo se separaron (o empezó la distancia)?',
    options: [
      { value: 'semana', label: 'Menos de una semana' },
      { value: 'mes', label: 'Entre 1 y 4 semanas' },
      { value: 'tres', label: 'Entre 1 y 3 meses' },
      { value: 'seis', label: 'Entre 3 y 6 meses' },
      { value: 'mas', label: 'Más de 6 meses' },
    ],
  },
  {
    id: 'contacto',
    question: '¿Cómo está el contacto entre ustedes ahora?',
    options: [
      { value: 'bloqueado', label: 'Me tiene bloqueado', icon: '🚫' },
      { value: 'visto', label: 'Lee mis mensajes, pero no responde', icon: '👀' },
      { value: 'seco', label: 'Responde, pero seca y corta', icon: '🧊' },
      { value: 'normal', label: 'Hablamos normal (por la casa, los hijos o el trabajo)', icon: '💬' },
      { value: 'nada', label: 'No le he escrito desde la ruptura', icon: '🤐' },
    ],
  },
  {
    id: 'frase',
    question: '¿Qué fue lo último importante que ella te dijo?',
    options: [
      { value: 'tiempo', label: '"Necesito tiempo" o "necesito espacio"' },
      { value: 'no_siente', label: '"Ya no siento lo mismo"' },
      { value: 'no_suficiente', label: '"Te quiero, pero no es suficiente"' },
      { value: 'amigos', label: '"Mejor quedemos como amigos"' },
      { value: 'no_escribas', label: '"No me escribas más"' },
      { value: 'nada', label: 'No dijo nada claro, solo se alejó' },
    ],
  },
  {
    id: 'despues',
    question: 'Después de la ruptura, ¿qué hiciste?',
    help: 'Responde con sinceridad. Nadie más va a ver esto.',
    options: [
      { value: 'rogue', label: 'Le escribí mucho, le rogué o lloré' },
      { value: 'discuti', label: 'Le reclamé o discutimos' },
      { value: 'cero', label: 'Me alejé y no le escribí (contacto cero)' },
      { value: 'normal', label: 'Traté de actuar normal' },
    ],
  },
  {
    id: 'hijos',
    question: '¿Tienen hijos en común?',
    options: [
      { value: 'si', label: 'Sí' },
      { value: 'no', label: 'No' },
    ],
  },
  {
    id: 'error',
    question: 'Si tuvieras que nombrar tu error principal en la relación, ¿cuál sería?',
    options: [
      { value: 'celos', label: 'Celos o control' },
      { value: 'caracter', label: 'Mal carácter, gritos o explosiones' },
      { value: 'ausencia', label: 'Ausencia: trabajo, frialdad, poca atención' },
      { value: 'descuido', label: 'Me descuidé y me volví predecible' },
      { value: 'infidelidad', label: 'Fui infiel' },
      { value: 'no_se', label: 'No estoy seguro' },
    ],
  },
];

export type Fase = 'pausa' | 'contacto' | 'presencia' | 'reacercamiento';

export interface DiagResult {
  perfil: { titulo: string; texto: string; icon: string };
  fase: { id: Fase; titulo: string; texto: string; dias?: number };
  mensaje: Script;
  mensajeAlterno?: Script;
  noHacer: string[];
  plan: { dia: string; accion: string }[];
  errorTip: { titulo: string; texto: string };
  respuestaId: string; // id em respuestas para "si ella responde…"
}

const perfiles: Record<string, DiagResult['perfil']> = {
  visto: {
    icon: '👀',
    titulo: 'El hombre en visto',
    texto:
      'Ella cerró el canal para protegerse. Cada mensaje que no responde le confirma que tiene el control. Tu trabajo ahora no es convencerla: es dejar de ser alguien de quien tiene que protegerse.',
  },
  juntos: {
    icon: '🏠',
    titulo: 'Desconocidos bajo el mismo techo',
    texto:
      'Comparten casa, pero ella ya se fue por dentro. La ventaja es que te ve todos los días: tu cambio no necesita mensajes, necesita constancia. El error sería convertir cada momento juntos en una conversación sobre la relación.',
  },
  otro: {
    icon: '🧍',
    titulo: 'Ella está con otra persona',
    texto:
      'Duele, y es normal querer competir. Pero competir te pone en el lugar del ex desesperado. Lo que más pesa ahora es que ella compare, en silencio, al hombre tranquilo y seguro que eres hoy con lo que está viviendo.',
  },
  tiempo: {
    icon: '🚪',
    titulo: 'Te pidió tiempo y distancia',
    texto:
      'Ella necesita aire para pensar, y mientras te sienta encima no puede extrañarte. Respetar ese espacio (de verdad) es lo que abre la puerta al reencuentro.',
  },
  largo: {
    icon: '🕰️',
    titulo: 'Muchos años y "ya no siente lo mismo"',
    texto:
      'En las relaciones largas el amor no se acaba de un día para otro: se apaga por la rutina y por sentirse invisible. Lo que se apagó puede volver a encenderse cuando ella vuelve a sentir que la ven y que estar contigo es distinto.',
  },
};

const errorTips: Record<string, DiagResult['errorTip']> = {
  celos: {
    titulo: 'Tu cambio más visible: confianza',
    texto:
      'No preguntes dónde está ni con quién. No revises sus redes. Cada vez que sientas el impulso, escríbelo en tus notas y no actúes. Ella va a notar la diferencia antes de que tú se la digas.',
  },
  caracter: {
    titulo: 'Tu cambio más visible: calma',
    texto:
      'Usa el script "Pausa antes de explotar" (Paquete 4) cada vez que sientas que subes el tono. Una sola discusión manejada con calma vale más que cien promesas.',
  },
  ausencia: {
    titulo: 'Tu cambio más visible: presencia',
    texto:
      'Ella no necesita que trabajes más: necesita sentirse vista. Detalles pequeños y concretos (escuchar sin mirar el celular, recordar algo que te contó) muestran el cambio sin decirlo.',
  },
  descuido: {
    titulo: 'Tu cambio más visible: tu vida',
    texto:
      'Retoma algo que dejaste: ejercicio, un hobby, amigos, tu fe. No para mostrárselo, sino para volver a ser el hombre del que ella se enamoró.',
  },
  infidelidad: {
    titulo: 'Tu cambio más visible: transparencia',
    texto:
      'La confianza rota se reconstruye con verdad y paciencia. Responde sus preguntas sin defenderte y nunca le digas que "ya debería haberlo superado".',
  },
  no_se: {
    titulo: 'Tu primer paso: entender qué pasó',
    texto:
      'Haz la Lección 1 y el test de la sección 1.3. Saber por qué se fue cambia por completo qué mensaje enviarle.',
  },
};

export const generarDiagnostico = (a: DiagAnswers): DiagResult => {
  const perfil = perfiles[a.situacion] || perfiles.tiempo;
  const tieneHijos = a.hijos === 'si';
  const reciente = a.tiempo === 'semana' || a.tiempo === 'mes';
  const presiono = a.despues === 'rogue' || a.despues === 'discuti';

  // ── Fase
  let fase: DiagResult['fase'];
  if (a.situacion === 'juntos' || (a.contacto === 'normal' && tieneHijos)) {
    fase = {
      id: 'presencia',
      titulo: 'Fase: presencia tranquila',
      texto:
        'No hagas contacto cero: se ven a diario. Tu plan es convivir con calma, sin reclamos ni conversaciones sobre la relación, y dejar que ella note el cambio.',
    };
  } else if (a.contacto === 'bloqueado' || a.frase === 'no_escribas') {
    fase = {
      id: 'pausa',
      dias: 30,
      titulo: 'Fase: silencio estratégico (30 días)',
      texto:
        'Ella te pidió distancia de forma clara. Cualquier mensaje ahora confirma que hizo bien en alejarse. Usa estos 30 días para trabajar en ti. Si tienen hijos, solo mensajes de logística.',
    };
  } else if (presiono && (reciente || a.contacto === 'visto')) {
    fase = {
      id: 'pausa',
      dias: 21,
      titulo: 'Fase: pausa para limpiar la imagen (21 días)',
      texto:
        'Después de insistir o discutir, ella necesita tiempo para olvidar esa versión de ti. Cuando pasen los 21 días, envía el mensaje recomendado.',
    };
  } else if (a.situacion === 'tiempo' && reciente) {
    fase = {
      id: 'pausa',
      dias: 14,
      titulo: 'Fase: darle el espacio que pidió (14 días)',
      texto:
        'Respetar su pedido de tiempo es lo que le permite extrañarte. Después de 14 días, un mensaje corto y sin presión.',
    };
  } else if (a.contacto === 'seco' || a.contacto === 'normal') {
    fase = {
      id: 'reacercamiento',
      titulo: 'Fase: reacercamiento',
      texto:
        'Ya hay comunicación. Ahora toca mostrar valor y crear buenos momentos, sin hablar de la relación todavía.',
    };
  } else {
    fase = {
      id: 'contacto',
      titulo: 'Fase: primer contacto',
      texto:
        'Ya pasó tiempo suficiente. Es momento de un primer mensaje corto, ligero y sin pedirle nada.',
    };
  }

  // ── Mensaje recomendado
  let msgId = 'r1';
  let altId: string | undefined;
  if (fase.id === 'presencia') {
    msgId = tieneHijos && a.situacion !== 'juntos' ? 'r8' : 'r7';
    altId = a.error === 'caracter' || a.despues === 'discuti' ? 'c8' : 'v2';
  } else if (a.contacto === 'bloqueado') {
    msgId = 'r5';
    altId = tieneHijos ? 'r8' : 'r6';
  } else if (presiono) {
    msgId = 'r2';
    altId = 'r1';
  } else if (fase.id === 'reacercamiento') {
    if (a.situacion === 'otro') {
      msgId = 'v7';
      altId = 'v5';
    } else if (a.frase === 'no_suficiente' || a.frase === 'no_siente') {
      msgId = 'v1';
      altId = 'r3';
    } else {
      msgId = 'r3';
      altId = 'v1';
    }
  } else if (a.situacion === 'otro') {
    msgId = 'r1';
    altId = 'r6';
  } else if (a.tiempo === 'seis' || a.tiempo === 'mas') {
    msgId = 'r4';
    altId = 'r1';
  } else {
    msgId = 'r1';
    altId = 'r4';
  }

  // ── Qué no hacer (3 itens)
  const noHacer: string[] = [];
  if (a.contacto === 'bloqueado')
    noHacer.push('No le escribas por otras redes, por amigos ni por su familia para "llegar" a ella.');
  if (a.contacto === 'visto')
    noHacer.push('No mandes "¿?" ni le reclames el visto. Cada mensaje extra le confirma que hizo bien en no responder.');
  if (a.situacion === 'otro')
    noHacer.push('No preguntes por él, no lo critiques y nunca le escribas. Compararte te pone en desventaja.');
  if (a.situacion === 'juntos')
    noHacer.push('No conviertas la cena o el pasillo en "tenemos que hablar". La casa tiene que volver a ser un lugar tranquilo.');
  if (a.despues === 'rogue')
    noHacer.push('No vuelvas a rogar ni a explicar cuánto sufres. Ella ya lo sabe, y eso no la acerca.');
  if (a.despues === 'discuti')
    noHacer.push('No retomes la discusión pendiente. Si ella la saca, usa el script "Cuando te reclama el pasado".');
  if (a.frase === 'tiempo') noHacer.push('No le preguntes cuánto tiempo necesita ni si ya lo pensó.');
  if (a.frase === 'no_siente' || a.situacion === 'largo')
    noHacer.push('No le recuerdes todo lo que hiciste por ella ni los años que llevan juntos.');
  if (a.frase === 'amigos') noHacer.push('No te conviertas en su confidente ni escuches sus historias con otros.');
  if (tieneHijos) noHacer.push('No uses a los hijos para mandarle mensajes emocionales ni para generarle culpa.');
  if (a.error === 'celos') noHacer.push('No revises sus redes ni preguntes dónde o con quién está.');
  noHacer.push('No le escribas de noche ni después de tomar.');
  noHacer.push('No digas "cambié, te lo juro". Deja que lo vea.');

  // ── Plano de 7 dias
  let plan: DiagResult['plan'];
  if (fase.id === 'pausa') {
    plan = [
      { dia: 'Hoy', accion: 'Silencia su chat y archiva la conversación. Deja de revisar si está en línea o si vio tus historias.' },
      { dia: 'Días 2 y 3', accion: `Lee la Lección 1 y haz el test 1.3. Escribe en tus notas qué vas a cambiar: ${errorTips[a.error]?.titulo.toLowerCase() || 'tu forma de reaccionar'}.` },
      { dia: 'Días 4 a 7', accion: 'Retoma una rutina tuya (caminar, gimnasio, iglesia, amigos). Lee "Qué NUNCA decir" para no repetir errores.' },
      { dia: `Día ${fase.dias}`, accion: 'Envía el mensaje recomendado. Uno solo. Después, revisa "Qué responder si ella…".' },
    ];
  } else if (fase.id === 'presencia') {
    plan = [
      { dia: 'Hoy', accion: 'Cero reclamos y cero conversaciones sobre la relación. Saluda con amabilidad y sigue con tu día.' },
      { dia: 'Días 2 y 3', accion: 'Un gesto pequeño sin pedir nada a cambio (el café, ayudar con algo de la casa). Usa el script recomendado.' },
      { dia: 'Días 4 a 6', accion: 'Ocúpate de tu vida: sal, haz ejercicio, ve a ver a tus amigos. Que ella te vea bien, no esperándola.' },
      { dia: 'Día 7', accion: 'Si el ambiente mejoró, usa "En casa: la cena sin problemas" (Paquete 3). Si no, repite la semana con calma.' },
    ];
  } else if (fase.id === 'reacercamiento') {
    plan = [
      { dia: 'Hoy', accion: 'Envía el mensaje recomendado y cierra tú la conversación en el mejor momento.' },
      { dia: 'Días 2 a 4', accion: 'No escribas. Deja que ella tome la iniciativa si quiere. Si responde, usa "Qué responder si ella…".' },
      { dia: 'Día 5', accion: 'Un mensaje del Paquete 2 (Valor): muestra un hecho de tu cambio, sin explicarlo.' },
      { dia: 'Día 7', accion: 'Si hubo 2 o 3 buenas conversaciones, prueba "El café de 20 minutos" (Paquete 3).' },
    ];
  } else {
    plan = [
      { dia: 'Hoy', accion: 'Envía el mensaje recomendado. Uno solo, y suelta el celular.' },
      { dia: 'Días 2 y 3', accion: 'Si responde, contesta corto y con buena energía, y cierra tú. Si no responde, no insistas.' },
      { dia: 'Días 4 a 6', accion: 'Trabaja en ti y lee la Lección 3 (Primer Contacto).' },
      { dia: 'Día 7', accion: 'Si no hubo respuesta, prueba con el mensaje alternativo. Si la hubo, pasa al Paquete 2 (Valor).' },
    ];
  }

  const respuestaId =
    a.frase === 'nada' ? (a.contacto === 'seco' ? 'seco' : 'visto') : a.frase;

  return {
    perfil,
    fase,
    mensaje: getScriptById(msgId)!,
    mensajeAlterno: altId ? getScriptById(altId) : undefined,
    noHacer: noHacer.slice(0, 3),
    plan,
    errorTip: errorTips[a.error] || errorTips.no_se,
    respuestaId,
  };
};
