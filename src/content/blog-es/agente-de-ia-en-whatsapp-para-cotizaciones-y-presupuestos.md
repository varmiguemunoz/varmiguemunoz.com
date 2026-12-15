---
title: 'Agente de IA en WhatsApp para cotizaciones y presupuestos'
description: 'Cómo un agente de IA en WhatsApp recoge los datos del proyecto, da un primer rango de presupuesto, agenda la consulta y pasa lo complejo a tu equipo.'
pubDate: 2026-12-15
readtime: '7 min de lectura'
category: 'ai-tools'
tags: ['whatsapp', 'agentes de ia', 'presupuestos', 'cotizaciones', 'calificación de leads']
authors: ['varmiguemunoz']
draft: false
service: 'whatsapp-ai-agents'
---

Un cliente escribe "¿cuánto cuesta remodelar mi cocina?" a las nueve de la noche. En la mayoría de los negocios ese mensaje espera hasta la mañana, y para entonces el cliente ya le preguntó a otras dos empresas.

Un agente de IA en WhatsApp puede responder de inmediato. Hace las preguntas que haría tu estimador, da un rango de precio inicial, agenda la consulta y le entrega a tu equipo un resumen completo. Tu estimador empieza el día con trabajos calificados en lugar de mensajes de una línea.

Así funciona ese agente, dónde debe parar y pasarle el trabajo a una persona, y qué necesitas antes de construir uno.

## Qué hace el agente, paso a paso

1. **Saluda e identifica el trabajo.** Remodelación de cocina, reparación de techo, jardinería, lo que vendas.
2. **Recoge los datos del proyecto.** Tipo de trabajo, tamaño, ubicación, plazo y fotos, en el orden en que los preguntaría tu estimador.
3. **Devuelve un primer rango de presupuesto.** Calculado con tus propias reglas de precios, nunca inventado por el modelo.
4. **Agenda la consulta.** Ofrece horarios libres de tu calendario y confirma uno.
5. **Traspasa con un resumen.** Tu equipo recibe el resumen, las fotos y el rango estimado en un solo lugar.
6. **Mantiene informado al cliente.** Recordatorios de visita y mensajes de estado sin que nadie los escriba.

## Recoger los datos sin un formulario

La gente manda fotos y notas de voz antes de llenar cualquier formulario. El agente acepta las dos. Las notas de voz se transcriben y se tratan como cualquier otro mensaje, y las fotos se adjuntan al resumen para que tu estimador vea lo mismo que ve el cliente.

El agente hace una pregunta a la vez y recuerda las respuestas. Si el cliente dice "unos 20 metros cuadrados" en el tercer mensaje, no vuelve a preguntar el tamaño en el sexto. Es la máquina de estados de la [arquitectura de un agente de WhatsApp en producción](/es/blog/agentes-de-ia-en-whatsapp-en-produccion), con una etapa nueva para el presupuesto.

## Cómo se calcula el presupuesto

El modelo nunca decide el precio. Recoge los datos, y una función que tú controlas calcula el rango con tus propias reglas: precio por unidad, niveles de materiales, tarifas de mano de obra, trabajos mínimos.

```typescript
type Stage = 'greeting' | 'details' | 'estimate' | 'scheduling' | 'handoff';

function estimateRange(job: JobDetails): { low: number; high: number } {
  const base = priceTable[job.type] * job.size;
  return { low: base * 0.85, high: base * 1.2 };
}
```

Después el agente explica el resultado en lenguaje claro. Siempre da un rango, y siempre aclara que es un presupuesto inicial que tu equipo confirma después de revisar el trabajo. Así el cliente queda informado sin que prometas algo que luego tengas que desmentir.

## Cuándo el agente no debe presupuestar

Un agente de presupuestos solo sirve si conoce sus límites. Debe pasar la conversación a una persona cuando:

- El tipo de trabajo es inusual o no está en tu tabla de precios
- El tamaño o el alcance está muy fuera del rango normal
- El trabajo implica permisos, cambios estructurales o algo que requiere una visita para evaluarse
- El cliente pide un precio cerrado o una cotización por escrito
- Siguen faltando datos clave después de dos intentos de recogerlos
- El cliente pide hablar con una persona en cualquier momento

El traspaso lleva toda la conversación, así nadie empieza de cero. Las reglas son las mismas de [el disparador del traspaso](/es/blog/agentes-de-ia-en-whatsapp-en-produccion#el-disparador-del-traspaso-a-una-persona).

## Agendar la consulta

Cuando el presupuesto está entregado, el agente ofrece los próximos horarios libres de tu calendario, agenda el que el cliente elige y envía un recordatorio antes de la visita. Tu estimador recibe el resumen adjunto al evento del calendario, así que la consulta parte de información real.

## Actualizaciones después de la primera conversación

Cuando un trabajo avanza, el agente puede enviarle un mensaje al cliente: presupuesto enviado, visita confirmada para mañana, cuadrilla en camino. Estos mensajes siguen las reglas de WhatsApp. Van solo a personas que te escribieron, y los mensajes fuera de la ventana de conversación de 24 horas usan plantillas aprobadas por WhatsApp.

## Qué necesitas para construir uno

- **Tus reglas de precios.** Una tabla o fórmula que tu estimador ya use, aunque viva en una hoja de cálculo.
- **Tu lista de preguntas.** Las cinco a diez cosas que siempre preguntas antes de cotizar.
- **Tu calendario.** Para que el agente ofrezca y agende horarios reales.
- **Un lugar donde enviar el resumen.** Un CRM, una hoja de Google Sheets o una bandeja de correo.

## Cuándo tiene sentido

Funciona bien cuando tus trabajos siguen patrones, los clientes te escriben por WhatsApp y tu estimador pasa horas respondiendo las mismas primeras preguntas. No reemplaza una visita ni la cotización final. Hace que cada visita de tu equipo empiece con un cliente calificado y un resumen completo.

Si quieres un agente así para tu negocio, mira el [servicio de agentes de IA para WhatsApp](/es/servicios/agentes-de-ia-para-whatsapp) o [escríbeme dos líneas sobre cómo cotizas hoy](/es#contact).
