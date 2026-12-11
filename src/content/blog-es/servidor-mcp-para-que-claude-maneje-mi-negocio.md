---
title: 'Un servidor MCP para que Claude maneje mi negocio'
description: 'Cómo construí Daylios, una app interna que le da a Claude acceso en vivo a mis proyectos, clientes, reuniones y pipeline a través de un servidor MCP.'
pubDate: 2026-10-07
category: 'ai-tools'
tags: ['mcp', 'claude', 'agentes de ia', 'herramientas internas', 'model context protocol']
authors: ['varmiguemunoz']
readtime: '7 min de lectura'
draft: false
service: 'mcp-server-development'
---

Cada mañana le pregunto a Claude qué tengo pendiente, y responde con mis datos reales: las tareas de hoy, los entregables abiertos con clientes, las tareas que salieron de la reunión de ayer, los negocios que esperan un siguiente paso. Después actúa sobre esa respuesta. Mueve tareas, guarda notas, actualiza el pipeline y redacta los correos.

Eso funciona gracias a Daylios, una app interna que construí y uso todos los días para manejar mi consultoría. Daylios expone todo a través de un servidor MCP, así que Claude no es un chatbot al que le pego contexto. Es un asistente con acceso en vivo al sistema en el que de verdad trabajo.

Así está construido, así diseñé las herramientas que usa Claude, y así puedes construir lo mismo para tus propias herramientas internas.

## Por qué MCP y no otro tablero

No necesitaba otra app para mirar. Ya tenía demasiadas pestañas. Necesitaba un asistente que conociera mi trabajo tan bien como yo, sin tener que explicárselo cada vez.

El Model Context Protocol (MCP) resuelve justo eso. Expones tu sistema como un conjunto de herramientas con entradas y salidas claras, y Claude decide cuándo llamarlas. Tus datos se quedan en tu sistema. Claude recibe contexto cuando lo necesita en lugar de una copia vieja pegada en un chat.

La diferencia práctica es enorme. "Prepárame para la reunión de mañana" deja de ser una lista genérica y se vuelve: leer el registro del cliente, traer el resumen y las tareas abiertas de la última reunión, revisar los entregables pendientes del proyecto y escribir el resumen.

## Lo que maneja Daylios

Daylios empezó como un gestor de tareas personal y se convirtió en el sistema con el que funciona mi consultoría:

- **Tareas y un plan diario.** Limito el día a ocho tareas pesadas. Lo que no se termina pasa a mañana a propósito, no por accidente.
- **Clientes, proyectos y contactos**, con una carpeta de documentos por cliente.
- **Reuniones.** Las grabaciones se transcriben y se resumen, y las tareas salen con responsable y fecha.
- **Notas** ligadas a clientes, proyectos o reuniones.
- **Un pipeline de ventas**, desde el primer contacto hasta un negocio ganado o perdido.
- **Entrada de leads por webhook.** Los leads llegan desde fuentes como Zapier, se etiquetan según su origen y las reglas de cada etiqueta deciden qué pasa después.
- **Secuencias de correo, newsletters y correos directos**, para que el seguimiento salga del mismo lugar donde vive el contexto.

El servidor corre en Express con TypeORM sobre SQLite, simple a propósito. Quería código que pudiera abrir y cambiar yo mismo en minutos, no una plataforma que tenga que mantener.

## Diseñar herramientas que Claude pueda usar

Construir el servidor fue la parte fácil. El diseño de las herramientas es donde se decide la calidad de todo el sistema. Estas son las reglas a las que llegué.

### Empieza con una herramienta de resumen

La primera herramienta a la que Claude debe acudir responde "¿cómo va todo?" en una sola llamada: clientes activos y sus proyectos, entregables abiertos, tareas pendientes, el pipeline por etapa y las últimas reuniones. Sin ella, Claude encadena cinco o seis llamadas para responder algo simple, y cada llamada extra es una oportunidad de perder el hilo.

### Separa listar de detallar

Las herramientas de listado devuelven filas cortas sin texto largo: reuniones por fecha, clientes con el número de proyectos, contactos con sus etiquetas. Las de detalle devuelven el registro completo. Así las respuestas son pequeñas, y Claude puede revisar un mes de reuniones con poco costo y abrir solo la que importa.

### Haz cada escritura explícita y pequeña

Mover una tarea, completar una tarea de reunión, pasar un prospecto a otra etapa, etiquetar un contacto. Cada cambio es su propia herramienta con sus propias entradas. Las escrituras pequeñas y explícitas son fáciles de elegir bien para Claude y fáciles de auditar para mí cuando algo se ve raro.

### Escribe las descripciones para el modelo, no para personas

La descripción de la herramienta es la única documentación que lee Claude. Una buena dice para qué sirve, cuándo usarla en lugar de una parecida y qué formato necesitan las entradas, por ejemplo fechas locales como YYYY-MM-DD. Cuando un modelo elige la herramienta equivocada, la descripción es el primer lugar donde mirar.

### Deja que el modelo de datos lleve las reglas

Las etiquetas, las reglas y las etapas del pipeline viven en la base de datos, no en prompts. Cuando llega un lead con una etiqueta, la regla de esa etiqueta se ejecuta igual cada vez. Claude puede leer y cambiar las reglas con herramientas, pero no tiene que recordarlas.

## Un día con Daylios

**En la mañana.** Pregunto qué hay en el plato. Claude lee el resumen, arma el plan del día dentro del límite de ocho tareas y marca lo que está atrasado.

**Durante el día.** Después de una llamada con un cliente, entra la grabación. Sale la transcripción con el resumen, y las tareas caen en el proyecto correcto con responsables y fechas. Claude puede redactar el correo de seguimiento a partir del resumen.

**Al final del día.** Corre automáticamente una revisión programada: qué se hizo, qué pasa a mañana y por qué, y dónde debería poner el esfuerzo mañana. Con el tiempo funciona como una revisión semanal con alguien que nunca olvida un detalle.

## Lo que aprendí

**El contexto le gana a la inteligencia.** El mismo modelo da consejos genéricos sin contexto y respuestas realmente útiles con acceso en vivo a mis datos. La mayor parte del valor vino de las herramientas, no del prompt.

**Menos herramientas y mejores.** Cada herramienta que Claude puede llamar es una decisión que tiene que tomar. Dos herramientas que se solapan son una moneda al aire; una herramienta clara es una decisión.

**Mantén aburrido el servidor.** Una app pequeña en Express sobre SQLite ha sido más confiable que cualquier cosa ingeniosa. Cuando necesito algo nuevo, agrego una herramienta, una ruta y una descripción.

## Cómo construir uno para tus herramientas

Si tienes un sistema interno donde vive tu equipo, un CRM, una herramienta de operaciones o un gestor de proyectos, el camino es el mismo:

1. **Haz la lista de las preguntas que haces todos los días.** Esas son tus herramientas de lectura, empezando por un resumen.
2. **Haz la lista de los cambios que haces todos los días.** Esas son herramientas de escritura pequeñas y explícitas.
3. **Escribe las descripciones como si el modelo no supiera nada**, porque no sabe.
4. **Devuelve menos datos de los que crees.** Listas cortas, detalle cuando se pide.
5. **Pon las reglas del negocio en tus datos**, no en prompts.

MCP es el mismo enfoque que está detrás del servidor de [Sprintos](/es/codigo-abierto/sprintos), que permite que Claude ejecute cualquier acción de la app. La misma capa puede ir encima de cualquier sistema de un cliente, para que el equipo trabaje con IA sobre sus propios datos.

Puedes ver Daylios junto a mis otros proyectos en [proyectos](/es/proyectos). Si quieres que Claude, o cualquier asistente de IA, trabaje directamente dentro de las herramientas que ya usa tu equipo, [escríbeme dos líneas sobre tu caso](/es#contact) y te digo qué abriría una capa MCP.
