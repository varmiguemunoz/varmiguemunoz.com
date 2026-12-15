---
title: 'Agentes de IA en WhatsApp en producción: arquitectura real'
description: 'Cómo un agente de IA en WhatsApp califica leads, agenda llamadas y pasa a una persona, con la arquitectura detrás de más de 1,000 conversaciones al día.'
pubDate: 2025-04-15
updatedDate: 2026-12-15
readtime: '10 min de lectura'
category: 'ai-tools'
tags: ['whatsapp', 'agentes de ia', 'calificación de leads', 'automatización', 'backend']
authors: ['varmiguemunoz']
draft: false
service: 'whatsapp-ai-agents'
---

## El problema con la mayoría de los bots de WhatsApp

La mayoría de los bots de WhatsApp son un desastre. Son un árbol gigante de `if/else` disfrazado de chatbot, corriendo en un flujo de Zapier y respondiendo palabras clave con mensajes enlatados. Un usuario escribe "precio" y el bot responde con un PDF. Eso no es un agente. Es una máquina expendedora.

Un agente de IA real en WhatsApp hace tres cosas:

1. **Entiende la intención**, no solo palabras clave
2. **Mantiene el contexto** durante toda la conversación, no solo el último mensaje
3. **Ejecuta acciones**: agenda una llamada, califica un lead, envía un documento, escala a una persona

Este artículo explica la arquitectura detrás de los agentes de WhatsApp de [Bloomify](https://bloomify.tech), que manejan más de 1,000 conversaciones diarias.

## ¿Cómo funciona un agente de IA en WhatsApp?

Un agente de IA en WhatsApp recibe cada mensaje por la API de WhatsApp Business, carga el estado de esa conversación y se lo pasa a un agente especializado según la etapa: saludo, calificación, agendamiento o traspaso. Ese agente ejecuta una acción real, como agendar una llamada o guardar el lead en tu CRM, y responde en menos de dos segundos. Cuando la confianza baja o el cliente pide hablar con una persona, el chat pasa a un humano con todo el historial.

---

## El stack

- **WhatsApp Business API** (con la Cloud API de Meta, no con intermediarios)
- **Node.js** para el servidor de webhooks y la capa de orquestación
- **OpenAI GPT-4o** para clasificar intenciones y generar respuestas
- **Redis** para persistir el estado de la conversación
- **PostgreSQL** para guardar leads y sincronizar con el CRM

---

## Arquitectura en tres capas

### Capa 1: receptor del webhook

Cada mensaje de WhatsApp llega a un endpoint de webhook. Esta capa hace una sola cosa: validar la firma, leer el payload y poner el mensaje en una cola de procesamiento. Nada más.

```typescript
app.post('/webhook', async (req, res) => {
  const isValid = verifyWebhookSignature(req);
  if (!isValid) return res.sendStatus(403);

  const message = parseWhatsAppPayload(req.body);
  await messageQueue.push(message);

  res.sendStatus(200);
});
```

Devolvemos `200` de inmediato. Meta exige una confirmación rápida: si procesas de forma síncrona y la llamada a la IA tarda 3 segundos, Meta reintenta y recibes mensajes duplicados.

### Capa 2: gestor de conversaciones

Aquí vive el contexto. Cada número de teléfono tiene un objeto de conversación guardado en Redis con un TTL de 24 horas (igual a la ventana de sesión de WhatsApp):

```typescript
interface Conversation {
  phoneNumber: string;
  stage: 'greeting' | 'qualification' | 'scheduling' | 'handoff';
  collectedData: {
    name?: string;
    company?: string;
    budget?: string;
    timeline?: string;
  };
  messageHistory: Message[];
  lastUpdated: Date;
}
```

La máquina de etapas es la pieza más importante. Es lo que separa un bot de un agente: el sistema sabe EN QUÉ punto del proceso de venta está el lead y enruta las instrucciones de la IA según eso.

### Capa 3: enrutador de agentes

Esta es la capa multiagente. Según `conversation.stage`, el enrutador le pasa el mensaje a un agente especializado:

- **GreetingAgent**: primer contacto, recoge el nombre y la intención
- **QualificationAgent**: calificación BANT (presupuesto, autoridad, necesidad, tiempos)
- **SchedulingAgent**: agenda una llamada con la API de Google Calendar
- **HandoffAgent**: crea un registro en el CRM y avisa al vendedor

Cada agente tiene su propio prompt de sistema, sus propias herramientas y sus propios criterios de éxito. No comparten estado: leen y escriben en el objeto de conversación.

---

## Manejar el contexto sin saturar al LLM

El error más grande que veo es pasarle a GPT todo el historial en cada petición. Con 100 mensajes por conversación, estás quemando tokens y sumando latencia.

En su lugar, resumimos:

```typescript
async function buildAgentContext(conversation: Conversation): Promise<string> {
  const recentMessages = conversation.messageHistory.slice(-6);

  if (conversation.messageHistory.length > 6) {
    const summary = await summarizeConversation(conversation.messageHistory.slice(0, -6));
    return `[Summary of earlier conversation]: ${summary}\n\n[Recent messages]: ...`;
  }

  return formatMessages(recentMessages);
}
```

Así la ventana de contexto se mantiene ajustada y los tiempos de respuesta quedan por debajo de 1.5 segundos en p95.

---

## El disparador del traspaso a una persona

Lo más difícil es saber cuándo pasar la conversación a una persona. Usamos un puntaje de confianza:

- Si la confianza de la respuesta de la IA es menor a 0.7 Y el lead ya está calificado → traspaso
- Si el lead pide explícitamente hablar con una persona → traspaso inmediato
- Si 3 mensajes seguidos quedan sin resolver → traspaso

```typescript
if (response.confidence < 0.7 && conversation.stage === 'qualification') {
  await triggerHumanHandoff(conversation);
  return 'Let me connect you with one of our team members right now.';
}
```

---

## Resultados

Desde que desplegamos esta arquitectura en producción:

- **Cerca del 70 % de las conversaciones** se resuelven de principio a fin sin una persona
- **Duración promedio de la conversación**: 8 mensajes antes de agendar una llamada
- **Tiempo de respuesta**: menos de 2 segundos en p95 con más de 1,000 conversaciones diarias
- **Tasa de traspaso**: cerca del 30 %, y son las conversaciones de alta intención que cierran más rápido

---

## ¿Construirlo o comprarlo?

Si estás comparando un constructor de agentes de IA para WhatsApp, un kit de agentes o una plataforma de agentes generales conectada a WhatsApp, la pregunta real es cuánto de tu proceso tiene que manejar el agente.

Usa una herramienta lista cuando el trabajo es simple: responder preguntas comunes desde un conjunto fijo de documentos, con poco volumen y sin escribir en otros sistemas. Para un negocio pequeño en Colombia que solo necesita lo básico, [Bloomify](https://bloomify.tech) ofrece un agente de WhatsApp listo para usar.

Construye un agente a la medida cuando:

- La conversación tiene etapas, como calificar, cotizar, agendar y traspasar
- El agente tiene que escribir en tu CRM, calendario, sistema contable o ERP
- Necesitas ver por qué el agente dijo lo que dijo, y poder cambiarlo
- El volumen es tan alto que el tiempo de respuesta y el costo por conversación importan

Si estás en el primer grupo, una herramienta lista es más rápida y barata. Si estás en el segundo, para eso sirve la arquitectura de arriba.

## Preguntas sobre agentes de IA en WhatsApp

### ¿Un agente de IA en WhatsApp puede atender fuera de horario y agendar llamadas?

Sí. El agente responde a cualquier hora con tu propia información, califica al lead y agenda una llamada en el calendario de tu equipo de ventas para el siguiente horario hábil. Escribí la configuración completa en [la guía de agentes de IA en WhatsApp fuera de horario](/es/blog/agente-de-ia-en-whatsapp-fuera-de-horario).

### ¿Puede recoger los datos de un proyecto y dar un presupuesto inicial?

Sí, con límites. El agente hace las preguntas que haría tu estimador y devuelve un rango según tus reglas, y luego pasa la conversación a una persona para lo que requiere criterio. Los detalles están en [la guía de agentes de WhatsApp para cotizaciones y presupuestos](/es/blog/agente-de-ia-en-whatsapp-para-cotizaciones-y-presupuestos).

### ¿Cómo se maneja WhatsApp con varios equipos?

Con un registro de conversación por cliente, guardado fuera de los agentes, con una etapa y un responsable. El enrutador lee la etapa y la intención detectada y manda el chat al agente correcto o a la cola del equipo correcto. Los equipos no comparten un prompt, solo el registro de la conversación.

### ¿Un solo agente puede cubrir WhatsApp, voz y correo con contexto compartido?

Solo si el estado de la conversación pertenece al cliente y no al canal. El diseño de arriba identifica el registro por número de teléfono, lo cual sirve para WhatsApp. Para sumar voz y correo, lo identificas por cliente y tratas cada canal como un adaptador que lee y escribe el mismo registro.

### ¿Cuándo pasa el agente la conversación a una persona?

Cuando la confianza baja de 0.7 en un lead calificado, cuando el cliente pide una persona, o después de tres mensajes seguidos sin resolver. Mira [El disparador del traspaso a una persona](#el-disparador-del-traspaso-a-una-persona) más arriba.

## Lo que haría distinto

Lo único que cambiaría: **usar antes un framework de agentes de verdad** (como LangGraph o una máquina de estados propia) en lugar de construir la lógica de enrutamiento desde cero. Lo refactorizamos en el tercer mes y redujimos la complejidad en un 40 %.

Puedes ver esta plataforma junto a los otros sistemas que tengo en producción en la [página de inicio](/es#work). También escribí sobre cómo un agente de WhatsApp [se encargó de registrar facturas en QuickBooks](/es/blog/de-whatsapp-a-quickbooks-con-un-agente-de-ia) y sobre un [pipeline de prospección de leads con IA usando ZoomInfo, Claude y Pipedrive](/es/blog/prospeccion-de-leads-con-ia-zoominfo-claude-pipedrive).

Si quieres un agente así para tu negocio, mira el [servicio de agentes de IA para WhatsApp](/es/servicios/agentes-de-ia-para-whatsapp). Y si lo estás construyendo tú y quieres hablar de arquitectura, [agenda una llamada](https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ3T7zeEOYTFQmof-sbNifFo37K0uW123TO1tf3L6AEUr-2qhDbR8Txol7-9zoAdi6NfmfNTOtQs).
