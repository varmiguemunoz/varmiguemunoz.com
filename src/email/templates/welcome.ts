import type { WelcomeEmailInput } from '@/interfaces/email';
import { escapeHtml } from '../html.ts';
import { CAL_LINK } from '@/data/site';

const COPY = {
  en: {
    subject: (first: string) => `Got your message, ${first}`,
    heading: (first: string) => `Got it, ${first}. Talk soon.`,
    introStart: 'Thanks for reaching out. Your message is in my inbox and I will reply personally within',
    introTime: '24 hours',
    introEnd: 'usually sooner, with a direct read on whether it is a fit.',
    sentLabel: 'What you sent',
    callPrompt: 'Prefer to talk it through sooner?',
    callCta: 'Book a free 30 minute call',
    role: 'AI Integration Engineer',
    footer: 'You are receiving this because you contacted me through varmiguemunoz.com.',
    greeting: (first: string) => `Hi ${first},`,
    textIntro:
      'Thanks for reaching out. Your message is in my inbox and I will reply personally within 24 hours, usually sooner, with a direct read on whether it is a fit.',
    textCall: 'Want to talk sooner? Book a free 30 minute call:',
    siteUrl: 'https://www.varmiguemunoz.com',
  },
  es: {
    subject: (first: string) => `Recibí tu mensaje, ${first}`,
    heading: (first: string) => `Recibido, ${first}. Hablamos pronto.`,
    introStart: 'Gracias por escribirme. Tu mensaje ya está en mi bandeja y te respondo personalmente en menos de',
    introTime: '24 horas',
    introEnd: 'casi siempre antes, con una opinión directa sobre si encaja.',
    sentLabel: 'Lo que enviaste',
    callPrompt: '¿Prefieres hablarlo antes?',
    callCta: 'Agenda una llamada gratis de 30 minutos',
    role: 'Ingeniero de integración de IA',
    footer: 'Recibes este correo porque me escribiste desde varmiguemunoz.com.',
    greeting: (first: string) => `Hola ${first},`,
    textIntro:
      'Gracias por escribirme. Tu mensaje ya está en mi bandeja y te respondo personalmente en menos de 24 horas, casi siempre antes, con una opinión directa sobre si encaja.',
    textCall: '¿Quieres hablar antes? Agenda una llamada gratis de 30 minutos:',
    siteUrl: 'https://www.varmiguemunoz.com/es',
  },
};

const copyFor = (input: WelcomeEmailInput) => COPY[input.locale] ?? COPY.en;

const firstName = (input: WelcomeEmailInput) => input.name.split(/\s+/)[0] || input.name;

function subject(input: WelcomeEmailInput): string {
  return copyFor(input).subject(firstName(input));
}

function html(input: WelcomeEmailInput): string {
  const first = escapeHtml(firstName(input));
  const message = escapeHtml(input.message);
  const copy = copyFor(input);

  const C = {
    paper: '#EEF1F4',
    white: '#FFFFFF',
    ink: '#171513',
    slate: '#3B4A5E',
    line: '#D5DBE3',
    amber: '#E77B32',
  };

  return `
    <!DOCTYPE html>
    <html lang="${input.locale}">
      <head>
        <meta charset="UTF-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0"
        />
        <meta name="color-scheme" content="light" />
        <meta name="x-apple-disable-message-reformatting" />
        <title>${subject(input)}</title>
      </head>

      <body
        style="
          margin: 0;
          padding: 0;
          background-color: ${C.paper};
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif;
          color: ${C.slate};
        "
      >
        <span
          style="
            display: none;
            max-height: 0;
            overflow: hidden;
            opacity: 0;
          "
        >
          I got your message and will reply personally within 24 hours.
        </span>

        <table
          role="presentation"
          width="100%"
          cellspacing="0"
          cellpadding="0"
          border="0"
          style="
            width: 100%;
            margin: 0;
            padding: 0;
            background-color: ${C.paper};
          "
        >
          <tr>
            <td align="center" style="padding: 40px 16px;">
              <table
                role="presentation"
                width="100%"
                cellspacing="0"
                cellpadding="0"
                border="0"
                style="width: 100%; max-width: 560px;"
              >
                <!-- Header -->
                <tr>
                  <td style="padding: 0 4px 24px;">
                    <table
                      role="presentation"
                      cellspacing="0"
                      cellpadding="0"
                      border="0"
                    >
                      <tr>
                        <td
                          width="28"
                          height="28"
                          align="center"
                          valign="middle"
                          style="
                            background-color: ${C.ink};
                            border-radius: 6px;
                          "
                        >
                          <span
                            style="
                              display: inline-block;
                              width: 8px;
                              height: 8px;
                              border-radius: 4px;
                              background-color: ${C.amber};
                            "
                          ></span>
                        </td>

                        <td
                          style="
                            padding-left: 10px;
                            font-size: 16px;
                            line-height: 28px;
                            font-weight: 600;
                            color: ${C.ink};
                            letter-spacing: -0.01em;
                          "
                        >
                          varmiguemunoz
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Content -->
                <tr>
                  <td
                    style="
                      padding: 40px 36px;
                      background-color: ${C.white};
                      border-radius: 16px;
                    "
                  >
                    <h1
                      style="
                        margin: 0 0 20px;
                        font-size: 28px;
                        line-height: 32px;
                        font-weight: 600;
                        letter-spacing: -0.02em;
                        color: ${C.ink};
                      "
                    >
                      ${copy.heading(first)}
                    </h1>

                    <p
                      style="
                        margin: 0 0 16px;
                        font-size: 16px;
                        line-height: 26px;
                        color: ${C.slate};
                      "
                    >
                      ${copy.introStart}
                      <strong style="color: ${C.ink};">${copy.introTime}</strong>,
                      ${copy.introEnd}
                    </p>

                    <p
                      style="
                        margin: 28px 0 8px;
                        font-size: 13px;
                        line-height: 20px;
                        font-weight: 600;
                        color: ${C.slate};
                      "
                    >
                      ${copy.sentLabel}
                    </p>

                    <div
                      style="
                        margin: 0 0 28px;
                        padding: 16px 18px;
                        background-color: ${C.paper};
                        border-radius: 12px;
                        border-top: 2px solid ${C.amber};
                        font-size: 15px;
                        line-height: 24px;
                        color: ${C.ink};
                        white-space: pre-wrap;
                        overflow-wrap: anywhere;
                      "
                    >${message}</div>

                    <p
                      style="
                        margin: 0 0 20px;
                        font-size: 16px;
                        line-height: 26px;
                        color: ${C.slate};
                      "
                    >
                      ${copy.callPrompt}
                    </p>

                    <table
                      role="presentation"
                      cellspacing="0"
                      cellpadding="0"
                      border="0"
                    >
                      <tr>
                        <td
                          style="
                            background-color: ${C.amber};
                            border-radius: 12px;
                          "
                        >
                          <a
                            href="${CAL_LINK}"
                            target="_blank"
                            style="
                              display: inline-block;
                              padding: 14px 22px;
                              font-size: 15px;
                              line-height: 20px;
                              font-weight: 600;
                              color: ${C.ink};
                              text-decoration: none;
                            "
                          >
                            ${copy.callCta} &rarr;
                          </a>
                        </td>
                      </tr>
                    </table>

                    <!-- Signature -->
                    <table
                      role="presentation"
                      width="100%"
                      cellspacing="0"
                      cellpadding="0"
                      border="0"
                      style="
                        width: 100%;
                        margin-top: 36px;
                        border-top: 1px solid ${C.line};
                      "
                    >
                      <tr>
                        <td
                          style="
                            padding-top: 20px;
                            font-size: 15px;
                            line-height: 24px;
                            color: ${C.ink};
                          "
                        >
                          <strong>Miguel Angel Muñoz</strong>
                          <br />
                          <span style="color: ${C.slate};">
                            ${copy.role}
                          </span>
                          <br />
                          <a
                            href="${copy.siteUrl}"
                            style="
                              color: ${C.ink};
                              text-decoration: underline;
                            "
                          >
                            varmiguemunoz.com
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Footer -->
                <tr>
                  <td
                    style="
                      padding: 20px 8px 0;
                      font-size: 12px;
                      line-height: 18px;
                      color: ${C.slate};
                      text-align: center;
                    "
                  >
                    ${copy.footer}
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `.trim();
}

function text(input: WelcomeEmailInput): string {
  const copy = copyFor(input);

  return `
${copy.greeting(firstName(input))}

${copy.textIntro}

${copy.sentLabel}:
${input.message}

${copy.textCall} ${CAL_LINK}

Miguel Angel Muñoz
${copy.role}
${copy.siteUrl}

${copy.footer}
  `.trim();
}

const welcomeTemplate = { subject, html, text };

export default welcomeTemplate;
