import { useState, type FormEvent } from 'react';
import { CheckCircle2, ChevronDown, Mail } from 'lucide-react';
import { FAQ_ITEMS } from '../data/campaignData';
import { validateEmail } from '../utils/energyCalculator';
import { EcoVoltLogoMark } from './Illustrations';

const FOOTER_LINKS = [
  { href: '#beranda', label: 'Beranda' },
  { href: '#tips', label: 'Tips Hemat Listrik' },
  { href: '#kalkulator', label: 'Kalkulator Karbon' },
  { href: '#energi-hijau', label: 'Energi Terbarukan' },
  { href: '#produk', label: 'Produk Green Tech' },
  { href: '#faq', label: 'Pertanyaan Umum' },
];

export function FaqFooterSection() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState<string | null>(null);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const handleNewsletterSubmit = (event: FormEvent) => {
    event.preventDefault();
    const check = validateEmail(newsletterEmail);
    if (!check.valid) {
      setNewsletterError(check.error ?? 'Alamat email tidak valid.');
      return;
    }
    setNewsletterError(null);
    setSubscribedEmail(newsletterEmail.trim());
    setNewsletterEmail('');
  };

  return (
    <>
      {/* FAQ Accordion Section */}
      <section id="faq" className="scroll-mt-20 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-left sm:text-center">
            <p className="text-sm font-semibold text-[#047857]">Pertanyaan Umum</p>
            <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Hal yang Sering Ditanyakan Seputar Energi Hijau
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
              Jawaban ringkas mengenai biaya panel surya rumah tangga, keawetan lampu LED, hingga
              keamanan perangkat pintar.
            </p>
          </div>

          <div className="mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200/80 bg-white">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="px-5 sm:px-6">
                  <h3>
                    <button
                      type="button"
                      onClick={() => toggleFaq(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 py-4 text-left text-sm font-bold text-slate-900 transition-colors hover:text-[#065F46] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46] sm:text-base"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#065F46]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={`faq-panel-${item.id}`}
                      className="pb-5 pr-8 text-sm leading-relaxed text-slate-600"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Campaign Footer with Newsletter */}
      <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Brand & Campaign Mission */}
            <div className="lg:col-span-4">
              <a
                href="#beranda"
                className="inline-flex items-center gap-2.5 text-base font-extrabold tracking-tight text-white sm:text-lg"
              >
                <EcoVoltLogoMark className="h-8 w-8 shrink-0" />
                <span>Hemat Energy dan Green Tech Alil</span>
              </a>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
                Inisiatif edukasi publik dan akselerasi teknologi efisiensi listrik untuk membantu
                keluarga Indonesia menurunkan tagihan energi sekaligus menekan jejak karbon menuju
                Net Zero Emission.
              </p>
              <p className="mt-4 text-xs text-slate-500">
                Jakarta · Bandung · Surabaya · Denpasar
              </p>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-3">
              <h3 className="text-sm font-bold text-white">Navigasi Cepat</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-slate-400 transition-colors hover:text-[#BEF264]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter Subscription Form */}
            <div className="lg:col-span-5">
              <h3 className="text-sm font-bold text-white">Tips Hemat Energi Mingguan</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Dapatkan panduan praktis penghematan tagihan listrik, pembaruan insentif PLTS Atap,
                dan ulasan teknologi hijau langsung di kotak masuk Anda setiap pekan.
              </p>

              {subscribedEmail ? (
                <div
                  role="status"
                  data-testid="newsletter-success"
                  className="mt-4 flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-950/60 p-4 text-sm text-emerald-100"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#84CC16]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">Berhasil Berlangganan</p>
                    <p className="mt-0.5 text-xs text-emerald-200/90">
                      Tips Hemat Energi Mingguan akan dikirimkan ke{' '}
                      <span className="font-mono">{subscribedEmail}</span>.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} noValidate className="mt-4">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Alamat email untuk Tips Hemat Energi Mingguan
                  </label>
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <div className="relative flex-1">
                      <Mail
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                        aria-hidden="true"
                      />
                      <input
                        id="newsletter-email"
                        type="email"
                        value={newsletterEmail}
                        onChange={(e) => {
                          setNewsletterEmail(e.target.value);
                          if (newsletterError) setNewsletterError(null);
                        }}
                        placeholder="nama@email.com"
                        className="min-h-[46px] w-full rounded-lg border border-slate-700 bg-slate-800 pl-10 pr-4 text-sm text-white placeholder:text-slate-400 focus:border-[#84CC16] focus:outline-none focus:ring-2 focus:ring-[#84CC16]/30"
                      />
                    </div>
                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-[#84CC16] px-5 py-2.5 text-sm font-bold text-[#052E16] transition-colors hover:bg-[#A3E635] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      Berlangganan
                    </button>
                  </div>
                  {newsletterError && (
                    <p
                      role="alert"
                      data-testid="newsletter-error"
                      className="mt-2 text-xs font-medium text-amber-300"
                    >
                      {newsletterError}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
            <p>
              © 2026 Hemat Energy dan Green Tech Alil. Kampanye Transisi Energi Bersih &amp;
              Efisiensi Rumah Tangga.
            </p>
            <p>Hemat Energi · Nol Emisi · Masa Depan Hijau</p>
          </div>
        </div>
      </footer>
    </>
  );
}
