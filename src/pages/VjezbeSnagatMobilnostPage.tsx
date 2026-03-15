import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
// Lazy-load the heavy stuff
const ReviewsAndMap = lazy(() => import('../components/ReviewsAndMap'));
const GoogleReviews = lazy(() => import('../components/GoogleReviews'));

import {
  Heart,
  Award,
  Target,
  Clock as ClockIcon,
  ArrowRight
} from 'lucide-react';

function useScrollAnimation(threshold = 0.3) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold, rootMargin: '120px 0px' } // start a bit early
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}

/**
 * Renders children only once the wrapper is near/in the viewport.
 * This prevents heavy components from blocking initial render.
 */
function LazyRenderSection({
  children,
  threshold = 0.1,
  className = '',
}: {
  children: React.ReactNode;
  threshold?: number;
  className?: string;
}) {
  const { ref, isVisible } = useScrollAnimation(threshold);

  return (
    <div ref={ref} className={className}>
      {isVisible ? children : null}
    </div>
  );
}

function SectionSkeleton({ height = 420 }: { height?: number }) {
  return (
    <div
      className="w-full rounded-3xl border border-slate-200 bg-slate-100/60 animate-pulse"
      style={{ height }}
      aria-hidden="true"
    />
  );
}

export default function VjezbeSnagatMobilnostPage() {
  const [heroVisible, setHeroVisible] = useState(false);

  const introSection = useScrollAnimation(0.15);
  const whySection = useScrollAnimation(0.15);
  const expectSection = useScrollAnimation(0.15);
  const approachSection = useScrollAnimation(0.15);
  const benefitsSection = useScrollAnimation(0.15);
  const forWhomSection = useScrollAnimation(0.15);
  const startSection = useScrollAnimation(0.15);
  const expertiseSection = useScrollAnimation(0.15);
 const otherServicesSection = useScrollAnimation(0.15);
  useEffect(() => {
    setHeroVisible(true);
  }, []);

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
              backgroundImage: `url('/trening12.webp')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              
              filter: 'brightness(1.07) saturate(1.06) grayscale(60%)',
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-slate-800/45" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div
              className={`transition-all duration-1000 ${
                heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
            >
              <h1
                className={`text-5xl md:text-6xl lg:text-7xl font-black mb-8 leading-[1.05] transition-all duration-1000 ${
                  heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '300ms' }}
              >
                <span className="text-white">Vježbe za </span>
                <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  snagu i mobilnost
                </span>
              </h1>

              <p
                className={`text-xl md:text-2xl text-slate-300 leading-relaxed mb-10 max-w-2xl transition-all duration-1000 ${
                  heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '400ms' }}
              >
                Povećajte snagu, fleksibilnost i pokretljivost tijela
              </p>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none" className="w-full h-20">
              <path d="M0,100 L0,50 C480,100 960,0 1440,50 L1440,100 Z" fill="#f8fafc" />
            </svg>
          </div>
        </section>

        {/* INTRO */}
        <section
          ref={introSection.ref}
          className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50/30"
        >
          <div className="absolute inset-0 pointer-events-none">
            <div
              className={`absolute top-20 right-20 w-[600px] h-[600px] bg-gradient-to-bl from-teal-200/40 via-cyan-100/30 to-transparent rounded-full blur-3xl transition-all duration-1500 ${
                introSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
              }`}
            />
            <div
              className={`absolute -bottom-20 -left-20 w-[500px] h-[500px] bg-gradient-to-tr from-blue-200/30 via-cyan-100/20 to-transparent rounded-full blur-3xl transition-all duration-1500 delay-300 ${
                introSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
              }`}
            />
            <div
              className="absolute top-0 left-0 w-full h-full opacity-[0.03]"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)`,
                backgroundSize: '40px 40px',
              }}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className={`transition-all duration-700 ${
                introSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
            >
              <p className="text-lg text-slate-700 leading-relaxed mb-12">
                Programi vježbanja za snagu i mobilnost pomažu u izgradnji snažnog, pokretljivog tijela, smanjenju ukočenosti
                i unapređenju svakodnevne funkcionalnosti. Treninzi su osmišljeni da kombiniraju vježbe snage,
                funkcionalne pokrete i vježbe za fleksibilnost, s naglaskom na sigurnost i pravilnu tehniku.
              </p>
            </div>
          </div>
        </section>


        {/* WHY */}
        <section ref={whySection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50/30">
          <div className="absolute inset-0 pointer-events-none">
            <div
              className={`absolute top-20 left-20 w-[500px] h-[500px] bg-gradient-to-br from-teal-200/30 via-cyan-100/20 to-transparent rounded-full blur-3xl transition-all duration-1500 ${
                whySection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
              }`}
            />
            <div
              className="absolute top-0 left-0 w-full h-full opacity-[0.03]"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)`,
                backgroundSize: '40px 40px',
              }}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`text-center mb-16 transition-all duration-700 ${whySection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h2 className="text-4xl md:text-5xl font-black text-slate-800">
                Zašto su vježbe snage i mobilnosti{' '}
                <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">važne?</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {[
                { title: 'Snaga', desc: 'Povećava mišićnu masu, ubrzava metabolizam, jača posturalnu stabilnost i smanjuje rizik od ozljeda.' },
                { title: 'Mobilnost', desc: 'Poboljšava fleksibilnost, olakšava izvođenje složenih pokreta i održava zdrave zglobove.' },
                { title: 'Funkcionalnost', desc: 'Kombinacija snage i mobilnosti omogućava bolje kretanje u sportu i svakodnevnim aktivnostima.' }
              ].map((item, index) => (
                <div
                  key={index}
                  className={`bg-white rounded-2xl p-8 border border-slate-100 shadow-sm transition-all duration-500 ${
                    whySection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <h3 className="text-xl font-bold text-slate-800 mb-3">{item.title}</h3>
                  <p className="text-slate-700 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPECT */}
        <section ref={expectSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50/30">
          <div className="absolute inset-0 pointer-events-none">
            <div
              className={`absolute top-20 right-20 w-[600px] h-[600px] bg-gradient-to-bl from-teal-200/40 via-cyan-100/30 to-transparent rounded-full blur-3xl transition-all duration-1500 ${
                expectSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
              }`}
            />
            <div
              className="absolute top-0 left-0 w-full h-full opacity-[0.03]"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)`,
                backgroundSize: '40px 40px',
              }}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`text-center mb-16 transition-all duration-700 ${expectSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h2 className="text-4xl md:text-5xl font-black text-slate-800">
                Što možete očekivati od{' '}
                <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">programa?</span>
              </h2>
            </div>

            <p className={`text-lg text-slate-700 leading-relaxed mb-6 transition-all duration-700 ${expectSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              Naš program treninga za snagu i mobilnost uključuje raznovrsne metode:
            </p>

            <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl p-8 border border-teal-100 mb-12">
              <ul className="space-y-4 text-slate-700">
                {[
                  { bold: 'vježbe s bućicama i elastičnim trakama', rest: ' – za razvoj snage i stabilnosti' },
                  { bold: 'vježbe s vlastitom težinom', rest: ' – za funkcionalnu kontrolu pokreta' },
                  { bold: 'balans podloge i dinamičke vježbe', rest: ' – za bolju koordinaciju i ravnotežu' },
                  { bold: 'istezanje i mobilizacija', rest: ' – za fleksibilnost i opuštanje tijela' },
                ].map((item, index) => (
                  <li
                    key={index}
                    className={`flex gap-3 transition-all duration-500 ${
                      expectSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                    }`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <span className="text-teal-600 font-bold">•</span>
                    <span>
                      <strong>{item.bold}</strong>
                      {item.rest}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* APPROACH */}
        <section ref={approachSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950">
          <div className="absolute inset-0 pointer-events-none">
            <div
              className={`absolute top-20 right-20 w-[500px] h-[500px] bg-gradient-to-bl from-blue-500/10 via-cyan-500/5 to-transparent rounded-full blur-3xl transition-all duration-1500 ${
                approachSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
              }`}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className={`bg-white/5 backdrop-blur-sm rounded-2xl p-10 border border-white/10 text-white transition-all duration-700 ${
                approachSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
            >
              <h3 className="text-2xl font-bold mb-4">Individualno prilagođen pristup</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                <strong>Sve vježbe su individualno prilagođene</strong> – svaki klijent ima vlastiti program izrađen prema osobnim ciljevima,
                mogućnostima i razini kondicije. U jednom terminu može sudjelovati od 1 do 3 osobe, no svaka osoba radi po svom planu.
              </p>
              <p className="text-slate-300 leading-relaxed">
                Treninzi se odvijaju pod stručnim nadzorom, uz stalnu kontrolu izvođenja i prilagodbu vježbi ovisno o napretku.
                Na taj način svaki trening postaje maksimalno učinkovit, siguran i usmjeren upravo na rezultate pojedinca.
              </p>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none" className="w-full h-20">
              <path d="M0,100 L0,0 C360,80 1080,80 1440,0 L1440,100 Z" fill="#f8fafc" />
            </svg>
          </div>
        </section>

        {/* BENEFITS */}
        <section ref={benefitsSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50/30">
          <div className="absolute inset-0 pointer-events-none">
            <div
              className={`absolute top-20 left-20 w-[500px] h-[500px] bg-gradient-to-br from-teal-200/30 via-cyan-100/20 to-transparent rounded-full blur-3xl transition-all duration-1500 ${
                benefitsSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
              }`}
            />
            <div
              className="absolute top-0 left-0 w-full h-full opacity-[0.03]"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)`,
                backgroundSize: '40px 40px',
              }}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`text-center mb-16 transition-all duration-700 ${benefitsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h2 className="text-4xl md:text-5xl font-black text-slate-800">
                Prednosti redovitog{' '}
                <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">treninga</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-12">
              {[
                'jačanje cijelog tijela',
                'bolja fleksibilnost i pokretljivost',
                'smanjen rizik od bolova i ozljeda',
                'više energije i bolja izdržljivost',
                'pravilna postura i zdravi zglobovi',
              ].map((item, index) => (
                <div
                  key={index}
                  className={`flex gap-3 items-start bg-white rounded-2xl p-6 border border-slate-100 shadow-sm transition-all duration-500 ${
                    benefitsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <span className="text-teal-600 font-bold text-xl">✔️</span>
                  <span className="text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FOR WHOM */}
        <section ref={forWhomSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50/30">
          <div className="absolute inset-0 pointer-events-none">
            <div
              className={`absolute top-20 right-20 w-[600px] h-[600px] bg-gradient-to-bl from-teal-200/40 via-cyan-100/30 to-transparent rounded-full blur-3xl transition-all duration-1500 ${
                forWhomSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
              }`}
            />
            <div
              className="absolute top-0 left-0 w-full h-full opacity-[0.03]"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)`,
                backgroundSize: '40px 40px',
              }}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`text-center mb-16 transition-all duration-700 ${forWhomSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h2 className="text-4xl md:text-5xl font-black text-slate-800">
                Za koga je program{' '}
                <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">idealan?</span>
              </h2>
            </div>

            <p className={`text-lg text-slate-700 leading-relaxed mb-6 transition-all duration-700 ${forWhomSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              Ovaj program za snagu i mobilnost namijenjen je svima koji žele:
            </p>

            <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl p-8 border border-teal-100 mb-12">
              <ul className="space-y-3 text-slate-700">
                {[
                  'povećati snagu i izdržljivost',
                  'poboljšati fleksibilnost i mobilnost',
                  'unaprijediti koordinaciju i ravnotežu',
                  'smanjiti ukočenost i osjećati se bolje u svakodnevnom životu',
                ].map((item, index) => (
                  <li
                    key={index}
                    className={`flex gap-3 transition-all duration-500 ${
                      forWhomSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                    }`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <span className="text-teal-600 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* START */}
        <section ref={startSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50/30">
          <div className="absolute inset-0 pointer-events-none">
            <div
              className={`absolute top-20 left-20 w-[500px] h-[500px] bg-gradient-to-br from-teal-200/30 via-cyan-100/20 to-transparent rounded-full blur-3xl transition-all duration-1500 ${
                startSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
              }`}
            />
            <div
              className="absolute top-0 left-0 w-full h-full opacity-[0.03]"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)`,
                backgroundSize: '40px 40px',
              }}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`text-center mb-16 transition-all duration-700 ${startSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h2 className="text-4xl md:text-5xl font-black text-slate-800">
                Kako{' '}
                <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">započeti?</span>
              </h2>
            </div>

            <div
              className={`bg-gradient-to-br from-slate-800 via-blue-900 to-cyan-900 rounded-2xl p-8 text-white mb-12 transition-all duration-700 ${
                startSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
            >
              <p className="text-slate-200 text-lg leading-relaxed mb-4">
                Pridružite se programu i otkrijte kako pravilno kombinirane vježbe snage i mobilnosti mogu transformirati
                vaše tijelo i poboljšati kvalitetu života. Treninzi su jednostavni za praćenje, sigurni i učinkoviti.
              </p>
            </div>

            <div
              className={`bg-gradient-to-br from-slate-800 via-blue-900 to-cyan-900 rounded-2xl p-10 text-white text-center transition-all duration-700 ${
                startSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              <p className="text-white font-bold text-xl mb-6">Kontaktirajte nas!</p>
              <p className="text-2xl font-bold mb-4">Započnite svoj put prema snažnijem i fleksibilnijem tijelu već danas!</p>
              <p className="text-slate-300 text-lg">
                Programi vježbanja za snagu i mobilnost prilagođeni su vašem tijelu, tempu i životnom stilu.
              </p>
            </div>
          </div>
        </section>

        {/* EXPERTISE / STATS */}
        <section ref={expertiseSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950">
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
                { icon: Heart, title: 'Stručnjaci za njegu tijela i aktivan stil života', desc: 'Profesionalan pristup usmjeren na estetske ciljeve i dugoročni napredak', num: '6000+ klijenata' },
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
                  <div
                    key={i}
                    className={`text-center px-8 py-10 md:py-12 transition-all duration-700 ${
                      expertiseSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                    }`}
                    style={{ transitionDelay: `${i * 150}ms` }}
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 mb-6 transition-all duration-500">
                      <Icon size={28} className="text-blue-400" />
                    </div>
                    <div
                      className={`text-4xl font-black bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent mb-4 transition-all duration-700 ${
                        expertiseSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
                      }`}
                      style={{ transitionDelay: `${i * 150 + 200}ms` }}
                    >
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

        {/* Reviews (lazy mount) */}
        <section className="py-20 bg-slate-50">
          <div className="px-4 sm:px-6 lg:px-8">
            <LazyRenderSection threshold={0.1}>
              <Suspense fallback={<SectionSkeleton height={360} />}>
                <GoogleReviews />
              </Suspense>
            </LazyRenderSection>
          </div>
        </section>

        <LazyRenderSection threshold={0.1}>
          <Suspense fallback={<SectionSkeleton height={520} />}>
            <ReviewsAndMap />
          </Suspense>
        </LazyRenderSection>
         <section ref={otherServicesSection.ref} className="relative pt-32 pb-24 overflow-hidden bg-white">
          <div className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-teal-100/50 to-transparent rounded-full blur-3xl transition-all duration-1000 ${otherServicesSection.isVisible ? 'opacity-100' : 'opacity-0'}`} />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`text-center mb-12 transition-all duration-700 ${otherServicesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-12'}`}>
              <h2 className={`text-3xl md:text-4xl font-black text-slate-800 mb-4 transition-all duration-700 ${otherServicesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                Ne tražite vježbe za snagu i mobilnost?
              </h2>
              <p className={`mx-auto max-w-2xl text-base md:text-lg text-slate-600 leading-relaxed transition-all duration-700 ${otherServicesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}style={{ transitionDelay: '100ms' }}>
                Pogledajte naše druge opcije
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
  {[
    {
      title: 'Korektivne vježbe',
      description: 'Program za držanje, stabilnost i smanjenje bolova',
      link: '/korektivne-vjezbe',
      image: '/trening.webp'
    },
    {
      title: 'Vježbe za oblikovanje tijela',
      description: 'Ciljane vježbe za oblikovanje, tonus i kondiciju.',
      link: '/vjezbe-oblikovanje-tijela',
      image: '/trening3.webp'
    },
  ].map((service, index) => (
    <Link
      key={index}
      to={service.link}
      className={`group relative transition-all duration-700 ${otherServicesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}
      style={{ transitionDelay: `${200 + index * 100}ms` }}
    >
      <div className="relative bg-white rounded-2xl overflow-hidden border border-slate-200 h-full transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:border-slate-300">
        <div className="relative h-48 overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-teal-600 transition-colors">{service.title}</h3>
          <p className="text-slate-600 leading-relaxed">{service.description}</p>
          <div className="mt-4 flex items-center gap-2 text-teal-600 font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span>Saznaj više</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </Link>
  ))}
</div>

              <div className={`mt-12 text-center transition-all duration-700 
              ${
                otherServicesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}style={{ transitionDelay: '600ms' }}>
                <Link to="/limfna-drenaza" className="group inline-flex items-center gap-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-bold text-lg py-4 px-8 rounded-xl transition-all duration-500 shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 hover:scale-105">
                  <span>Saznajte više o ostalim tretmanima</span>
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
             </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
