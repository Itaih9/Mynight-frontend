/**
 * Tailwind is built here, not in the visitor's browser. It used to load from
 * cdn.tailwindcss.com, a 126 KB script that generated every style on the phone
 * before the page could show. The version stays 3.4.17, the one that CDN served,
 * so the output is the same.
 *
 * Class names must appear whole in the source: `bg-${x}` is not found. The
 * desktop packages section builds four that way, so their values are listed in
 * safelist, and blocklist drops the unfilled templates the scanner picks up.
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  safelist: [
    'text-[84px]', 'text-[102.5px]', 'text-[31px]', 'text-[41px]',
    'h-[160px]', 'h-[183px]', 'translate-x-[-13px]',
  ],
  blocklist: [
    'text-[${cfg.ctaFontSize}px]', 'text-[${cfg.priceFontSize}px]',
    'h-[${cfg.ctaHeight}px]', 'translate-x-[${cfg.priceX}px]',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Heebo', 'sans-serif'],
        rubik: ['Rubik', 'sans-serif'],
        cursive: ['Dancing Script', 'cursive'],
        serif: ['Playfair Display', 'serif'],
        anka: ['Amatic SC', 'cursive'],
        dynalight: ['Dynalight', 'cursive'],
        vibes: ['"Great Vibes"', 'cursive'],
        cinzel: ['"Cinzel Decorative"', 'cursive'],
        'mr-dafoe': ['"Mr Dafoe"', 'cursive'],
        rouge: ['"Rouge Script"', 'cursive'],
        bona: ['"Bona Nova SC"', 'serif'],
        noto: ['"Noto Serif Hebrew"', 'serif'],
        secular: ['"Secular One"', 'sans-serif'],
      },
      colors: {
        charcoal: '#111111',
        gray: {
          50: '#F9FAFB',
          100: '#F3F4F6',
          200: '#E5E7EB',
          800: '#1F2937',
          900: '#111827',
        },
        editorial: {
           black: '#000000',
           charcoal: '#111111',
        },
        gold: {
          primary: '#F5C518',
          secondary: '#F9D970',
        }
      }
    }
  },
};
