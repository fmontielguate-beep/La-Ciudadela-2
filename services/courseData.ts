
import type { ModuleData } from '../types';

export const courseModules: ModuleData[] = [
    {
        title: "Módulo 1: Idealismo y Realidad en la Práctica Médica Rural",
        summary: "Este módulo explora los inicios del Dr. Andrew Manson en los valles mineros de Gales. Analiza el choque entre su formación idealista y la cruda realidad de un sistema médico obsoleto, destacando su compromiso temprano con la medicina basada en la evidencia.",
        content: [
            "Al llegar a Drineffy, un pequeño pueblo minero en Gales, el joven e idealista Dr. Andrew Manson se enfrenta a una práctica médica arraigada en la tradición y la complacencia. Su predecesor, el Dr. Page, está incapacitado, y Manson debe asumir la carga de una comunidad desconfiada y un sistema de salud inadecuado, gestionado por la 'Sociedad Médica de los Mineros'.",
            "Su primer gran desafío es un brote de fiebre tifoidea. A diferencia de sus colegas, que se basan en diagnósticos superficiales, Manson aplica un riguroso método científico para identificar la fuente de la infección: un colector de aguas residuales contaminado. Su éxito no solo salva vidas, sino que también le otorga un primer nivel de respeto en la comunidad, aunque también genera resentimiento entre los médicos establecidos.",
            "El punto de inflexión en esta etapa es su investigación sobre la antracosis, la enfermedad pulmonar de los mineros. Observando la alta incidencia de problemas respiratorios, Manson postula una conexión directa con la inhalación de polvo de carbón. Este interés lo lleva a realizar experimentos con cobayas y a preparar meticulosamente su tesis doctoral, sentando las bases de la medicina ocupacional y demostrando una dedicación que va más allá del simple tratamiento de síntomas."
        ],
        quiz: [
            {
                question: "¿Cuál fue el principal conflicto que el Dr. Manson enfrentó al llegar a Drineffy?",
                options: [
                    "La falta de tecnología médica avanzada.",
                    "La barrera del idioma con los mineros galeses.",
                    "El choque entre su enfoque científico y la práctica médica tradicional y complaciente.",
                    "La competencia económica con otros médicos locales."
                ],
                correctAnswer: 2,
                explanation: "El conflicto central fue su método científico y ético contra un sistema obsoleto y a menudo negligente, representado por médicos como el Dr. Denny y la burocracia de la Sociedad Médica."
            },
            {
                question: "La investigación del Dr. Manson sobre la enfermedad pulmonar en mineros es un ejemplo temprano de:",
                options: [
                    "Medicina paliativa.",
                    "Medicina ocupacional y basada en evidencia.",
                    "Cirugía experimental.",
                    "Prácticas de salud pública a gran escala."
                ],
                correctAnswer: 1,
                explanation: "Su trabajo pionero en relacionar directamente el ambiente laboral (las minas de carbón) con una patología específica (antracosis) es un pilar de la medicina ocupacional."
            },
            {
                question: "¿Qué evento consolidó inicialmente la reputación de Manson como un médico competente en la comunidad?",
                options: [
                    "Ganar un premio por su investigación.",
                    "Realizar una cirugía compleja con éxito.",
                    "Identificar y resolver la causa de un brote de fiebre tifoidea.",
                    "Publicar un artículo en una revista médica."
                ],
                correctAnswer: 2,
                explanation: "Su manejo del brote de tifoidea, utilizando la lógica y la epidemiología para encontrar la fuente en un colector contaminado, demostró su superioridad metodológica y su compromiso con la salud comunitaria."
            },
            {
                question: "El concepto de 'Sociedad Médica de los Mineros' en la novela critica un sistema de salud basado en:",
                options: [
                    "La atención universal y gratuita.",
                    "Un modelo de prepago con potenciales conflictos de interés.",
                    "La libre elección del médico por parte del paciente.",
                    "La filantropía y las donaciones privadas."
                ],
                correctAnswer: 1,
                explanation: "El sistema de 'cheques' o prepago creaba un conflicto, ya que el interés económico de la sociedad podía no estar alineado con la mejor atención posible para el paciente, un tema central de la crítica de Cronin."
            },
            {
                question: "¿Qué cualidad define mejor al Dr. Manson durante su etapa en Gales?",
                options: [
                    "Pragmatismo cínico.",
                    "Ambición económica desmedida.",
                    "Curiosidad científica y fervor idealista.",
                    "Conformismo y respeto por la jerarquía."
                ],
                correctAnswer: 2,
                explanation: "En esta fase, Manson está impulsado por un deseo genuino de mejorar la medicina y ayudar a sus pacientes, utilizando la ciencia como su principal herramienta."
            }
        ]
    },
    {
        title: "Módulo 2: El Sistema de Salud y la Seducción de la Riqueza",
        summary: "Tras su éxito académico, Manson se traslada a Londres, donde el sistema de salud opera bajo lógicas muy diferentes. Este módulo analiza su exposición a una práctica médica elitista y lucrativa, y el comienzo de su dilema ético entre sus ideales y las tentaciones del éxito material.",
        content: [
            "Con su doctorado en mano, Manson busca nuevos horizontes en Londres. Sin embargo, la realidad de la capital es desalentadora. Inicialmente, se une a un departamento de salud pública, pero se frustra rápidamente con la burocracia ineficiente y la falta de impacto real. La medicina aquí no parece tratarse de ciencia, sino de conexiones y apariencias.",
            "El cambio radical ocurre cuando abre una consulta en una zona de clase media-alta. Es aquí donde entra en contacto con el lado comercial de la medicina. Conoce a médicos como el Dr. Freedman, que han dominado el arte de tratar a pacientes ricos e hipocondríacos con tratamientos placebos y procedimientos innecesarios pero muy rentables. La práctica se convierte en un negocio donde la facturación es a menudo más importante que el diagnóstico.",
            "Poco a poco, Manson es seducido por este mundo. Comienza a referir pacientes a cirujanos de dudosa competencia pero con gran reputación social, como el Dr. Ivory, a cambio de una parte de los honorarios. Esta práctica, conocida como 'división de honorarios', representa una profunda traición a sus principios éticos. Su éxito económico crece, pero su integridad profesional y su relación con su esposa, Christine, comienzan a deteriorarse gravemente."
        ],
        quiz: [
            {
                question: "¿Cuál es el principal cambio que experimenta el Dr. Manson al mudarse a Londres?",
                options: [
                    "Enfrenta enfermedades más complejas que en Gales.",
                    "La medicina se presenta como un negocio lucrativo más que como una vocación científica.",
                    "Encuentra una comunidad médica más colaborativa y abierta.",
                    "Tiene acceso a recursos tecnológicos ilimitados."
                ],
                correctAnswer: 1,
                explanation: "En Londres, el éxito se mide por la riqueza y el estatus social, llevando a Manson a un entorno donde la ética médica es flexible y las ganancias son primordiales."
            },
            {
                question: "La práctica de 'división de honorarios' que Manson adopta es éticamente reprobable porque:",
                options: [
                    "Es ilegal en todas sus formas.",
                    "Prioriza la ganancia del médico sobre el bienestar y la necesidad real del paciente.",
                    "Reduce la competencia entre especialistas.",
                    "Requiere demasiado papeleo administrativo."
                ],
                correctAnswer: 1,
                explanation: "Al referir a un especialista por un retorno económico, la decisión ya no se basa únicamente en quién es el mejor para el paciente, sino en quién ofrece el mayor beneficio al médico que refiere."
            },
            {
                question: "El personaje del Dr. Ivory, el cirujano de moda, representa:",
                options: [
                    "La excelencia quirúrgica y la innovación.",
                    "La medicina altruista y desinteresada.",
                    "La peligrosa combinación de incompetencia técnica y una excelente reputación social.",
                    "El médico investigador dedicado al avance de la ciencia."
                ],
                correctAnswer: 2,
                explanation: "Ivory es un cirujano mediocre cuyas manos tiemblan, pero su fama y conexiones le permiten mantener una práctica lucrativa, simbolizando la corrupción del sistema."
            },
            {
                question: "¿Cómo afecta el éxito económico de Manson a su vida personal?",
                options: [
                    "Fortalece su matrimonio al eliminar las preocupaciones financieras.",
                    "Le permite dedicar más tiempo a la investigación.",
                    "Crea una brecha entre él y su esposa Christine, quien representa su conciencia moral.",
                    "Le gana el respeto de sus antiguos colegas de Gales."
                ],
                correctAnswer: 2,
                explanation: "Christine, su esposa, ve con horror cómo Andrew abandona los ideales que ella admiraba, lo que genera una tensión y un distanciamiento insostenibles en su relación."
            },
            {
                question: "El tratamiento de pacientes hipocondríacos ricos en la novela sirve para ilustrar:",
                options: [
                    "La prevalencia de las enfermedades psicosomáticas.",
                    "Un sistema donde el tratamiento se adapta a la capacidad de pago del paciente, no a su necesidad clínica.",
                    "La importancia de la empatía en la relación médico-paciente.",
                    "Los límites de la medicina moderna frente a ciertas condiciones."
                ],
                correctAnswer: 1,
                explanation: "Cronin utiliza estos casos para mostrar cómo algunos médicos explotan las ansiedades de los ricos, ofreciendo 'curas' costosas e ineficaces en lugar de una atención honesta."
            }
        ]
    },
    {
        title: "Módulo 3: La Crisis y el Punto de Inflexión",
        summary: "En la cima de su éxito material, una tragedia profesional y personal obliga a Manson a confrontar su decadencia moral. Este módulo examina el catalizador de su crisis, las consecuencias de sus decisiones y el doloroso proceso de autoevaluación que lo lleva a un punto de inflexión.",
        content: [
            "El clímax de la corrupción de Manson llega con una operación realizada por el Dr. Ivory. Manson le refiere a un paciente para una cirugía, a pesar de conocer los rumores sobre la incompetencia de Ivory. La operación es un desastre y el paciente muere en la mesa. Este evento es una bofetada de realidad para Manson; la muerte del paciente no es una estadística, sino una consecuencia directa de su avaricia.",
            "La tragedia profesional se ve agravada por una tragedia personal: la muerte de su esposa, Christine, en un accidente. La pérdida de Christine, quien siempre fue su ancla moral, lo deja completamente devastado y sin rumbo. Se da cuenta de que ha cambiado la integridad y el amor verdadero por dinero y estatus, y ahora no tiene nada.",
            "Sumergido en la culpa y el dolor, Manson abandona su lucrativa práctica y entra en un período de profunda introspección. Este es su 'valle de la sombra', donde debe enfrentarse al médico en el que se ha convertido. La crisis lo despoja de sus falsas seguridades y lo obliga a reevaluar qué significa realmente ser un médico y cuál es su propósito en la vida."
        ],
        quiz: [
            {
                question: "¿Qué evento específico sirve como catalizador principal para la crisis de conciencia del Dr. Manson?",
                options: [
                    "Ser demandado por mala praxis.",
                    "La muerte de un paciente debido a la incompetencia de un cirujano al que él mismo refirió.",
                    "Perder todo su dinero en una mala inversión.",
                    "Recibir una mala crítica en un periódico."
                ],
                correctAnswer: 1,
                explanation: "La muerte del paciente en la mesa de operaciones del Dr. Ivory es el momento en que Manson ya no puede ignorar las consecuencias fatales de su participación en un sistema corrupto."
            },
            {
                question: "En la narrativa, ¿qué simboliza la muerte de Christine, la esposa de Manson?",
                options: [
                    "La liberación de Manson para perseguir sus ambiciones sin trabas.",
                    "Un evento trágico pero sin mayor relevancia para su carrera.",
                    "La pérdida de su 'conciencia moral' y su última conexión con su yo idealista.",
                    "La inevitabilidad del destino."
                ],
                correctAnswer: 2,
                explanation: "Christine representaba los valores que Manson había abandonado. Su muerte lo deja completamente solo para enfrentar su vacío espiritual y moral."
            },
            {
                question: "La reacción de Manson a la muerte del paciente (abandonar su consulta) demuestra que:",
                options: [
                    "Es incapaz de manejar el estrés profesional.",
                    "En el fondo, su brújula moral, aunque desviada, todavía existe.",
                    "Busca culpar a otros por sus errores.",
                    "Su principal preocupación es evitar problemas legales."
                ],
                correctAnswer: 1,
                explanation: "Su incapacidad para continuar con la farsa de su práctica exitosa indica que la culpa y la responsabilidad moral son demasiado pesadas, lo que desencadena su camino hacia la redención."
            },
            {
                question: "¿Cuál es el principal aprendizaje para Manson durante su período de crisis?",
                options: [
                    "Que la pericia técnica es lo único que importa en medicina.",
                    "Que la riqueza no equivale a la felicidad ni a la realización profesional.",
                    "Que es mejor trabajar solo para evitar conflictos.",
                    "Que el sistema de salud es perfecto y no necesita cambios."
                ],
                correctAnswer: 1,
                explanation: "Manson experimenta en carne propia que el éxito material que tanto anhelaba lo ha dejado profesionalmente comprometido y personalmente vacío."
            },
            {
                question: "El concepto de 'punto de inflexión' en la carrera de un profesional de la salud, como se ve en Manson, a menudo es provocado por:",
                options: [
                    "Un aumento de sueldo.",
                    "Un evento adverso significativo que obliga a la autorreflexión.",
                    "La publicación de una investigación exitosa.",
                    "La obtención de un puesto de mayor jerarquía."
                ],
                correctAnswer: 1,
                explanation: "A menudo, es una crisis o un fracaso lo que proporciona la oportunidad más profunda para el crecimiento personal y la reevaluación de los propios valores y prácticas."
            }
        ]
    },
    {
        title: "Módulo 4: Redención y la Búsqueda de un Nuevo Modelo Médico",
        summary: "Tras tocar fondo, Manson busca la redención no solo personal, sino profesional. Se reúne con viejos amigos idealistas para proponer un nuevo modelo de práctica médica. Este módulo final aborda temas de colaboración, atención centrada en el paciente y el coraje para desafiar el 'statu quo'.",
        content: [
            "Renacido de su crisis, Manson se reconecta con su amigo Philip Denny, otro médico idealista que también ha sido marginado por el sistema. Juntos, y con otros colegas, conciben una idea revolucionaria para la época: una clínica de práctica grupal. En este modelo, varios especialistas trabajarían juntos, compartiendo conocimientos y recursos, con el único objetivo de proporcionar la mejor atención posible al paciente, sin los incentivos perversos de la competencia y la división de honorarios.",
            "Su nuevo enfoque se basa en la colaboración, la honestidad y la primacía del bienestar del paciente. Es un regreso a sus ideales originales, pero ahora templado con la amarga experiencia del mundo real. Este modelo de práctica es, en esencia, un precursor de los sistemas de salud integrados que se valoran hoy en día.",
            "Sin embargo, el sistema establecido no ve con buenos ojos esta innovación. Manson es llevado a juicio ante el Consejo Médico General, acusado de 'conducta profesional infame' por trabajar con un especialista no tradicional para salvar la vida de un paciente. El juicio se convierte en un escenario para un debate más amplio: la rigidez de la ortodoxia médica frente a la innovación en beneficio del paciente. Manson se defiende apasionadamente, no solo a sí mismo, sino a su visión de una medicina más humana, colaborativa y eficaz. Aunque el resultado es incierto, ha completado su viaje de redención, recuperando su integridad y luchando por un futuro mejor para su profesión."
        ],
        quiz: [
            {
                question: "El nuevo modelo de clínica propuesto por Manson y Denny se basa fundamentalmente en:",
                options: [
                    "La maximización de ganancias a través de la eficiencia.",
                    "La colaboración multidisciplinaria y el bienestar del paciente.",
                    "La competencia individual entre médicos para atraer pacientes.",
                    "El uso exclusivo de tratamientos alternativos."
                ],
                correctAnswer: 1,
                explanation: "La práctica grupal está diseñada para eliminar los incentivos económicos perversos y centrar todos los esfuerzos en el paciente, combinando las habilidades de diferentes especialistas."
            },
            {
                question: "El juicio de Manson ante el Consejo Médico General representa el conflicto entre:",
                options: [
                    "La medicina pública y la privada.",
                    "La innovación centrada en el paciente y la ortodoxia rígida del 'establishment' médico.",
                    "La medicina rural y la urbana.",
                    "La medicina británica y la americana."
                ],
                correctAnswer: 1,
                explanation: "El juicio es la personificación de la lucha de un individuo innovador contra un sistema que castiga a quienes se desvían de las normas establecidas, incluso si es por el bien de un paciente."
            },
            {
                question: "¿Qué demuestra la defensa de Manson durante su juicio?",
                options: [
                    "Su deseo de venganza contra el sistema.",
                    "Su completa recuperación de la integridad y su compromiso renovado con sus ideales.",
                    "Su habilidad para manipular la ley a su favor.",
                    "Su arrepentimiento por haber dejado Londres."
                ],
                correctAnswer: 1,
                explanation: "En su defensa, Manson no solo se justifica, sino que ataca la hipocresía del sistema, demostrando que ha vuelto a ser el luchador idealista del principio, pero con más experiencia y sabiduría."
            },
            {
                question: "La colaboración con un especialista no tradicional, que motiva el juicio, subraya la idea de que:",
                options: [
                    "Solo los médicos con títulos de las mejores universidades son competentes.",
                    "La eficacia de un tratamiento puede ser más importante que las credenciales formales del practicante.",
                    "Los médicos nunca deben salirse de los protocolos establecidos.",
                    "La medicina alternativa es siempre superior a la tradicional."
                ],
                correctAnswer: 1,
                explanation: "Manson prioriza el resultado positivo para su paciente sobre las reglas del gremio, argumentando por un enfoque más pragmático y abierto en la medicina."
            },
            {
                question: "El final de 'La Ciudadela' sugiere que el camino hacia una mejor medicina requiere:",
                options: [
                    "Aceptar el sistema tal como es.",
                    "Trabajar en completo aislamiento.",
                    "Valentía individual, colaboración ética y la disposición para desafiar el 'statu quo'.",
                    "Acumular riqueza para poder financiar la innovación."
                ],
                correctAnswer: 2,
                explanation: "El viaje completo de Manson, desde el idealismo, pasando por la corrupción hasta la redención, demuestra que el progreso real en la medicina exige coraje personal y un compromiso inquebrantable con la ética."
            }
        ]
    }
];
