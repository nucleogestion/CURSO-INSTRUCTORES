/* Preguntas de la encuesta. Las usan la página de inscripción y el panel. */
window.TEMAS = ["Orden cerrado","Armas y tiro","Defensa personal policial","Bastón rígido","Entrenamiento físico","Primeros auxilios, RCP y DEA","Doctrina policial","Didáctica y planificación","Liderazgo y trabajo en equipo","Práctica administrativa","Tecnología e informática"];
window.ENCUESTA = [
  {id:"estudios", grupo:"Tu recorrido", t:"¿Cuál es el nivel de estudios más alto que alcanzaste?", tipo:"una", req:1, op:["Secundario incompleto","Secundario completo","Terciario o universitario en curso","Terciario completo","Universitario completo"]},
  {id:"experiencia", t:"¿Tenés experiencia dando instrucción o capacitaciones?", tipo:"una", req:1, op:["Sí, en un centro de formación","Sí, en mi unidad","Sí, fuera de la Institución","Todavía no"]},
  {id:"cursos", t:"¿Qué cursos o capacitaciones hiciste?", ayuda:"Por ejemplo: instructor de tiro, RCP, defensa personal, conducción.", tipo:"texto", max:600},
  {id:"fuerte", grupo:"Tus áreas", t:"¿En qué áreas te sentís más preparado para enseñar?", ayuda:"Podés marcar varias.", tipo:"varias", req:1, op:[...TEMAS,"Todavía en ninguna"]},
  {id:"reforzar", t:"¿Qué áreas te gustaría aprender o reforzar?", ayuda:"Podés marcar varias.", tipo:"varias", req:1, op:TEMAS},
  {id:"auto", t:"¿Cómo te ves hoy en cada punto?", ayuda:"1 es «me cuesta» y 5 es «me siento muy seguro».", tipo:"escala", req:1, op:["Hablar frente a un grupo","Planificar una clase","Trabajar en equipo","Usar la computadora","Resistencia física"]},
  {id:"cualidades", grupo:"Vos como instructor", t:"¿Qué cualidades te describen mejor?", ayuda:"Elegí hasta 3.", tipo:"varias", tope:3, req:1, op:["Paciencia","Disciplina","Liderazgo","Escucha","Claridad para explicar","Responsabilidad","Ejemplo personal","Creatividad","Compañerismo"]},
  {id:"motivo", t:"¿Por qué querés ser Suboficial Instructor?", ayuda:"En pocas palabras. No reemplaza la nota personal.", tipo:"texto", req:1, max:900},
  {id:"situacion", t:"Un aspirante se equivoca varias veces en el mismo ejercicio. ¿Qué harías?", tipo:"texto", req:1, max:900},
  {id:"aporte", t:"¿Qué te gustaría aportar a la formación de los futuros Agentes?", tipo:"texto", max:900},
  {id:"extra", t:"¿Hay algo más que quieras contarnos?", tipo:"texto", max:600}
];
