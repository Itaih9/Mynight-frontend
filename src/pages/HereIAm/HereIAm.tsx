import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, ScanFace, Camera, Send } from 'lucide-react';
import { contactApi } from '@/services/api/contact.api';
import { trackContact, trackLead } from '@/lib/track';
import { useAlbumPrices } from '@/lib/useAlbumPrices';
import { ROUTES } from '@/config/routes';
import { pictureLink, PICTURE_LINK_STYLE } from '@/lib/pictureLink';

/**
 * Dedicated product page for the Here I Am package (החכמה).
 *
 * Single-product on purpose — it's the destination for every upsell CTA (the
 * פלאש success screen, the popup, and the pre-wedding emails), so it never
 * competes with the other tiers. It captures a lead through the existing contact
 * endpoint and the sale is closed by hand. The first screen shows the price (in
 * the visitor's price-test arm), a two-field form and WhatsApp (owner,
 * 2026-12-26): one in five visitors reached the form at the bottom, none sent it.
 */
/** Guest photos that float behind the woman, same set as the mobile-landing hero. */
const FLOATING_SHOTS = [
  'https://d1sayt91mdit04.cloudfront.net/static/landing/hero-1.jpg',
  'https://d1sayt91mdit04.cloudfront.net/static/landing/QMjzvJk9.png',
  'https://d1sayt91mdit04.cloudfront.net/static/landing/hero-2.jpg',
  'https://d1sayt91mdit04.cloudfront.net/static/landing/vmGKCtLq.png',
];

const HERO_INPUT =
  'w-full h-[50px] rounded-xl border border-stone-300 bg-white px-3.5 text-base outline-none placeholder:text-stone-500 focus:border-gold-primary transition-colors';

export const HereIAm = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [weddingDate, setWeddingDate] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const album = useAlbumPrices()?.find((p) => p.key === 'here_i_am');
  const canSend = !sending && !!name.trim() && phone.replace(/\D/g, '').length >= 9;

  const submit = async (e: FormEvent, where: 'top' | 'bottom') => {
    e.preventDefault();
    if (sending) return;
    if (!canSend) {
      setError('בדקו שהשם ומספר הטלפון מלאים');
      return;
    }
    setError('');
    setSending(true);
    try {
      await contactApi.submit({
        name: name.trim(),
        phone: phone.trim(),
        // Distinctive subject so these are filterable in the admin inbox.
        subject: 'ליד — Here I Am',
        message: `בקשת פרטים על Here I Am\nשם: ${name.trim()}\nטלפון: ${phone.trim()}\nתאריך חתונה: ${weddingDate || 'לא צוין'}`,
      });
      trackLead(`Here I Am: ${where}`);
      setSent(true);
    } catch (err: any) {
      setError(err?.response?.data?.error || 'משהו השתבש, נסו שוב');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-charcoal" dir="rtl">
      {/* ---- Hero ---- */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#faf7f2] to-white">
        <div className="max-w-6xl mx-auto px-6 pt-7 pb-0 md:pt-24 grid md:grid-cols-2 gap-8 items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="pb-5 md:pb-28"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-primary/15 text-[13px] font-bold text-charcoal mb-5">
              <ScanFace size={14} /> החבילה החכמה של My Night
            </div>
            <h1 className="text-4xl md:text-5xl font-black leading-[1.15] mb-2.5 md:mb-5">
              כל אורח מקבל
              <br />
              <span className="text-gold-primary">רק את התמונות שלו</span>
            </h1>
            <p className="text-base md:text-lg text-gray-800/70 leading-normal md:leading-relaxed mb-3.5 md:mb-6 max-w-lg">
              זיהוי פנים סורק את כל התמונות מהחתונה — מהאורחים ומהצלם המקצועי — ושולח
              לכל אחד אלבום אישי רק עם התמונות שהוא מופיע בהן.
            </p>

            {/* Row height is reserved so the form doesn't jump when the price arrives. */}
            <div className="flex items-baseline gap-2.5 min-h-[48px] font-['Assistant']">
              {album && (
                <>
                  <span className="text-[32px] font-black text-charcoal">₪{album.price}</span>
                  {album.launchSale && !!album.compareAtPrice && (
                    <>
                      <span className="relative text-[19px] font-semibold text-[#8d857d]">
                        ₪{album.compareAtPrice}
                        <span aria-hidden="true" className="absolute -left-[3px] -right-[3px] top-[48%] h-[2px] bg-[#e0483d] -rotate-[11deg]" />
                      </span>
                      <span className="text-[13px] font-extrabold text-[#6b4e00] bg-[#FFF1BF] border border-[#F5D46B] rounded-full px-2.5 py-0.5">
                        מחיר השקה · עד {album.launchSaleEnds}
                      </span>
                    </>
                  )}
                </>
              )}
            </div>

            <div className="grid gap-2.5 mt-3 max-w-md">
              {sent ? (
                <div role="status" className="rounded-2xl bg-white border border-gray-200 p-5 text-center">
                  <p className="text-xl font-black mb-1">קיבלנו! 💛</p>
                  <p className="text-gray-800/65">נחזור אליכם בהקדם עם כל הפרטים.</p>
                </div>
              ) : (
                <form onSubmit={(e) => submit(e, 'top')} className="grid gap-2.5">
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="שמות בני הזוג"
                    aria-label="שמות בני הזוג"
                    autoComplete="name"
                    required
                    className={HERO_INPUT}
                  />
                  <input
                    type="tel"
                    dir="rtl"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="טלפון"
                    aria-label="טלפון"
                    autoComplete="tel"
                    required
                    className={HERO_INPUT}
                  />
                  {error && <p role="alert" className="text-red-600 text-sm">{error}</p>}
                  <button
                    type="submit"
                    disabled={sending}
                    className="h-[54px] rounded-[14px] bg-charcoal text-white font-black text-lg disabled:opacity-60 active:scale-[0.99] transition-transform"
                  >
                    {sending ? 'שולח…' : 'שלחו לי פרטים'}
                  </button>
                </form>
              )}
              <a
                href="https://wa.me/972507709495"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContact('whatsapp: here i am')}
                className="h-[50px] rounded-[14px] bg-green-500 active:bg-green-600 text-white font-extrabold text-[17px] flex items-center justify-center gap-2 transition-colors"
              >
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                כתבו לנו בוואטסאפ
              </a>
            </div>
          </motion.div>

          <div
            {...pictureLink('here i am hero', () => navigate(ROUTES.GALLERY_SHOWCASE))}
            className="relative flex items-end justify-center min-h-[320px] md:min-h-[460px]"
            style={PICTURE_LINK_STYLE}
          >
            {/* guest photos floating behind her — same motif as the mobile hero */}
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              {FLOATING_SHOTS.map((src, i) => (
                <motion.img
                  key={src}
                  src={src}
                  alt=""
                  loading="lazy"
                  initial={{ opacity: 0, y: 18, rotate: [-10, 8, -6, 10][i] }}
                  animate={{ opacity: 1, y: 0, rotate: [-10, 8, -6, 10][i] }}
                  transition={{ delay: 0.25 + i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute w-[92px] md:w-[122px] rounded-xl shadow-[0_18px_38px_-14px_rgba(0,0,0,0.32)] ring-1 ring-black/5"
                  style={[
                    { top: '6%', right: '4%' },
                    { top: '18%', left: '2%' },
                    { bottom: '24%', right: '0%' },
                    { bottom: '10%', left: '6%' },
                  ][i]}
                />
              ))}
            </div>
            <img
              src="/images/woman-holding-phone.webp"
              alt="אישה מחזיקה טלפון עם האלבום האישי"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="relative z-[1] object-contain max-h-[460px] w-auto drop-shadow-[0_42px_72px_rgba(0,0,0,0.14)]"
            />
          </div>
        </div>
      </section>

      {/* ---- What it does ---- */}
      <section className="max-w-5xl mx-auto px-6 py-16 md:py-20">
        <h2 className="text-2xl md:text-3xl font-black text-center mb-10">מה נכנס לזיהוי הפנים</h2>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { icon: Camera, title: 'התמונות מהאורחים', text: 'כל מה שמאות האורחים צילמו במהלך הערב — מכל הזוויות שהצלם לא היה בהן.' },
            { icon: ScanFace, title: 'התמונות מהצלם', text: 'גם הסט המקצועי נסרק, כך שכל אורח מוצא את עצמו גם בתמונות הצלם.' },
            { icon: Send, title: 'אלבום אישי לכל אחד', text: 'כל אורח מקבל לנייד אלבום שמכיל רק את התמונות שהוא מופיע בהן. בלי לחפש.' },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-gray-200 p-6">
              <Icon size={22} className="text-gold-primary mb-3" />
              <h3 className="font-bold text-lg mb-2">{title}</h3>
              <p className="text-gray-800/65 text-[15px] leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---- Included ---- */}
      <section className="bg-[#faf7f2] py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-black text-center mb-8">מה כלול</h2>
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
            {[
              'מיון אורחים ואלבום אישי בווצאפ',
              'שליחת אלבום אישי ישירות לנייד',
              'סריקת אלפי תמונות בדיוק מירבי',
              'חוסך לאורחים חיפוש בגלריות',
              'חוויה אישית לכל אורח ואורחת',
              'עובד גם על התמונות מהצלם',
            ].map((f) => (
              <li key={f} className="flex gap-3 items-start">
                <Check size={19} className="text-gold-primary shrink-0 mt-0.5" />
                <span className="text-[15px] text-gray-900">{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---- Lead form ---- */}
      <section id="lead" className="max-w-md mx-auto px-6 py-16 md:py-20">
        {sent ? (
          <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
            <div className="text-5xl mb-4">💛</div>
            <h2 className="text-2xl font-black mb-2">קיבלנו!</h2>
            <p className="text-gray-800/65">נחזור אליכם בהקדם עם כל הפרטים.</p>
          </motion.div>
        ) : (
          <>
            <h2 className="text-2xl md:text-3xl font-black text-center mb-2">רוצים לשמוע עוד?</h2>
            <p className="text-center text-gray-800/60 mb-8">השאירו פרטים ונחזור אליכם.</p>
            <form onSubmit={(e) => submit(e, 'bottom')} className="space-y-4">
              <Field label="שמות בני הזוג" value={name} onChange={setName} placeholder="דנה & יואב" required />
              <Field label="טלפון" value={phone} onChange={setPhone} type="tel" placeholder="050-0000000" required />
              <Field label="תאריך החתונה" value={weddingDate} onChange={setWeddingDate} type="date" />

              {error && <p className="text-red-600 text-sm text-center">{error}</p>}

              <button
                type="submit"
                disabled={!canSend}
                className="w-full py-4 rounded-2xl bg-charcoal text-white font-black text-lg disabled:opacity-40 active:scale-[0.99] transition-transform"
              >
                {sending ? 'שולח…' : 'שלחו לי פרטים'}
              </button>
            </form>
          </>
        )}
      </section>
    </div>
  );
};

const Field = ({
  label, value, onChange, type = 'text', placeholder, required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) => (
  <label className="block">
    <span className="block text-sm text-gray-800/70 mb-1.5">{label}</span>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      required={required}
      className="w-full px-4 py-3.5 rounded-xl bg-white border border-gray-200 outline-none focus:border-gold-primary transition-colors"
    />
  </label>
);

export default HereIAm;
