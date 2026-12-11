/** @type {import('tailwindcss').Config} */

const channel = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  content: ['./src/**/*.{astro,html,js,ts,md,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Montserrat', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Departure Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        charcoal: {
          DEFAULT: channel('charcoal'),
          raised: channel('charcoal-raised'),
          high: channel('charcoal-high'),
        },
        line: channel('line'),
        cream: {
          DEFAULT: channel('cream'),
          dim: channel('cream-dim'),
        },
        sand: channel('sand'),
        orange: {
          DEFAULT: channel('orange'),
          deep: channel('orange-deep'),
          ink: channel('orange-ink'),
          lift: channel('orange-lift'),
        },
        sage: channel('sage'),
        mustard: channel('mustard'),
        coral: channel('coral'),
        dusk: channel('dusk'),
      },
      borderColor: {
        DEFAULT: channel('line'),
      },
      borderRadius: {
        sm: '10px',
        md: '14px',
        lg: '22px',
      },
      maxWidth: {
        wrap: '1200px',
        read: '44rem',
      },
      transitionTimingFunction: {
        settle: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
      },
    },
  },
  plugins: [],
};
