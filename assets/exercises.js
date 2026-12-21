const query=new URLSearchParams(location.search)
const level=(query.get('id')?.split('.')[0] || query.get('level'))==='A2'?'A2':'A1'
const catalog='practice-exercises.html?level='+level
const storageKey='spc-'+level.toLowerCase()+'-v1'
const topics = level==='A2'?[
 [
  "Presente y rutinas",
  "Present and routines",
  "Identifica al sujeto y comprueba si la acción recae sobre él mismo.",
  "Identify the subject and check whether the action affects that same person."
 ],
 [
  "Costar y sentirse",
  "Costar and sentirse",
  "A Eva le cuesta leer. Eva se siente cansada. ¿Qué cambia al hablar de dos personas?",
  "Compare a Eva le cuesta leer and Eva se siente cansada. What changes for two people?"
 ],
 [
  "Porque y para",
  "Reason and purpose",
  "¿Explicas la razón o lo que quieres conseguir?",
  "Are you explaining why or what you want to achieve?"
 ],
 [
  "Desde y hace",
  "Starting points and duration",
  "Compara desde abril, desde hace dos meses y hace dos meses que…",
  "Compare desde abril, desde hace dos meses and hace dos meses que…"
 ],
 [
  "Pretérito indefinido",
  "Preterite",
  "Busca el sujeto en cada turno. Compara llegué, llegó y llegaron.",
  "Check the subject each time. Compare llegué, llegó and llegaron."
 ],
 [
  "Desde, durante y hasta",
  "Time intervals",
  "Distingue dónde empieza el periodo, cuánto dura y dónde termina.",
  "Look for the start, length or end of the period."
 ],
 [
  "Preposiciones de lugar",
  "Location",
  "Localiza primero el lugar de referencia y después busca el otro objeto.",
  "Locate the reference point first, then look for the other object."
 ],
 [
  "Comparativos",
  "Comparisons",
  "Compara tan alto como, tantos libros como y más alto que.",
  "Compare tan alto como, tantos libros como and más alto que."
 ],
 [
  "Peticiones y excusas",
  "Polite requests",
  "¿Quién hace el favor? Con importaría el pronombre indica a quién le preguntas.",
  "Who is doing the favor? With importaría, the pronoun tells you who is being asked."
 ],
 [
  "Presente progresivo y habitual",
  "Present progressive and habits",
  "Estos días puede indicar un cambio temporal aunque ahora hagas otra cosa.",
  "Estos días can signal a temporary change even when you are doing something else right now."
 ],
 [
  "Planes y deseos",
  "Plans and wishes",
  "Compara quiero salir, pienso salir y voy a salir.",
  "Compare quiero salir, pienso salir and voy a salir."
 ],
 [
  "Pretérito perfecto",
  "Present perfect",
  "Cambia haber según la persona. El participio permanece igual.",
  "Match haber to the person. The participle stays the same."
 ],
 [
  "Objeto directo y lo neutro",
  "Direct objects and neutral lo",
  "Si sustituyes una idea completa, piensa en lo. Si es un objeto, revisa género y número.",
  "Use lo for a whole idea. For an object, check gender and number."
 ],
 [
  "Objeto directo e indirecto",
  "Direct and indirect objects",
  "Identifica qué se entrega y a quién. Le o les pasa a se antes de lo, la, los o las.",
  "Identify what is given and to whom. Le or les becomes se before lo, la, los or las."
 ],
 [
  "Instrucciones con se",
  "Instructions with se",
  "Compara se agrega sal, se agregan dos huevos y aquí se come bien.",
  "Compare se agrega sal, se agregan dos huevos and aquí se come bien."
 ],
 [
  "Reglas y obligaciones",
  "Rules and obligations",
  "¿Es obligatorio, opcional o está prohibido? ¿A quién se aplica?",
  "Is it required, optional or prohibited? Who does it apply to?"
 ],
 [
  "Perfecto e indefinido",
  "Experiences and past events",
  "En México, un hecho puntual puede ir en indefinido aunque haya pasado hace un minuto.",
  "In Mexico a specific event can take the preterite even if it happened a minute ago."
 ],
 [
  "Valorar experiencias",
  "Sharing opinions",
  "En me gustaron las fotos, las fotos determinan el plural. En la pasé bien, importa quién habla.",
  "In me gustaron las fotos, las fotos determines the plural. In la pasé bien, check who is speaking."
 ],
 [
  "Reacciones y exclamaciones",
  "Everyday reactions",
  "Piensa en la emoción y en lo que quieres comunicar a la otra persona.",
  "Consider the feeling and what you want to communicate."
 ],
 [
  "En el consultorio",
  "At the doctor’s office",
  "Compara tengo tos, me duele la cabeza y me siento mal.",
  "Compare tengo tos, me duele la cabeza and me siento mal."
 ],
 [
  "Imperativo afirmativo",
  "Affirmative commands",
  "Los pronombres van unidos al final. Mantén la sílaba fuerte del mandato.",
  "Attach pronouns to the end. Keep the original stressed syllable."
 ],
 [
  "Pretérito imperfecto",
  "Imperfect",
  "Antes sitúa el recuerdo. Todavía indica continuidad y ya no indica un cambio.",
  "Antes frames a memory. Todavía signals continuity and ya no signals change."
 ],
 [
  "Indefinido irregular",
  "Irregular preterite",
  "Compara tuve, hizo, pidieron y durmió. No todos cambian de la misma manera.",
  "Compare tuve, hizo, pidieron and durmió. Look for different stem changes."
 ],
 [
  "Indefinido e imperfecto",
  "Preterite and imperfect",
  "Decide en cada hueco si describes una escena, un hábito o un hecho puntual.",
  "For each gap decide whether it describes a scene, a habit or a specific event."
 ],
 [
  "Pasado progresivo",
  "Past progressive",
  "Compara estaba leyendo cuando llegué y estuvo leyendo dos horas en total.",
  "Compare estaba leyendo cuando llegué and estuvo leyendo dos horas en total."
 ],
 [
  "Conectores y tiempo",
  "Linking events",
  "¿Las ideas ocurren al mismo tiempo, en secuencia o una explica la otra?",
  "Do the events overlap, follow each other or explain each other?"
 ],
 [
  "Pronombres tras preposición",
  "Pronouns after prepositions",
  "Compara para mí, sin ti, conmigo y contigo.",
  "Compare para mí, sin ti, conmigo and contigo."
 ],
 [
  "Posición de pronombres",
  "Pronoun placement",
  "Con dos pronombres, mueve los dos juntos. Revisa la tilde cuando se unen al verbo.",
  "Move both pronouns together. Check accents when they attach to the verb."
 ],
 [
  "Indefinidos y negación",
  "Indefinites and negatives",
  "Compara nadie vino y no vino nadie. Revisa si hablas de personas o cosas.",
  "Compare nadie vino and no vino nadie. Check whether you mean people or things."
 ],
 [
  "Apócope y significado",
  "Short forms and meaning",
  "Observa la posición y el género. Compara buen día, buena tarde y día bueno.",
  "Check position and gender. Compare buen día, buena tarde and día bueno."
 ]
]: [
['Presentarse','Introductions','Usa ser para el origen y tener para la edad. En llamarse, cambia también el pronombre.','Use ser for origin and tener for age. With llamarse, change the pronoun too.'],
['Presente regular','Regular present','Busca al sujeto, incluso después del verbo. Con yo en el grupo, usa nosotros.','Look for the subject, even after the verb. If it includes you as the speaker, use nosotros.'],
['Querer + infinitivo','Querer + infinitive','Cambia solo querer. Nosotros queremos, ellos quieren.','Only change querer. Nosotros queremos, ellos quieren.'],
['Preposiciones','Prepositions','Salgo de un lugar, voy a otro. Usa a para una persona específica. A + el forma al.','Leave a place with de, go to it with a. Use a for a specific person. A + el becomes al.'],
['Ser, estar y hay','Ser, estar & hay','Hay presenta algo. Estar ubica algo conocido. Ser describe o identifica.','Hay introduces something. Estar locates a known thing. Ser describes or identifies.'],
['El clima · muy y mucho','Weather · muy & mucho','Hace frío, está nublado, hay viento. Muy va antes de un adjetivo. Mucho concuerda con el sustantivo.','Hace frío, está nublado, hay viento. Use muy before an adjective. Match mucho to the noun.'],
['Tener que','Obligations','Piensa en quién tiene la obligación. Después de que usa el infinitivo.','Who has the obligation? Use the infinitive after que.'],
['Demostrativos','Demonstratives','Aquí → este, ahí → ese, allá → aquel. Si no sabes qué es, piensa en esto, eso o aquello.','Aquí → este, ahí → ese, allá → aquel. For unknown objects consider esto, eso or aquello.'],
['Verbos como gustar','Verbs like gustar','El pronombre indica quién siente algo. Para el verbo, busca qué lo provoca. Leer novelas cuenta como una actividad.','The pronoun identifies the person affected. Find what causes the feeling to choose the verb form. Leer novelas is one activity.'],
['Describir personas','Describing people','Parecer expresa una impresión. Un adjetivo concuerda con la persona o cosa que describe.','Parecer expresses an impression. Match an adjective to the person or thing it describes.'],
['Posesivos','Possessives','Identifica al dueño. Después cuenta las cosas. Mi libro, mis libros.','Identify the owner first. Then count the things owned. Mi libro, mis libros.'],
['Presente irregular','Irregular present','Busca primero quién realiza la acción. Compara yo salgo, tú sales y nosotros salimos.','Find who acts first. Compare yo salgo, tú sales and nosotros salimos.'],
['Verbos reflexivos','Reflexive verbs','¿La acción recae en la misma persona? Compara me lavo la cara y lavo el coche.','Does the action affect the same person? Compare me lavo la cara and lavo el coche.'],
['Tú y usted','Tú & usted','Usted usa la misma forma verbal que él o ella. Revisa también te y tu.','Usted uses the same verb form as él or ella. Check te and tu too.'],
['Se en anuncios','Impersonal & passive se','Se vive bien. Se vende pan. Se venden flores. Busca qué producto se anuncia.','Se vive bien. Se vende pan. Se venden flores. Check what is advertised.'],
['Mucho y poco','Quantities','Con un sustantivo, revisa género y número. Con un verbo, usa mucho o poco.','Match gender and number with a noun. Use mucho or poco with a verb.'],
['Ubicación','Location','Toma como referencia el segundo objeto. De + el se convierte en del.','Use the second object as your reference. De + el becomes del.'],
['Direcciones','Directions','Sigue el recorrido paso a paso. Para tú y usted compara sigue y siga.','Trace the route step by step. Compare sigue for tú with siga for usted.'],
['Saber y poder','Skills & availability','¿Es algo aprendido, o depende del permiso, el tiempo o los recursos?','Is it a learned skill, or does it depend on permission, time or resources?'],
['Pretérito perfecto','Present perfect','He, has, ha, hemos, han + participio. El participio no cambia con la persona.','He, has, ha, hemos, han + participle. The participle stays the same for every person.'],
['Pretérito indefinido','Preterite','Revisa la persona y la fecha. Compara hablo, hablé y habló.','Check the person and time. Compare hablo, hablé and habló.'],
['Empezar a','Starting an activity','Antes de un infinitivo usa a. Compara empieza la clase y empieza a leer.','Use a before an infinitive. Compare empieza la clase and empieza a leer.'],
['Ir e irse','Going & leaving','¿Importa el destino o el momento de salir? Compara voy al cine y ya me voy.','Is the focus the destination or leaving? Compare voy al cine and ya me voy.'],
['Plural y concordancia','Plurals & agreement','Fíjate en el artículo. En plural, la z final cambia a c antes de -es.','Check the article. In the plural a final z changes to c before -es.'],
['Corregir información','Correcting information','Habla como Valeria. Después de no, da el dato correcto en primera persona.','Speak as Valeria. After no, give the correct fact in the first person.']
]
// Secondary topics can span several units or apply to only part of a unit.
const topicIndex=[
["A personal", "Personal a", "", ["A1.04.3"]],
["Apócope", "Apocope / shortened adjectives", "apocopation buen mal gran primer", ["A2.30.1", "A2.30.2", "A2.30.3"]],
["Colocación de pronombres", "Pronoun placement", "posición de pronombres infinitivo gerundio", ["A2.10.4", "A2.21.3", "A2.21.4", "A2.21.5", "A2.28.1", "A2.28.2", "A2.28.3", "A2.28.4"]],
["Comparativos", "Comparisons", "", ["A2.08.1", "A2.08.2", "A2.08.3", "A2.08.4", "A2.08.5"]],
["Concordancia de género y número", "Gender and number agreement", "", ["A1.24.2", "A1.24.3"]],
["Condicional", "Conditional", "", ["A2.09.1", "A2.09.2", "A2.09.4"]],
["Condicional de cortesía", "Polite conditional", "poder importar", ["A2.09.1", "A2.09.2", "A2.09.4"]],
["Conectores", "Linking words", "", ["A2.03.1", "A2.03.2", "A2.03.3", "A2.26.1", "A2.26.2", "A2.26.3"]],
["Consulta médica", "At the doctor's office", "médico doctor salud síntomas health symptoms", ["A2.20.1", "A2.20.2", "A2.20.3", "A2.20.4"]],
["Contracciones al y del", "Contractions al and del", "", ["A1.04.1", "A1.04.5"]],
["Cortesía y peticiones", "Polite requests", "", ["A1.14.1", "A1.14.2", "A1.14.3", "A2.09.1", "A2.09.2", "A2.09.4"]],
["Costar y sentirse", "Costar and sentirse", "", ["A2.02.1", "A2.02.2", "A2.02.3", "A2.02.4"]],
["Cuantificadores", "Quantifiers", "", ["A1.06.3", "A1.06.4", "A1.16.1", "A1.16.2", "A1.16.3"]],
["Dar direcciones", "Giving directions", "", ["A1.18.1", "A1.18.2", "A1.18.3", "A1.18.4"]],
["Demostrativos", "Demonstratives", "", ["A1.08.1", "A1.08.2", "A1.08.3", "A1.08.4"]],
["Descripción de personas", "Describing people", "", ["A1.10.1", "A1.10.2", "A1.10.3"]],
["Desde, desde hace, hace...", "Time with desde and hace", "", ["A2.04.1", "A2.04.2", "A2.04.3", "A2.04.4"]],
["Desde, durante y hasta", "Desde, durante and hasta", "", ["A2.06.1", "A2.06.2", "A2.06.3"]],
["Doble negación", "Double negation", "", ["A2.29.2", "A2.29.3"]],
["Doler", "Doler / expressing pain", "", ["A2.20.2"]],
["El clima", "Weather", "", ["A1.06.1", "A1.06.2", "A1.06.5"]],
["Empezar a + infinitivo", "Empezar a + infinitive", "", ["A1.22.1", "A1.22.2"]],
["Es que y excusas", "Excuses with es que", "", ["A2.09.3", "A2.09.4"]],
["Estilo impersonal", "Impersonal forms", "", ["A1.15.1", "A1.15.2", "A1.15.3", "A1.15.4", "A2.15.1", "A2.15.2", "A2.15.3", "A2.15.4"]],
["Exclamaciones y reacciones", "Exclamations and reactions", "", ["A2.19.1", "A2.19.2", "A2.19.3", "A2.19.4"]],
["Expresiones de duración", "Duration", "", ["A2.04.1", "A2.04.2", "A2.04.3", "A2.04.4", "A2.06.1", "A2.06.2", "A2.06.3"]],
["Expresiones mexicanas", "Mexican expressions", "", ["A2.19.1", "A2.19.2", "A2.19.3", "A2.19.4"]],
["Formación del plural", "Plural formation", "", ["A1.24.1"]],
["Futuro perifrástico", "Near future / ir a + infinitive", "ir a + infinitivo futuro próximo futuro inmediato going to", ["A2.11.1", "A2.11.2", "A2.11.3", "A2.11.4"]],
["Hay que y tener que", "Hay que and tener que", "", ["A2.16.1", "A2.16.2"]],
["Hay y estar", "Hay and estar", "", ["A1.05.1", "A1.05.3", "A1.05.5", "A1.05.6"]],
["Imperativo", "Imperative", "", ["A1.18.1", "A1.18.2", "A1.18.3", "A1.18.4", "A2.21.1", "A2.21.2", "A2.21.3", "A2.21.4", "A2.21.5"]],
["Imperativo afirmativo", "Affirmative commands", "", ["A1.18.1", "A1.18.2", "A1.18.3", "A1.18.4", "A2.21.1", "A2.21.2", "A2.21.3", "A2.21.4", "A2.21.5"]],
["Imperativo con pronombres", "Commands with pronouns", "", ["A2.21.3", "A2.21.4", "A2.21.5"]],
["Imperfecto", "Imperfect", "", ["A2.22.1", "A2.22.2", "A2.22.3", "A2.22.4", "A2.22.5", "A2.24.1", "A2.24.2", "A2.24.3", "A2.24.4", "A2.24.5", "A2.24.6"]],
["Indefinido e imperfecto", "Preterite vs. imperfect", "", ["A2.24.1", "A2.24.2", "A2.24.3", "A2.24.4", "A2.24.5", "A2.24.6"]],
["Indefinidos", "Indefinite pronouns", "algo nada alguien nadie", ["A2.29.1", "A2.29.2", "A2.29.3", "A2.29.4"]],
["Interrogativos", "Question words", "", ["A1.01.3", "A1.01.5"]],
["Ir e irse", "Ir and irse", "", ["A1.23.1"]],
["Las rutinas", "Routines", "", ["A1.02.1", "A1.02.2", "A1.02.3", "A1.02.4", "A1.13.1", "A1.13.2", "A1.13.3", "A1.13.4", "A1.13.5", "A2.01.1", "A2.01.2", "A2.01.3", "A2.01.4"]],
["Lo neutro", "Neuter lo", "", ["A2.13.2", "A2.13.3"]],
["Marcadores temporales", "Time markers", "", ["A2.26.1", "A2.26.2", "A2.26.3"]],
["Muy y mucho", "Muy and mucho", "", ["A1.06.3", "A1.06.4"]],
["Negación", "Negation", "", ["A1.25.1", "A2.29.1", "A2.29.2", "A2.29.3", "A2.29.4"]],
["Objetos", "Object pronouns", "", ["A2.13.1", "A2.13.2", "A2.13.3", "A2.13.4", "A2.14.1", "A2.14.2", "A2.14.3", "A2.14.4", "A2.14.5", "A2.14.6", "A2.14.7", "A2.28.1", "A2.28.2", "A2.28.3", "A2.28.4"]],
["Obligación y necesidad", "Obligation and necessity", "", ["A1.07.1", "A1.07.2", "A1.07.3", "A2.16.1", "A2.16.2", "A2.16.3"]],
["Pasado progresivo", "Past progressive", "estar + gerundio en pasado estaba haciendo past continuous imperfect progressive", ["A2.25.1", "A2.25.2", "A2.25.3", "A2.25.4"]],
["Pasarla bien o mal", "Pasarla bien or mal", "", ["A2.18.2", "A2.18.4"]],
["Pasiva refleja", "Reflexive passive", "voz pasiva con se passive se", ["A1.15.1", "A1.15.2", "A1.15.3", "A1.15.4", "A2.15.1", "A2.15.2", "A2.15.3", "A2.15.4"]],
["Pensar + infinitivo", "Pensar + infinitive", "", ["A2.11.2"]],
["Perfecto e indefinido", "Present perfect vs. preterite", "", ["A2.17.1", "A2.17.2", "A2.17.3", "A2.17.4", "A2.17.5"]],
["Perífrasis con gerundio", "Gerund constructions", "", ["A2.25.1", "A2.25.2", "A2.25.3", "A2.25.4"]],
["Perífrasis verbales", "Verbal periphrases", "", ["A1.22.1", "A1.22.2", "A2.10.1", "A2.25.1", "A2.25.2", "A2.25.3", "A2.25.4"]],
["Porque y para", "Porque and para", "causa y finalidad cause and purpose", ["A2.03.1", "A2.03.2", "A2.03.3"]],
["Posesivos", "Possessives", "", ["A1.11.1", "A1.11.2", "A1.11.3", "A1.11.4"]],
["Posición del adjetivo", "Adjective placement", "", ["A2.30.3"]],
["Preposiciones", "Prepositions", "", ["A1.04.1", "A1.04.3", "A1.04.5"]],
["Preposiciones de lugar", "Prepositions of place", "ubicación location", ["A1.05.2", "A1.17.1", "A1.17.2", "A1.17.3", "A1.17.4", "A2.07.1", "A2.07.2", "A2.07.3", "A2.07.4"]],
["Presentaciones", "Introductions", "", ["A1.01.1", "A1.01.2", "A1.01.4"]],
["Presente habitual", "Habitual present", "", ["A2.10.2", "A2.10.3", "A2.10.5"]],
["Presente indicativo", "Present indicative", "", ["A1.02.1", "A1.02.2", "A1.02.3", "A1.02.4", "A1.12.1", "A1.12.2", "A1.12.3", "A1.12.4", "A1.12.5", "A1.12.6", "A1.25.1", "A2.01.1", "A2.01.2", "A2.01.3", "A2.01.4", "A2.10.2", "A2.10.3", "A2.10.4", "A2.10.5"]],
["Presente irregular", "Irregular present", "", ["A1.12.1", "A1.12.2", "A1.12.3", "A1.12.4", "A1.12.5", "A1.12.6"]],
["Presente progresivo", "Present progressive", "estar + gerundio gerundio en presente present continuous habits and ongoing actions presente y gerundio", ["A2.10.1", "A2.10.2", "A2.10.3", "A2.10.4", "A2.10.5"]],
["Presente regular", "Regular present", "", ["A1.02.1", "A1.02.2", "A1.02.3", "A1.02.4", "A1.12.6"]],
["Pretérito", "Preterite", "pretérito indefinido simple past", ["A1.20.5", "A1.21.1", "A1.21.2", "A1.21.3", "A1.21.4", "A2.05.1", "A2.05.2", "A2.05.3", "A2.17.1", "A2.17.2", "A2.17.3", "A2.17.4", "A2.17.5", "A2.23.1", "A2.23.2", "A2.23.3", "A2.23.4", "A2.23.5", "A2.24.1", "A2.24.2", "A2.24.3", "A2.24.4", "A2.24.5", "A2.24.6"]],
["Pretérito indefinido irregular", "Irregular preterite", "", ["A2.23.1", "A2.23.2", "A2.23.3", "A2.23.4", "A2.23.5"]],
["Pretérito indefinido regular", "Regular preterite", "", ["A1.21.1", "A1.21.2", "A1.21.3", "A1.21.4"]],
["Pretérito perfecto", "Present perfect", "pretérito perfecto compuesto", ["A1.20.1", "A1.20.2", "A1.20.3", "A1.20.4", "A1.20.5", "A2.12.1", "A2.12.2", "A2.12.3", "A2.12.4", "A2.17.1", "A2.17.2", "A2.17.3", "A2.17.4", "A2.17.5"]],
["Pronombres de objeto directo", "Direct object pronouns", "complemento directo OD CD", ["A2.13.1", "A2.13.2", "A2.13.3", "A2.13.4", "A2.14.1", "A2.14.2", "A2.14.3", "A2.14.4", "A2.14.5", "A2.14.6", "A2.14.7", "A2.21.3", "A2.21.4", "A2.21.5"]],
["Pronombres de objeto indirecto", "Indirect object pronouns", "complemento indirecto OI CI", ["A2.14.1", "A2.14.2", "A2.14.3", "A2.14.4", "A2.14.5", "A2.14.6", "A2.14.7", "A2.21.4"]],
["Pronombres de sujeto", "Subject pronouns", "", ["A1.01.2"]],
["Pronombres tónicos tras preposición", "Pronouns after prepositions", "pronombres tónicos después de preposición", ["A2.27.1", "A2.27.2", "A2.27.3"]],
["Pronominales", "Pronominal verbs", "", ["A1.13.1", "A1.13.2", "A1.13.3", "A1.13.4", "A1.13.5", "A1.23.1", "A2.02.2", "A2.02.3", "A2.02.4"]],
["Querer + infinitivo", "Querer + infinitive", "", ["A1.03.1", "A1.03.3", "A2.11.2"]],
["Saber y poder + infinitivo", "Saber and poder + infinitive", "", ["A1.19.1", "A1.19.2", "A1.19.3", "A1.19.4"]],
["Se impersonal", "Impersonal se", "", ["A1.15.1", "A1.15.2", "A1.15.3", "A1.15.4", "A2.15.1", "A2.15.2", "A2.15.3", "A2.15.4"]],
["Ser y estar", "Ser and estar", "", ["A1.05.1", "A1.05.4", "A1.05.6"]],
["Ser y parecer", "Ser and parecer", "", ["A1.10.1", "A1.10.2", "A1.10.3"]],
["Ser, estar, tener y llamarse", "Ser, estar, tener and llamarse", "", ["A1.01.1", "A1.01.2", "A1.01.4"]],
["También, tampoco, sí y no", "Agreeing and disagreeing", "", ["A1.09.6"]],
["Tener que + infinitivo", "Tener que + infinitive", "", ["A1.07.1", "A1.07.2", "A1.07.3"]],
["Tú y usted", "Tú and usted", "", ["A1.14.1", "A1.14.2", "A1.14.3"]],
["Valoración de experiencias", "Describing experiences", "", ["A2.18.1", "A2.18.2", "A2.18.3", "A2.18.4"]],
["Verbos como gustar", "Verbs like gustar", "", ["A1.09.1", "A1.09.2", "A1.09.3", "A1.09.5", "A1.09.6", "A2.02.1", "A2.02.3", "A2.02.4", "A2.18.1", "A2.18.3", "A2.18.4"]],
["Verbos reflexivos", "Reflexive verbs", "pronombres reflexivos reflexive pronouns", ["A1.13.1", "A1.13.2", "A1.13.3", "A1.13.4", "A1.13.5", "A2.01.1", "A2.01.2", "A2.01.3", "A2.01.4"]],
["Ya no y todavía", "No longer and still", "", ["A2.22.3", "A2.22.4"]]
].filter(row=>row[3].some(id=>id.startsWith(level+'.')))
const main=document.querySelector('#main')
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const norm=s=>s.normalize('NFC').toLowerCase().trim().replace(/\s+/g,' ').replace(/[.!?]+$/,'').trim()
const bare=s=>norm(s).replace(/[áéíóúü]/g,c=>'aeiouu'['áéíóúü'.indexOf(c)])
const $=s=>main.querySelector(s)
let data,store={},topic='',search=query.get('q')||'',lang=0,last
try{store=JSON.parse(localStorage.getItem(storageKey)||'{}');lang=Number(localStorage.getItem('spc-lang')??store.lang)===1?1:0}catch{}
const save=()=>{try{localStorage.setItem(storageKey,JSON.stringify(store))}catch{}}
const tr=(es,en)=>lang?es:en
const group=e=>Number(e.id.split('.')[1])-1
const link=e=>'?id='+e.id
const done=e=>store[e.id]?.done
function header(e){
 return '<div class="bar"><a href="'+(e?catalog:'practice.html#exercises')+'">← '+(e?tr('Todos los ejercicios','All exercises'):'Practice')+'</a><button id="lang" aria-label="'+tr('Switch instructions to English','Cambiar instrucciones a español')+'">'+tr('English','Español')+'</button></div>'
}
const searchable=s=>bare(s).replace(/[^a-z0-9ñ]+/g,' ').trim()
function topicOptions(){
 const opts=topics.map((t,i)=>'<option value="'+i+'">'+String(i+1).padStart(2,"0")+' · '+esc(t[1-lang])+'</option>').join('')
 const more=topicIndex.map(([es,en,_,ids],i)=>({name:tr(es,en),i,ids}))
  .filter(o=>!topics.some((t,i)=>t[1-lang]===o.name&&data.every(e=>(group(e)===i)===o.ids.includes(e.id))))
  .sort((a,b)=>a.name.localeCompare(b.name,tr('es','en')))
 if(topic.startsWith('tag')&&!more.some(o=>'tag'+o.i===topic)){
  const row=topicIndex[Number(topic.slice(3))]
  more.unshift({i:Number(topic.slice(3)),name:row[1-lang]})
 }
 return '<optgroup label="'+tr('Unidades','Units')+'">'+opts+'</optgroup><optgroup label="'+tr('Temas específicos','Specific topics')+'">'+more.map(o=>'<option value="tag'+o.i+'">'+esc(o.name)+'</option>').join('')+'</optgroup>'
}
function browse(){
 const n=data.filter(done).length
 const resume=data.find(x=>x.id===store.last&&!done(x))||data.find(x=>!done(x))||data[0]
 const tabs='<div class="levels">'+['A1','A2'].map(l=>'<a class="action '+(level===l?'primary':'')+'" href="?level='+l+'" '+(level===l?'aria-current="page"':'')+'>'+l+' · '+(l==='A1'?tr('Inicial','Beginner'):tr('Básico','Elementary'))+'</a>').join('')+'</div>'
 main.innerHTML=header()+tabs+'<div class="intro"><div class="tag">'+level+' · '+tr('Español de México','Mexican Spanish')+'</div><h1>'+tr('Ejercicios de gramática','Grammar exercises')+'</h1><p>'+tr('Elige un tema para practicar a tu ritmo. Tu avance se guarda en este navegador.','Pick a topic and practice at your own pace. Progress is saved in this browser.')+'</p><div class="bar"><a class="action primary" href="'+link(resume)+'">'+(store.last?tr('Continuar','Continue'):tr('Empezar','Start'))+' · '+esc(resume.title)+' →</a><b>'+n+' / '+data.length+' '+tr('completados','completed')+'</b></div><div class="progress"><div style="width:'+100*n/data.length+'%"></div></div></div><div class="row"><input type="search" class="search" aria-label="'+tr('Buscar','Search')+'" placeholder="'+tr('Buscar por título, tema o código','Search by title, topic or code')+'"><select aria-label="'+tr('Tema','Topic')+'"><option value="">'+tr('Todos los temas','All topics')+'</option>'+topicOptions()+'</select></div><div class="topics"></div>'
 const index=new Map(data.map(e=>[e.id,searchable([e.id,e.title,...topics[group(e)].slice(0,2),...topicIndex.filter(r=>r[3].includes(e.id)).flatMap(r=>r.slice(0,3))].join(' '))]))
 function list(){
 const ids=topic.startsWith('tag')?topicIndex[Number(topic.slice(3))][3]:null
 const term=searchable(search)
 $('.topics').innerHTML=topics.map((t,i)=>{
 const rows=data.filter(e=>group(e)===i&&(ids?ids.includes(e.id):!topic||+topic===i)&&index.get(e.id).includes(term))
 return rows.length?'<section class="topic"><h2>'+t[1-lang]+'</h2>'+rows.map(e=>'<a href="'+link(e)+'"><small>'+e.id.slice(3)+'</small><span lang="es">'+esc(e.title)+'</span><span>'+(done(e)?'✓ '+tr('Listo','Done'):e.items.length+' →')+'</span></a>').join('')+'</section>':''
 }).join('')||tr('No hay coincidencias. Prueba otro tema.','No matches. Try another topic.')
 }
 $('select').value=topic;$('.search').value=search
 $('.search').oninput=e=>{search=e.target.value;list()}
 $('select').onchange=e=>{topic=e.target.value;list()};list()
}
function exercise(e){
 const state=store[e.id]??={values:{},checked:{},shown:{}}
 const {values,checked,shown}=state
 const t=topics[group(e)],next=data[data.indexOf(e)+1]
 const written=e.items.some(x=>!x[2].length)
 const table=e.table.length?'<div class="scroll" tabindex="0"><table lang="es">'+e.table.map((row,i)=>'<tr>'+row.map(s=>i||e.id==='A1.05.2'?'<td>'+esc(s)+'</td>':'<th scope="col">'+esc(s)+'</th>').join('')+'</tr>').join('')+'</table></div>':''
 const hint='<details><summary>'+tr('¿Necesitas una pista?','Need a hint?')+'</summary>'+t[3-lang]+'</details>'
 const example='<div class="sample"><b>'+tr('Ejemplo','Example')+'</b><div lang="es">'+esc(e.example[0])+'</div><strong lang="es">→ '+esc(e.example[1])+'</strong></div>'
 const keys=written?Array.from('áéíóúüñ').map(c=>'<button type="button" data-char="'+c+'">'+c+'</button>').join(''):''
 const questions=e.items.map(([q,a,o],i)=>{
 let j=0
 if(e.inline){
   const line=esc(q).replaceAll('_',()=>{
     const slot=j++
     return '<span class="inlineChoices" role="group" aria-label="'+tr('Espacio ','Blank ')+(i+1)+'.'+(slot+1)+'">____ ('+o[slot].map((v,k)=>'<button data-slot="'+slot+'" data-option="'+k+'" aria-pressed="false">'+esc(v)+'</button>').join(' / ')+')</span>'
   })
   return '<div class="item" id="q'+i+'"><small>'+(i+1)+'</small><span lang="es">'+line+'</span><div class="feedback" role="status"></div></div>'
 }
 const text=esc(q).replaceAll('_',()=>o.length?'____':'<input autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="'+tr('Respuesta ','Answer ')+(i+1)+'.'+(j+1)+'" data-key="'+i+'-'+j+++'">')
 return '<div class="item" id="q'+i+'"><small>'+(i+1)+'</small><span lang="es">'+text+'</span>'+(o.length?'<div lang="es" class="options">'+o.map((v,k)=>'<button data-option="'+k+'" aria-pressed="false">'+esc(v)+'</button>').join('')+'</div>':'')+'<div class="feedback" role="status"></div></div>'
 }).join('')
 main.innerHTML=header(e)+'<div class="tag">'+e.id+' · '+t[1-lang]+'</div><h1 lang="es">'+esc(e.title)+'</h1><div class="intro"><p>'+esc(tr(e.ins,e.en))+'</p>'+example+'</div>'+hint+(e.id==='A1.12.4'?'':table)+(written?'<small>'+tr('Usa tildes. Toca un espacio y luego la letra que necesites.','Accents count. Select a blank, then tap a letter to insert it.')+'</small>':'')+'<div class="tools">'+keys+'<b id="score" role="status"></b></div><div class="'+(e.story?'story':'questions')+'">'+questions+'</div><div class="end"><div class="bar"><button class="primary" id="check">'+tr('Revisar respuestas','Check answers')+'</button><button id="retry">'+tr('Volver a intentar','Try again')+'</button></div><p role="status" id="result"></p><div class="bar"><a href="'+catalog+'">'+tr('Todos los ejercicios','All exercises')+'</a>'+(next?'<a href="'+link(next)+'">'+tr('Siguiente','Next')+' →</a>':'')+'</div></div>'+(e.oral?'<h2>'+tr('Para conversar · opcional','Speaking practice · optional')+'</h2>'+(e.id==='A1.12.4'?table:'')+'<p lang="es">'+esc(e.oral)+'</p>':'')
 store.last=e.id
 const right=(i,j)=>e.items[i][1][j].some(s=>norm(s)===norm(values[i+'-'+j]||''))
 const correct=i=>e.items[i][1].every((_,j)=>right(i,j))
 function score(){
 let n=e.items.filter((_,i)=>checked[i]&&correct(i)).length
 state.done=n===e.items.length
 $('#score').textContent='✓ '+n+' / '+e.items.length
 $('#result').textContent=state.done?tr('¡Lo lograste! Todas las respuestas son correctas.','Well done! All answers are correct.'):'';save()
 }
 function mark(i){
 const row=$('#q'+i),feedback=row.querySelector('.feedback')
 const [q,ans,opts]=e.items[i],ok=correct(i),on=checked[i]
 let accent=false,missing=false
 ans.forEach((a,j)=>{
 const v=values[i+'-'+j]||''
 if(!v.trim())missing=true
 if(!right(i,j)&&a.some(s=>bare(s)===bare(v)))accent=true
 const inp=row.querySelector('[data-key="'+i+'-'+j+'"]')
 if(inp){inp.className=on?(right(i,j)?'ok':'bad'):'';inp.setAttribute('aria-invalid',String(!!on&&!right(i,j)))}
 })
 row.querySelectorAll('[data-option]').forEach((b,k)=>{
 const j=Number(b.dataset.slot||0), choice=e.inline?opts[j][b.dataset.option]:opts[k]
 const active=values[i+'-'+j]===choice
 b.setAttribute('aria-pressed',String(active));b.className=on&&active?(right(i,j)?'ok':'bad'):''
 })
 feedback.replaceChildren()
 if(!on)return
 if(ok){feedback.innerHTML='<span style="color:#27614d">✓ '+tr('Correcto','Correct')+'</span>';return}
 feedback.textContent=missing?tr('Falta una respuesta.','An answer is missing.'):accent?tr('Revisa las tildes o la diéresis.','Check your accent marks or ü.'):tr('Inténtalo de nuevo.','Try again.')
 if(shown[i])feedback.append(' → '+ans.map(a=>a.join(' / ')).join(' · '))
 else if(!missing){
 const b=document.createElement('button');b.textContent=tr('Ver solución','Show answer')
 b.onclick=()=>{shown[i]=true;mark(i);save()};feedback.append(b)
 }
 }
 const inputs=Array.from(main.querySelectorAll('input'))
 last=inputs[0]
 e.items.forEach(([q,a,opts],i)=>{
 const row=$('#q'+i)
 row.querySelectorAll('input').forEach(inp=>{
 const key=inp.dataset.key
 const fit=()=>inp.style.width=Math.max(8,Math.min(32,Array.from(inp.value).length+3))+'ch'
 inp.value=values[key]||'';fit()
 inp.onfocus=()=>last=inp
 inp.oninput=()=>{fit();values[key]=inp.value;checked[i]=shown[i]=false;mark(i);score()}
 inp.onblur=()=>{if(a.every((_,j)=>values[i+'-'+j]?.trim())){checked[i]=true;mark(i);score()}}
 inp.onkeydown=ev=>{if(ev.key==='Enter'){ev.preventDefault();(inputs[inputs.indexOf(inp)+1]||$('#check')).focus()}}
 })
 row.querySelectorAll('[data-option]').forEach((b,k)=>b.onclick=()=>{
 const j=Number(b.dataset.slot||0)
 values[i+'-'+j]=e.inline?opts[j][b.dataset.option]:opts[k]
 checked[i]=a.every((_,j)=>values[i+'-'+j]);shown[i]=false;mark(i);score()
 })
 mark(i)
 })
 main.querySelectorAll('[data-char]').forEach(b=>{
 b.onpointerdown=ev=>ev.preventDefault()
 b.onclick=()=>{last.focus({preventScroll:true});last.setRangeText(b.dataset.char,last.selectionStart,last.selectionEnd,'end');last.dispatchEvent(new Event('input'));last.scrollIntoView({block:'nearest'})}
 })
 $('#check').onclick=()=>{
 e.items.forEach((_,i)=>{checked[i]=true;mark(i)});score()
 const n=e.items.findIndex((_,i)=>!correct(i))
 if(n>=0){$('#result').textContent=tr('Revisa las respuestas marcadas.','Review the marked answers.');$('#q'+n).scrollIntoView({block:'center'})}
 }
 $('#retry').onclick=()=>{
 if(Object.values(values).some(Boolean)&&!confirm(tr('¿Borrar tus respuestas de este ejercicio?','Clear your answers for this exercise?')))return
 delete store[e.id];save();render();window.scrollTo(0,0)
 }
 score()
}
function render(){
 const e=data.find(x=>x.id===new URLSearchParams(location.search).get('id'))
 document.documentElement.lang=tr('es','en')
 document.title=(e?.title||tr('Ejercicios de gramática','Grammar exercises'))+' · Spanish Practice Center'
 if(e)exercise(e);else browse()
 $('#lang').onclick=()=>{store.lang=lang=1-lang;try{localStorage.setItem('spc-lang',lang)}catch{} save();render()}
}
fetch('grammar/'+level.toLowerCase()+'.json').then(r=>{if(!r.ok)throw Error();return r.json()}).then(d=>{data=d;render()}).catch(()=>{main.innerHTML='<p>Unable to load this activity. <a href="">Reload</a> or <a href="practice.html">return to Practice</a>.</p>'})
