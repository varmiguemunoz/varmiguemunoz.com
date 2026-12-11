---
title: 'RAG sobre datos de empresa: lo que funciona en producción'
description: 'Lecciones de cuatro sistemas RAG en producción: un agente de finanzas, un pipeline de leads, una app de bienestar y un tutor con IA. Y cuándo RAG no sirve.'
pubDate: 2026-10-07
category: 'ai-tools'
tags: ['rag', 'retrieval augmented generation', 'agentes de ia', 'llm', 'base de conocimiento']
authors: ['varmiguemunoz']
readtime: '7 min de lectura'
draft: false
service: 'ai-agent-development'
---

La mayoría de los tutoriales de RAG terminan donde empieza el trabajo real. Cargan unos PDF en una base de datos vectorial, hacen una pregunta, reciben una buena respuesta y se detienen. Después el sistema se encuentra con los datos reales de una empresa: números que cambian todos los días, registros que se contradicen y usuarios que preguntan cosas que los documentos nunca cubrieron.

Uso recuperación (retrieval) en cuatro sistemas en producción, cada uno con datos muy distintos:

- **Un agente de finanzas en WhatsApp** que responde preguntas sobre la contabilidad de una empresa de construcción e inmobiliaria
- **Un pipeline de prospección de leads** que investiga empresas antes de que lleguen al CRM
- **Una app de bienestar y rituales** que se adapta a cada usuario en lugar de empezar de cero en cada sesión
- **Un tutor con IA** que enseña trading desde una base de conocimiento privada y curada

Esto es lo que esos cuatro sistemas me enseñaron para que RAG funcione fuera de una demo.

## RAG es primero un problema de recuperación

La parte de "generación" es ahora la mitad fácil. Los modelos modernos escriben una buena respuesta si tienen buen contexto. Casi todas las respuestas malas que he visto vienen de la recuperación: la información correcta faltaba, estaba desactualizada o quedaba enterrada bajo información equivocada.

Por eso la primera pregunta de cualquier sistema RAG no es qué modelo usar. Es: **¿qué necesita ver el modelo para responder bien esta pregunta, y dónde vive eso?**

La respuesta fue distinta en cada uno de mis cuatro sistemas.

## Cuatro sistemas, cuatro tipos de datos

### Finanzas: recupera hechos, no párrafos

Cuando el CEO pregunta "¿cuánto gastamos en materiales este mes?", la respuesta es un número y tiene que ser exacto. Convertir filas de transacciones en embeddings y esperar que la búsqueda por similitud encuentre las correctas es la receta para un total equivocado dicho con total seguridad.

En el [agente de finanzas](/es/blog/de-whatsapp-a-quickbooks-con-un-agente-de-ia), la recuperación sirve para entender la pregunta y encontrar el contexto correcto: qué categorías, qué proyectos, qué periodo. Los números salen de los registros estructurados, calculados, no adivinados. El modelo explica y razona; la capa de datos es la fuente de verdad de cada cifra.

**Lección:** para números, recupera la consulta, no la respuesta. Deja que la base de datos haga las cuentas.

### Leads: recupera para enriquecer y después decide

En el [pipeline de prospección de leads](/es/blog/prospeccion-de-leads-con-ia-zoominfo-claude-pipedrive), cada empresa se investiga antes de llegar a Pipedrive, y el CRM ya guarda historia de las cuentas que el equipo vio antes. La recuperación junta ese contexto, qué hace la empresa y qué sabemos de ella, para que Claude califique el encaje e identifique a los decisores con la foto completa.

**Lección:** la recuperación no es solo para chats. Parte del RAG más útil nunca habla con un usuario; alimenta una decisión dentro de un pipeline.

### App de bienestar: recupera a la persona, no solo el contenido

La app de bienestar que construyo para un cliente tenía que sentirse como si te recordara. La historia del usuario, sus intenciones y lo que escribió en su diario definen lo que la app debe decir después. Ese contexto se recupera por usuario, junto con el marco de meditación que la experiencia debe seguir, a través de una capa de memoria y personalización.

**Lección:** en productos personales, el índice de recuperación más valioso es la propia historia del usuario, separada por persona y nunca mezclada.

### Tutor con IA: recupera solo lo aprobado

El tutor de trading responde desde una base de conocimiento curada, y nada más. Ese es el punto: las explicaciones se mantienen alineadas con el curso en lugar de derivar en respuestas genéricas de internet, y el tutor nunca se convierte en asesor financiero.

**Lección:** a veces la decisión de diseño más importante es lo que el modelo **no** puede recuperar.

## Lo que de verdad funciona

### Mantén el índice tan fresco como los datos

Un sistema RAG está tan actualizado como su última actualización. Los datos de una empresa cambian todo el tiempo: transacciones nuevas, registros nuevos en el CRM, entradas nuevas en el diario. Actualizar el índice tiene que ser parte del mismo flujo que cambia los datos, no un proceso nocturno que alguien olvida.

### Separa los datos estructurados de los no estructurados

Documentos, notas y conversaciones van a la recuperación. Números, estados y fechas van a la base de datos y se consultan directamente. La mayoría de las "alucinaciones" en RAG de negocio vienen de forzar hechos estructurados a través de una búsqueda por similitud.

### Recupera menos, recupera mejor

Más contexto no es mejor contexto. Cada fragmento irrelevante compite con el relevante por la atención del modelo. Filtros estrictos por usuario, proyecto, periodo o categoría, aplicados antes de la búsqueda por similitud, suelen importar más para la calidad de la respuesta que los ajustes al prompt.

### Limita la recuperación según quién pregunta

Un usuario solo debe recuperar lo que tiene permiso de ver. En un producto por usuario eso significa que la historia de una persona nunca se filtra a otra. En una empresa significa respetar los mismos permisos que la gente ya tiene.

### Haz que "no lo sé" sea una respuesta válida

Cuando la recuperación vuelve vacía o débil, lo correcto es decirlo o preguntar. Un sistema que admite un vacío conserva la confianza; uno que improvisa una respuesta creíble la pierde la primera vez que alguien la revisa.

## Cuándo RAG no es la herramienta correcta

RAG no es la respuesta a todos los problemas de IA:

- **Números exactos y totales:** consulta la base de datos
- **Estado en tiempo real:** llama directamente a la API del sistema
- **Reglas y políticas fijas:** ponlas en las instrucciones o en el modelo de datos
- **Unos pocos documentos cortos:** quizá simplemente caben en el prompt

RAG se gana su lugar cuando el conocimiento es demasiado grande para un prompt, cambia con el tiempo y es sobre todo texto que la gente necesita que le expliquen.

## Cómo empezaría un proyecto RAG para tu empresa

1. **Escribe las 20 preguntas que la gente de verdad hace.** No las de una demo.
2. **Para cada pregunta, encuentra dónde vive la respuesta.** Documentos, CRM, base de datos, la cabeza de alguien.
3. **Lleva cada fuente al método correcto.** Recuperación para texto, consultas directas para números, APIs para el estado en vivo.
4. **Construye la versión más pequeña sobre datos reales** y pruébala con esas 20 preguntas.
5. **Mide respuestas, no sensaciones.** Guarda las preguntas como set de prueba y vuelve a correrlo cada vez que cambien los datos o el prompt.

Puedes ver estos sistemas junto a mis otros proyectos en la [página de inicio](/es#work). Para agentes que trabajan dentro de tus propias herramientas, también escribí sobre [construir un servidor MCP para que Claude maneje mi negocio](/es/blog/servidor-mcp-para-que-claude-maneje-mi-negocio).

Si quieres un asistente que responda con los datos de tu propia empresa, [escríbeme dos líneas sobre lo que debería saber](/es#contact) y te digo con honestidad si RAG es el enfoque correcto.
