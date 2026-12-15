---
title: 'WhatsApp AI Agent for Quotes and Estimates'
description: 'How a WhatsApp AI agent collects project details, gives a first estimate range, books the consultation and hands complex jobs to your team.'
pubDate: 2026-12-15
readtime: '7 min read'
category: 'ai-tools'
tags: ['whatsapp', 'ai agents', 'estimates', 'quotes', 'lead qualification']
authors: ['varmiguemunoz']
draft: false
service: 'whatsapp-ai-agents'
---

A customer writes "how much to redo my kitchen?" at nine at night. In most businesses that message waits until morning, and by then the customer has asked two other companies.

A WhatsApp AI agent can answer right away. It asks the questions your estimator would ask, gives an initial price range, books the consultation and sends your team a complete brief. Your estimator starts the day with qualified jobs instead of one-line messages.

This is how that agent works, where it should stop and hand the job to a person, and what you need before building one.

## What the agent does, step by step

1. **Greets and identifies the job.** Kitchen remodel, roof repair, landscaping, whatever you sell.
2. **Collects the project details.** Type of work, size, location, timeline and photos, in the order your estimator would ask.
3. **Returns a first estimate range.** Calculated from your own price rules, never invented by the model.
4. **Books the consultation.** Offers open slots on your calendar and confirms one.
5. **Hands off with a brief.** Your team gets a summary, the photos and the estimate range in one place.
6. **Keeps the customer updated.** Visit reminders and status messages without anyone typing them.

## Collecting details without a form

People send photos and voice notes before they fill out any form. The agent accepts both. Voice notes are transcribed and handled like any other message, and photos are attached to the brief so your estimator sees what the customer sees.

The agent asks one question at a time and remembers the answers. If the customer says "about 200 square feet" in the third message, it does not ask for the size again in the sixth. This is the stage machine from the [architecture behind a production WhatsApp agent](/blog/whatsapp-ai-agents-production-architecture), with a new stage for the estimate.

## How the estimate works

The model never decides the price. It collects the inputs, and a function you control calculates the range from your own rules: price per unit, material tiers, labor rates, minimum jobs.

```typescript
type Stage = 'greeting' | 'details' | 'estimate' | 'scheduling' | 'handoff';

function estimateRange(job: JobDetails): { low: number; high: number } {
  const base = priceTable[job.type] * job.size;
  return { low: base * 0.85, high: base * 1.2 };
}
```

The agent then phrases the result in plain language. It always gives a range, and it always says the number is an initial estimate that your team confirms after reviewing the job. That keeps the customer informed without making a promise your team has to break.

## When the agent should not estimate

An estimate agent is only useful if it knows its limits. It should hand the conversation to a person when:

- The job type is unusual or outside your price table
- The size or scope is far outside the normal range
- The work involves permits, structural changes or anything that needs a site visit to judge
- The customer asks for a fixed price or a written quote
- Key details are still missing after two attempts to collect them
- The customer asks for a person at any point

The handoff carries the whole conversation, so nobody starts over. The rules are the same ones described in [the handoff trigger](/blog/whatsapp-ai-agents-production-architecture#the-handoff-trigger).

## Booking the consultation

Once the estimate is delivered, the agent offers the next open slots on your calendar, books the one the customer picks and sends a reminder before the visit. Your estimator gets the brief attached to the calendar event, so the consultation starts from real information.

## Updates after the first conversation

When a job moves forward, the agent can send the customer a message: estimate sent, visit confirmed for tomorrow, crew on the way. These messages follow WhatsApp rules. They go only to people who wrote to you, and messages outside the 24 hour conversation window use templates approved by WhatsApp.

## What you need to build one

- **Your price rules.** A table or formula your estimator already uses, even if it lives in a spreadsheet.
- **Your question list.** The five to ten things you always ask before quoting.
- **Your calendar.** So the agent can offer and book real slots.
- **Somewhere to send the brief.** A CRM, a Google Sheet or an email inbox.

## When it makes sense

This works well when your jobs follow patterns, customers write to you on WhatsApp, and your estimator spends hours answering the same first questions. It does not replace a site visit or a final quote. It makes sure that every visit your team makes starts with a qualified customer and a complete brief.

If you want an agent like this for your business, see the [WhatsApp AI agents service](/services/whatsapp-ai-agents) or [send me two lines about how you quote today](/#contact).
