import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Per-route <title>, meta description and canonical link.
 *
 * Every URL used to share one title and no description, so Google listed the
 * whole site as a single page. Google runs this script, so per-route values
 * here do reach search results. WhatsApp and Facebook previews do NOT run
 * scripts: they read the static tags in index.html, which carry the site-wide
 * defaults.
 */

const SITE = 'https://mynight.co.il';

const DEFAULT = {
  title: 'My Night | אלבום שיתופי לחתונה עם זיהוי פנים',
  description:
    'האורחים מעלים תמונות וסרטונים מהחתונה דרך QR, בלי להוריד אפליקציה, וכל אחד מוצא את התמונות שלו עם סלפי. כל התמונות מהחתונה במקום אחד.',
};

const META: Record<string, { title: string; description?: string }> = {
  '/': DEFAULT,
  '/here-i-am': {
    title: 'Here I Am | כל אורח מקבל את התמונות שלו מהחתונה | My Night',
    description:
      'סלפי אחד, וכל אורח מקבל אלבום אישי עם התמונות שבהן הוא מופיע, כולל התמונות של הצלם. בלי לחפש בין אלפי תמונות.',
  },
  '/flash': {
    title: 'מצלמה חד-פעמית דיגיטלית לחתונה | My Night',
    description:
      'האורחים סורקים QR ומצלמים מהטלפון, בלי להוריד כלום. את התמונות מגלים בבוקר שאחרי. מתחילים בחינם.',
  },
  '/gift': {
    title: 'מתנה לזוג שמתחתן | My Night',
    description: 'כרטיס מתנה ל-My Night לזוג שמתחתן: אלבום שיתופי לחתונה עם זיהוי פנים.',
  },
  '/gallery-showcase': {
    title: 'גלריה לדוגמה | My Night',
    description: 'ככה נראית גלריה של חתונה ב-My Night: כל התמונות של האורחים והצלם במקום אחד.',
  },
  '/help': { title: 'שאלות נפוצות | My Night' },
  '/terms': { title: 'תנאי שימוש | My Night' },
  '/affiliate': {
    title: 'תוכנית שותפים | My Night',
    description: 'ספקי חתונות ממליצים על My Night לזוגות שלהם ומקבלים עמלה על כל הזמנה.',
  },
  '/register': { title: 'הרשמה | My Night' },
  '/review': { title: 'השאירו ביקורת | My Night' },
  '/start': { title: 'מתחילים | My Night' },
};

const setMeta = (selector: string, attr: 'content' | 'href', value: string, create: () => HTMLElement) => {
  let el = document.head.querySelector(selector) as HTMLElement | null;
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
};

export const RouteMeta = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
    const meta = META[path];
    const title = meta?.title ?? DEFAULT.title;
    const description = meta?.description ?? DEFAULT.description;

    document.title = title;
    setMeta('meta[name="description"]', 'content', description, () => {
      const m = document.createElement('meta');
      m.setAttribute('name', 'description');
      return m;
    });
    // Only the public marketing pages get a canonical. Private pages (guest
    // albums, the couple's gallery, admin) are kept out of search by robots.txt.
    if (meta) {
      setMeta('link[rel="canonical"]', 'href', SITE + (path === '/' ? '/' : path), () => {
        const l = document.createElement('link');
        l.setAttribute('rel', 'canonical');
        return l;
      });
    } else {
      document.head.querySelector('link[rel="canonical"]')?.remove();
    }
  }, [pathname]);

  return null;
};
