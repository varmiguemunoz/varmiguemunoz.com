import type { Locale } from '@/lib/i18n';

export type LegalDocument = {
  title: string;
  description: string;
  updated: string;
  text: string;
};

const termsEn = `
1. Introduction

These Terms and Conditions govern the services provided by Bloomilite LLC ("we", "us") through www.varmiguemunoz.com, a site operated by Miguel Angel Muñoz. By hiring any of our services you agree to these Terms. Please read them carefully.

2. Services

We provide AI integration and software services: AI automation, AI agent development, WhatsApp AI agents, MCP server development, the backend and frontend development around them, and technology consulting. The scope of each project is defined in a written proposal.

The companies we run, AliMunozAdvisory, Pintoso and Bloomify, sell their own services under their own terms, published on their websites.

3. Proposals and quotes

Every project starts with a free discovery call. After the call we send a written proposal with the scope, deliverables, timeline, price and payment model, hourly or fixed price.

No work starts and nothing is charged until you approve the proposal.

4. Payments and billing

Payments follow the schedule set in each proposal, for example an upfront payment, payments by milestone or periodic invoices for hourly work.

Prices do not include taxes or third party costs such as hosting, domains, software licenses, AI model usage or messaging providers, unless the proposal says so.

We may pause work on an account with overdue payments until it is settled.

5. Guarantee

Every service includes a guarantee. What it covers, for how long and how it is applied are written in the proposal for each project, before you commit to anything.

6. Client responsibilities

You agree to provide the information, access and approvals the project needs.

You are responsible for the accuracy and legality of the content, data and trademarks you provide. Deliverables may not be used for unlawful purposes or in violation of applicable laws.

7. Delivery and support

Timelines are set in each proposal. Every project ends with documentation and a handoff.

Support after delivery is provided for the period stated in the proposal, or through a separate maintenance agreement.

8. Changes in scope

Changes to the agreed scope are quoted separately and only start after your approval.

9. Cancellations and refunds

You can cancel a project at any time by writing to us. Refunds follow the guarantee stated in the proposal. Outside of that guarantee, work already delivered is not refundable.

10. Intellectual property

You keep ownership of your original content, data and trademarks.

The code, designs and documentation we create for you are transferred to you once the project is paid in full, except for third party components subject to their own licenses.

11. Confidentiality

We keep your data, systems and business information confidential. We do not publish client names, screenshots or data without your written permission.

12. AI systems

AI systems can make mistakes. We design them with validation, limits and human review where it matters, and you remain responsible for the decisions made with their output.

13. Limitation of liability

We do not guarantee specific business outcomes such as sales, traffic or conversions.

We are not liable for downtime, domain issues or failures of third party services outside our control.

14. Data privacy

The use of personal data is governed by our Privacy Policy, which forms part of these Terms.

15. Changes to these Terms

We may update these Terms. Changes take effect once published on this page and do not affect proposals already approved.

16. Governing law and contact

These Terms are governed by the laws of the United States of America. Any dispute will be subject to the competent courts in that jurisdiction.

For any question about these Terms, write to varmiguemunoz@gmail.com.
`;

const termsEs = `
1. Introducción

Estos Términos y Condiciones regulan los servicios que presta Bloomilite LLC ("nosotros") a través de www.varmiguemunoz.com, un sitio operado por Miguel Angel Muñoz. Al contratar cualquiera de nuestros servicios aceptas estos Términos. Léelos con atención.

2. Servicios

Prestamos servicios de integración de IA y de software: automatización con IA, desarrollo de agentes de IA, agentes de IA para WhatsApp, desarrollo de servidores MCP, el desarrollo backend y frontend alrededor de ellos, y consultoría tecnológica. El alcance de cada proyecto se define en una propuesta por escrito.

Las empresas que dirigimos, AliMunozAdvisory, Pintoso y Bloomify, venden sus propios servicios bajo sus propios términos, publicados en sus sitios web.

3. Propuestas y cotizaciones

Todo proyecto empieza con una llamada de descubrimiento gratis. Después de la llamada enviamos una propuesta por escrito con el alcance, los entregables, los tiempos, el precio y la forma de pago, por horas o a precio fijo.

Ningún trabajo empieza y nada se cobra hasta que apruebes la propuesta.

4. Pagos y facturación

Los pagos siguen el calendario de cada propuesta, por ejemplo un pago inicial, pagos por hitos o facturas periódicas para el trabajo por horas.

Los precios no incluyen impuestos ni costos de terceros como hosting, dominios, licencias de software, uso de modelos de IA o proveedores de mensajería, salvo que la propuesta diga lo contrario.

Podemos pausar el trabajo de una cuenta con pagos vencidos hasta que se ponga al día.

5. Garantía

Todos los servicios incluyen una garantía. Qué cubre, por cuánto tiempo y cómo se aplica queda por escrito en la propuesta de cada proyecto, antes de que te comprometas con nada.

6. Responsabilidades del cliente

Te comprometes a entregar la información, los accesos y las aprobaciones que el proyecto necesita.

Eres responsable de la veracidad y la legalidad del contenido, los datos y las marcas que entregas. Los entregables no pueden usarse con fines ilegales ni en contra de las leyes aplicables.

7. Entrega y soporte

Los tiempos se definen en cada propuesta. Todo proyecto termina con documentación y una entrega.

El soporte después de la entrega se da durante el periodo indicado en la propuesta, o mediante un acuerdo de mantenimiento aparte.

8. Cambios de alcance

Los cambios al alcance acordado se cotizan por separado y solo empiezan después de tu aprobación.

9. Cancelaciones y reembolsos

Puedes cancelar un proyecto en cualquier momento escribiéndonos. Los reembolsos siguen la garantía indicada en la propuesta. Por fuera de esa garantía, el trabajo ya entregado no es reembolsable.

10. Propiedad intelectual

Conservas la propiedad de tu contenido original, tus datos y tus marcas.

El código, los diseños y la documentación que creamos para ti se te transfieren una vez el proyecto esté pagado en su totalidad, excepto los componentes de terceros sujetos a sus propias licencias.

11. Confidencialidad

Mantenemos la confidencialidad de tus datos, tus sistemas y la información de tu negocio. No publicamos nombres de clientes, capturas ni datos sin tu permiso por escrito.

12. Sistemas de IA

Los sistemas de IA pueden equivocarse. Los diseñamos con validación, límites y revisión humana donde importa, y tú sigues siendo responsable de las decisiones que tomes con sus resultados.

13. Limitación de responsabilidad

No garantizamos resultados de negocio específicos como ventas, tráfico o conversiones.

No somos responsables por caídas, problemas de dominio o fallas de servicios de terceros fuera de nuestro control.

14. Privacidad de los datos

El uso de los datos personales se rige por nuestra Política de Privacidad, que forma parte de estos Términos.

15. Cambios a estos Términos

Podemos actualizar estos Términos. Los cambios rigen desde que se publican en esta página y no afectan las propuestas ya aprobadas.

16. Ley aplicable y contacto

Estos Términos se rigen por las leyes de los Estados Unidos de América. Cualquier disputa quedará sujeta a los tribunales competentes de esa jurisdicción.

Para cualquier pregunta sobre estos Términos, escribe a varmiguemunoz@gmail.com.
`;

const privacyEn = `
1. Who we are

This website, www.varmiguemunoz.com, is operated by Bloomilite LLC, 4022 E Greenway Rd, Phoenix, AZ 85032, United States. For any question about this policy, write to varmiguemunoz@gmail.com.

2. What we collect

When you use the contact form we collect your first and last name, your email and the message you write. The form runs on dForms. When you book a call, the booking is handled by Google Calendar under Google's own privacy policy.

We use Vercel Web Analytics and Speed Insights to understand how the site is used and how fast it loads. They collect aggregated, anonymous usage data and do not use cookies to identify you.

3. How we use it

We use your contact details to reply to your message, to follow up about your request and to send occasional emails related to our services. You can unsubscribe from those emails at any time.

4. Who processes it

Your message is received through dForms, our form provider, and stored in our own lead records in Google Sheets. These providers process the data on our behalf and only for these purposes.

5. Sharing

We do not sell your personal data and we do not share it with third parties for their own marketing.

6. Retention

We keep your data for as long as we need it to answer your request and maintain our business relationship, or until you ask us to delete it.

7. Your rights

You can ask to access, correct or delete your personal data by writing to varmiguemunoz@gmail.com. We answer within 30 days.

8. Other websites

This site links to other websites, including the companies we run. Each one has its own privacy policy.

9. Changes to this policy

We may update this policy. Changes take effect once published on this page.
`;

const privacyEs = `
1. Quiénes somos

Este sitio, www.varmiguemunoz.com, es operado por Bloomilite LLC, 4022 E Greenway Rd, Phoenix, AZ 85032, Estados Unidos. Para cualquier pregunta sobre esta política, escribe a varmiguemunoz@gmail.com.

2. Qué datos recogemos

Cuando usas el formulario de contacto recogemos tu nombre y apellido, tu correo y el mensaje que escribes. El formulario funciona con dForms. Cuando agendas una llamada, la reserva la gestiona Google Calendar bajo la política de privacidad de Google.

Usamos Vercel Web Analytics y Speed Insights para entender cómo se usa el sitio y qué tan rápido carga. Recogen datos de uso agregados y anónimos y no usan cookies para identificarte.

3. Para qué los usamos

Usamos tus datos de contacto para responder tu mensaje, hacer seguimiento a tu solicitud y enviarte correos ocasionales sobre nuestros servicios. Puedes darte de baja de esos correos cuando quieras.

4. Quién los procesa

Tu mensaje llega a través de dForms, nuestro proveedor de formularios, y se guarda en nuestro registro de leads en Google Sheets. Estos proveedores procesan los datos en nuestro nombre y solo para estos fines.

5. Con quién los compartimos

No vendemos tus datos personales ni los compartimos con terceros para su propio marketing.

6. Cuánto tiempo los guardamos

Guardamos tus datos mientras los necesitemos para responder tu solicitud y mantener nuestra relación comercial, o hasta que nos pidas borrarlos.

7. Tus derechos

Puedes pedir acceso, corrección o eliminación de tus datos personales escribiendo a varmiguemunoz@gmail.com. Respondemos en un plazo de 30 días.

8. Otros sitios web

Este sitio tiene enlaces a otros sitios, incluidas las empresas que dirigimos. Cada uno tiene su propia política de privacidad.

9. Cambios a esta política

Podemos actualizar esta política. Los cambios rigen desde que se publican en esta página.
`;

const documents = {
  terms: {
    en: {
      title: 'Terms and Conditions',
      description: 'Terms and conditions for the AI integration and software services Bloomilite LLC provides through www.varmiguemunoz.com.',
      updated: 'Last updated December 11, 2026',
      text: termsEn,
    },
    es: {
      title: 'Términos y Condiciones',
      description: 'Términos y condiciones de los servicios de integración de IA y software que presta Bloomilite LLC a través de www.varmiguemunoz.com.',
      updated: 'Última actualización: 11 de diciembre de 2026',
      text: termsEs,
    },
  },
  privacy: {
    en: {
      title: 'Privacy Policy',
      description: 'How Bloomilite LLC collects, uses and protects the personal data you share through www.varmiguemunoz.com.',
      updated: 'Last updated December 13, 2026',
      text: privacyEn,
    },
    es: {
      title: 'Política de Privacidad',
      description: 'Cómo Bloomilite LLC recoge, usa y protege los datos personales que compartes a través de www.varmiguemunoz.com.',
      updated: 'Última actualización: 13 de diciembre de 2026',
      text: privacyEs,
    },
  },
} satisfies Record<string, Record<Locale, LegalDocument>>;

export const legalDocument = (name: keyof typeof documents, locale: Locale): LegalDocument => documents[name][locale];
