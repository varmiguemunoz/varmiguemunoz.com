---
title: 'Agente de IA en WhatsApp fuera de horario: califica leads'
description: 'Cómo un agente de IA en WhatsApp responde sobre productos y precios fuera de horario, califica leads y agenda llamadas para ventas al día siguiente.'
pubDate: 2026-12-15
readtime: '7 min de lectura'
category: 'ai-tools'
tags: ['whatsapp', 'agentes de ia', 'calificación de leads', 'fuera de horario', 'automatización de ventas']
authors: ['varmiguemunoz']
draft: false
service: 'whatsapp-ai-agents'
---

Los clientes escriben cuando tienen tiempo, y casi nunca es cuando tu equipo trabaja. Las noches, los fines de semana y la hora del almuerzo traen un flujo constante de preguntas sobre disponibilidad y precio. Si se responden a la mañana siguiente, la mayoría de esos leads ya se fue a otro lado.

Un agente de IA en WhatsApp fuera de horario cubre ese hueco. Responde al instante con tu propia información, averigua si la persona es un prospecto real y agenda una llamada para que tu equipo de ventas empiece el día con leads calificados y ordenados por prioridad.

## Qué atiende fuera de horario

- **Preguntas de disponibilidad y precio.** Respondidas desde tu catálogo o tu hoja de inventario, no a ojo.
- **Calificación de leads.** Tres o cuatro preguntas sobre lo que necesita el cliente, el plazo y el presupuesto, guardadas directo en tu CRM o tu hoja de cálculo.
- **Agendamiento de llamadas.** El agente agenda una llamada en el siguiente horario hábil del calendario de ventas.
- **Seguimiento y opciones de pago.** Cuando el cliente está listo para comprar, el agente puede enviar un enlace de pago de tu procesador, si lo activas.
- **Traspaso cuando hace falta.** Todo lo que el agente no debe decidir pasa a una persona con la conversación completa.

## Responde solo con tu información

La regla que hace confiable a un agente fuera de horario es simple: responde con lo que le diste, y nada más. Precios, horarios, políticas y stock vienen de tus propios datos. Cuando la respuesta no está ahí, el agente dice que una persona la confirmará, en lugar de inventar algo.

Para un negocio donde la disponibilidad cambia todos los días, eso significa conectar el agente al lugar donde vive el inventario, como una hoja de Google Sheets, un sistema de inventario o un catálogo. Un agente que cotiza el stock de ayer es peor que no tener agente.

## Saber cuándo el negocio está cerrado

El agente se comporta distinto según la hora. En horario laboral puede pasar los leads calientes a una persona de inmediato. Fuera de horario, agenda una llamada.

```typescript
const isOpen = isWithinBusinessHours(new Date(), business.hours, business.timezone);
const mode = isOpen ? 'live-handoff' : 'callback';
```

El horario y la zona horaria son configuración, no código, así que cambiar el calendario de un festivo nunca requiere un desarrollador.

## Calificar sin interrogar

Los cuestionarios largos matan las conversaciones en WhatsApp. El agente hace una pregunta a la vez y se adapta: si el cliente ya dijo lo que necesita, sigue adelante. Un conjunto típico cubre:

- Qué quiere y cuántas unidades
- Cuándo lo necesita
- Si decide solo o con alguien más
- El mejor momento para una llamada

Son las mismas etapas de calificación de la [arquitectura de un agente de WhatsApp en producción](/es/blog/agentes-de-ia-en-whatsapp-en-produccion): el agente sabe en qué punto del proceso está el lead y solo pregunta lo que todavía falta.

## El resumen de la mañana para tu equipo de ventas

El valor para tu equipo aparece al empezar el día. En lugar de revisar chats de toda la noche, tus vendedores reciben un resumen:

1. Los leads ordenados según qué tan bien calificaron
2. Un resumen de dos líneas de cada conversación
3. La hora de llamada que eligió el cliente
4. Todo lo que el cliente dijo sobre precio, plazo y necesidades

Llaman primero a los mejores leads, y cada llamada empieza con contexto.

## Qué hay que hacer bien

- **Decir que es un asistente.** El cliente debe saber que habla con una IA y cuándo lo llamará una persona.
- **No prometer lo que una persona debe confirmar.** Reservas de stock, descuentos y fechas de entrega son para tu equipo.
- **Respetar las reglas de WhatsApp.** El agente responde a personas que te escribieron. Los mensajes fuera de la ventana de 24 horas usan plantillas aprobadas, y no hay envíos masivos en frío.
- **Medir lo importante.** Tiempo de respuesta, porcentaje de leads nocturnos calificados, llamadas agendadas y llamadas que terminan en venta.

## Cuándo tiene sentido

Un agente fuera de horario se paga cuando una parte importante de tus mensajes llega fuera del horario laboral, tu equipo responde horas después y ya sabes cómo se ve un lead calificado. Si la mayoría de tus clientes escribe durante el día, empieza con un agente diurno que califique y enrute.

Si quieres uno para tu negocio, mira el [servicio de agentes de IA para WhatsApp](/es/servicios/agentes-de-ia-para-whatsapp) o [escríbeme dos líneas sobre cómo manejas tus leads hoy](/es#contact).
