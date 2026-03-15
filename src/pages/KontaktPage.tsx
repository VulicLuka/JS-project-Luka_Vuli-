import { useState, useEffect } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import {
  Phone,
  Mail,
  MapPin,
  Globe,
  Star,
  Navigation as NavIcon,
  Heart,
  Award,
  Target,
} from 'lucide-react';

export default function KontaktPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === 'sending') return;

    setStatus('sending');

    try {
      const res = await fetch('/.netlify/functions/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imePrezime: formData.name,
          email: formData.email,
          telefon: formData.phone || '',
          poruka: formData.message,
          sourcePage: '/kontakt',
        }),
      });

      if (!res.ok) {
        throw new Error('Submit failed');
      }

      setStatus('sent');
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      console.error('Kontakt submit error:', err);
      setStatus('error');
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 overflow-hidden">
      <Navigation />
      <main className="pt-20">
        {/* HERO */}
        <section className="relative min-h-[70vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-500 via-blue-800 to-slate-700" />

          <div
            className="absolute inset-0 opacity-35"
            style={{
              backgroundImage: `url('https://images.pexels.com/photos/1809340/pexels-photo-1809340.jpeg?auto=compress&cs=tinysrgb&w=1920')`,
              backgroundSize: 'cover',
              backgroundPosition: 'bottom',
              filter: 'brightness(1.07) saturate(1.06) grayscale(60%)',
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-slate-800/45" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className={`${isVisible ? 'opacity-100' : 'opacity-0'}`}>
              <h1
                className={`text-5xl md:text-6xl lg:text-7xl font-black mb-8 leading-[1.05] ${
                  isVisible ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <span className="text-white">Kontakt</span>
              </h1>

              <p
                className={`text-xl md:text-2xl text-slate-300 leading-relaxed mb-4 max-w-2xl ${
                  isVisible ? 'opacity-100' : 'opacity-0'
                }`}
              >
                Kontaktirajte nas za sve informacije o našim uslugama ili rezervacijama termina
              </p>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none" className="w-full h-20">
              <path d="M0,100 L0,50 C480,100 960,0 1440,50 L1440,100 Z" fill="#f8fafc" />
            </svg>
          </div>
        </section>

        {/* CONTACT FORM */}
        <section className="relative py-28 bg-gradient-to-br from-slate-50 via-white to-teal-50/30 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-20 right-20 w-[600px] h-[600px] bg-gradient-to-bl from-teal-200/40 via-cyan-100/30 to-transparent rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-[500px] h-[500px] bg-gradient-to-tr from-blue-200/30 via-cyan-100/20 to-transparent rounded-full blur-3xl" />
            <div
              className="absolute top-0 left-0 w-full h-full opacity-[0.03]"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)`,
                backgroundSize: '40px 40px',
              }}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-lg">
              <h2 className="text-3xl md:text-4xl font-black text-slate-800 mb-8">
                Pošaljite{' '}
                <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
                  upit
                </span>
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Ime i prezime</label>
                  <input
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                  <input
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Telefon</label>
                  <input
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Poruka</label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:scale-105 hover:shadow-teal-500/40 transition-all disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  {status === 'sending' ? 'Šaljem…' : 'Pošalji poruku'}
                </button>

                {status === 'sent' && (
                  <div className="text-sm text-teal-700 bg-teal-50 border border-teal-100 rounded-lg p-3">
                    Hvala! Zaprimili smo poruku i javimo se uskoro.
                  </div>
                )}

                {status === 'error' && (
                  <div className="text-sm text-red-700 bg-red-50 border border-red-100 rounded-lg p-3">
                    Nešto je pošlo po krivu. Pokušajte ponovno ili nazovite 092 3817 208.
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>

        {/* MAP + INFO */}
        <section className="relative py-28 bg-gradient-to-br from-slate-50 via-white to-teal-50/30 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute top-0 left-0 w-full h-full opacity-[0.03]"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)`,
                backgroundSize: '40px 40px',
              }}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8 mb-16">
              <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-100">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2781.3597167339985!2d15.99396637673312!3d45.80405381069829!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4765d7fbf2468d97%3A0xaf2a6b0e99b90e8a!2sEsteFit%20Zagreb!5e0!3m2!1sen!2shr!4v1765652948384!5m2!1sen!2shr"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100">
                <h2 className="text-2xl font-black text-slate-800 mb-1">
                  <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
                    Este
                  </span>
                  <span className="italic">Fit</span> centar
                </h2>
                <p className="text-slate-500 mb-6">Centar za zdraviji i aktivniji stil života - Zagreb</p>

                <div className="space-y-4 mb-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                    <p className="text-slate-700">
                      <span className="font-semibold">Radnička cesta 20A</span>, 6. kat, Zagreb
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-teal-500 flex-shrink-0" />
                    <a href="tel:+385923817208" className="text-teal-600 hover:text-teal-700 transition-colors">
                      +385 92 3817 208
                    </a>
                  </div>

                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-teal-500 flex-shrink-0" />
                    <a href="mailto:info@estefit.eu" className="text-teal-600 hover:text-teal-700 transition-colors">
                      info@estefit.eu
                    </a>
                  </div>

                  <div className="flex items-center gap-3">
                    <Globe className="w-5 h-5 text-teal-500 flex-shrink-0" />
                    <a
                      href="https://estefit.eu"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal-600 hover:text-teal-700 transition-colors"
                    >
                      estefit.eu
                    </a>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 mb-6">
                  <a
                    href="https://www.google.com/maps/dir//EsteFit+Zagreb"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl hover:scale-105 hover:shadow-teal-500/40 transition-all font-medium text-sm shadow-lg"
                  >
                    <NavIcon className="w-4 h-4" />
                    Upute do nas
                  </a>

                  <a
                    href="tel:+385923817208"
                    className="inline-flex items-center gap-2 px-4 py-2.5 border-2 border-teal-500 text-teal-600 rounded-xl hover:bg-teal-50 transition-colors font-medium text-sm"
                  >
                    Nazovi odmah
                  </a>

                  <a
                    href="mailto:info@estefit.eu"
                    className="inline-flex items-center gap-2 px-4 py-2.5 border-2 border-teal-500 text-teal-600 rounded-xl hover:bg-teal-50 transition-colors font-medium text-sm"
                  >
                    Pošalji e-mail
                  </a>
                </div>

                <div className="flex items-start gap-2 text-sm text-slate-600 bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-100 rounded-lg p-3">
                  <Star className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0 fill-yellow-500" />
                  <p>
                    Podijelite svoje iskustvo —{' '}
                    <a
                      href="https://g.page/r/CYoOuZkOq6ovEBM/review"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal-600 hover:text-teal-700 underline"
                    >
                      ostavite recenziju na Googleu
                    </a>
                    . Puno nam znači!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERTISE */}
        <section className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950">
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-slate-900/60" />
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
              backgroundSize: '32px 32px',
            }}
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-0 md:divide-x md:divide-blue-700/50">
              {[
                {
                  icon: Heart,
                  title: 'Stručnjaci smo za unapređenje zdravlja i njegu tijela',
                  desc: 'Pružamo profesionalan pristup zdravlju i dobrobiti s fokusom na trajne rezultate',
                  num: '6000+ klijenata',
                },
                {
                  icon: Award,
                  title: 'godina iskustva',
                  desc: 'Iz područja masaža, sporta i estetike s dokazanim rezultatima',
                  num: '25+',
                },
                {
                  icon: Target,
                  title: 'Individualan pristup',
                  desc: 'Za svakog klijenta prema željama i potrebama, s motivacijom i podrškom za ostvarenje postavljenih ciljeva',
                  num: '100%',
                },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="text-center px-8 py-10 md:py-12">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 mb-6">
                      <Icon size={28} className="text-blue-400" />
                    </div>
                    <div className="text-4xl font-black bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent mb-4">
                      {item.num}
                    </div>
                    <h3 className="text-lg font-bold text-white mb-3">{item.title}</h3>
                    <p className="text-slate-400 leading-relaxed text-sm">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none" className="w-full h-20">
              <path d="M0,100 L0,0 C360,80 1080,80 1440,0 L1440,100 Z" fill="rgb(249 250 251)" />
            </svg>
          </div>
        </section>

        {/* INFO */}
        <section className="relative py-28 bg-gradient-to-br from-slate-50 via-white to-teal-50/30 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute top-0 left-0 w-full h-full opacity-[0.03]"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)`,
                backgroundSize: '40px 40px',
              }}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-1 gap-12">
              <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm">
                <h2 className="text-4xl font-black text-slate-800 mb-6">Radno vrijeme</h2>
                <div className="space-y-3 text-slate-700 text-xl">
                  <p>
                    <span className="font-semibold">Ponedjeljak, srijeda i petak:</span> 13:00-20:00 h
                  </p>
                  <p>
                    <span className="font-semibold">Utorak i četvrtak:</span> 07:00-14:00 h
                  </p>
                  <p>
                    <span className="font-semibold">Subota:</span> 07:00-13:00 h
                  </p>
                  <p className="pt-2 text-teal-600 font-semibold">Radimo i po dogovoru!</p>
                </div>
              </div>

              
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}