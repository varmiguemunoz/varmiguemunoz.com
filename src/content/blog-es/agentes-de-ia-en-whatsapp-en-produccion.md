---
title: 'Agentes de IA para WhatsApp que funcionan en producción'
description: 'La arquitectura multiagente detrás de una plataforma de IA en WhatsApp que califica leads, agenda citas y maneja más de 1,000 conversaciones al día.'
pubDate: 2025-04-15
updatedDate: 2026-10-07
readtime: '8 min de lectura'
category: 'ai-tools'
tags: ['whatsapp', 'agentes de ia', 'automatización', 'backend']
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

Este artículo explica la arquitectura exacta que usamos en [TuVendedor24](https://tuvendedor24.com) para manejar más de 1,000 conversaciones diarias.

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

Desde que desplegamos esta arquitectura en TuVendedor24:

- **Cerca del 70 % de las conversaciones** se resuelven de principio a fin sin una persona
- **Duración promedio de la conversación**: 8 mensajes antes de agendar una llamada
- **Tiempo de respuesta**: menos de 2 segundos en p95 con más de 1,000 conversaciones diarias
- **Tasa de traspaso**: cerca del 30 %, y son las conversaciones de alta intención que cierran más rápido

---

## Lo que haría distinto

Lo único que cambiaría: **usar antes un framework de agentes de verdad** (como LangGraph o una máquina de estados propia) en lugar de construir la lógica de enrutamiento desde cero. Lo refactorizamos en el tercer mes y redujimos la complejidad en un 40 %.

Puedes ver esta plataforma junto a los otros sistemas que tengo en producción en la [página de inicio](/es#work). También escribí sobre cómo un agente de WhatsApp [se encargó de registrar facturas en QuickBooks](/es/blog/de-whatsapp-a-quickbooks-con-un-agente-de-ia) y sobre un [pipeline de prospección de leads con IA usando ZoomInfo, Claude y Pipedrive](/es/blog/prospeccion-de-leads-con-ia-zoominfo-claude-pipedrive).

Si estás construyendo un agente de WhatsApp y quieres hablar de arquitectura, [agenda una llamada](https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ3T7zeEOYTFQmof-sbNifFo37K0uW123TO1tf3L6AEUr-2qhDbR8Txol7-9zoAdi6NfmfNTOtQs).
