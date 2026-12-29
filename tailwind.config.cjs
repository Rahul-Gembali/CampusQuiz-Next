module.exports = {
      content: ['./index.html'],
      darkMode: 'class',
      theme: {
        extend: {
          colors: {
            crimson: {
              50: '#fff1f2',  // Soft Blush Rose (Selected option fill)
              100: '#ffe4e6',
              200: '#fecdd3', // Hairline pill border
              300: '#fda4af',
              400: '#f87171',
              500: '#ef4444',
              600: '#dc2626', // Active interactive crimson (Focus rings & selected borders)
              700: '#b91c1c',
              800: '#991b1b', // Primary academic crimson (College crest & primary CTAs)
              900: '#881337',
              950: '#4c0519',
            },
            brand: {
              50: '#fff1f2',
              100: '#ffe4e6',
              200: '#fecdd3',
              400: '#f87171',
              500: '#ef4444',
              600: '#dc2626',
              700: '#b91c1c',
              800: '#991b1b',
              900: '#881337',
            },
            surface: {
              50: '#ffffff',
              100: '#f8fafc',
              200: '#f1f5f9',
              300: '#e2e8f0',
              700: '#334155',
              800: '#27272a',
              850: '#18181b',
              900: '#121215',
              950: '#09090b',
            }
          },
          fontFamily: {
            sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
            mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace']
          }
        }
      }
    };
