import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
// Lazy-load heavy components
const ReviewsAndMap = lazy(() => import('../components/ReviewsAndMap'));
const GoogleReviews = lazy(() => import('../components/GoogleReviews'));

// Only import icons you actually use in THIS file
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
      { threshold, rootMargin: '120px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}

/**
 * Mount children only once the wrapper is near/in the viewport.
 * Prevents heavy components from blocking initial render.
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

export default function VjezbeOblikovanjeIijelaPage() {
  const [heroVisible, setHeroVisible] = useState(false);

  const introSection = useScrollAnimation(0.15);
  const whySection = useScrollAnimation(0.15);
  const resultsSection = useScrollAnimation(0.15);
  const packageSection = useScrollAnimation(0.15);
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
              backgroundImage: `url('/trening.webp')`,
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
                <span className="text-white">Vježbe za oblikovanje tijela – </span>
                <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  izgradi čvrsto i oblikovano tijelo
                </span>
              </h1>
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
              <p className="text-lg text-slate-700 leading-relaxed mb-8">
                Želite čvrsto, zategnuto tijelo, više energije i vitkiju liniju? Naš program vježbanja za oblikovanje tijela
                kreiran je upravo za vas! Ova kombinacija treninga i dodatnih tretmana usmjerena je na mršavljenje,
                sagorijevanje masti i jačanje mišića, s ciljem postizanja vidljivih rezultata u kraćem vremenu.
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
                Zašto odabrati vježbe za{' '}
                <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
                  oblikovanje tijela?
                </span>
              </h2>
            </div>

            <p className={`text-lg text-slate-700 leading-relaxed mb-6 transition-all duration-700 ${whySection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              Program je osmišljen za sve koji žele:
            </p>

            <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl p-8 border border-teal-100 mb-12">
              <ul className="space-y-3 text-slate-700">
                {[
                  'smanjiti masno tkivo i izgubiti kilograme,',
                  'oblikovati gluteuse, trbuh, ruke i noge,',
                  'ojačati mišiće i povećati tonus,',
                  'poboljšati kondiciju i vitalnost,',
                  'postići zategnut i skladan izgled tijela.',
                ].map((item, index) => (
                  <li
                    key={index}
                    className={`flex gap-3 transition-all duration-500 ${
                      whySection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                    }`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <span className="text-teal-600 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={`bg-gradient-to-br from-slate-800 via-blue-900 to-cyan-900 rounded-2xl p-8 text-white transition-all duration-700 ${
                whySection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: '500ms' }}
            >
              <p className="text-slate-200 text-lg leading-relaxed">
                Kombinacijom treninga snage i ciljane aktivacije mišića, ubrzava se metabolizam, tijelo sagorijeva više
                kalorija, a mišići postaju čvršći i definiraniji.
              </p>
            </div>
          </div>
        </section>

        {/* RESULTS */}
        <section ref={resultsSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50/30">
          <div className="absolute inset-0 pointer-events-none">
            <div
              className={`absolute top-20 right-20 w-[600px] h-[600px] bg-gradient-to-bl from-teal-200/40 via-cyan-100/30 to-transparent rounded-full blur-3xl transition-all duration-1500 ${
                resultsSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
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
            <div className={`text-center mb-16 transition-all duration-700 ${resultsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h2 className="text-4xl md:text-5xl font-black text-slate-800">
                Rezultati koje možete{' '}
                <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
                  očekivati
                </span>
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
              {[
                { title: 'Mršavljenje i sagorijevanje masnog tkiva', desc: 'Učinkovito trošenje kalorija.' },
                { title: 'Oblikovanje tijela', desc: 'Naglasak na gluteusima, trbuhu i rukama te mišićima nogu.' },
                { title: 'Jačanje mišića i bolja postura', desc: 'Čvrsto i snažno tijelo.' },
                { title: 'Više energije i vitalnosti', desc: 'Bolji osjećaj iz dana u dan.' },
                { title: 'Unaprijeđena fizička kondicija', desc: 'Kontinuiranim dolascima tijelo postaje čvršće i snažnije.' },
              ].map((item, index) => (
                <div
                  key={index}
                  className={`bg-white rounded-2xl p-8 border border-slate-100 shadow-sm transition-all duration-500 ${
                    resultsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <h3 className="text-lg font-bold text-slate-800 mb-2">{item.title}</h3>
                  <p className="text-slate-700 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PACKAGE */}
        <section ref={packageSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950">
          <div className="absolute inset-0 pointer-events-none">
            <div
              className={`absolute top-20 right-20 w-[500px] h-[500px] bg-gradient-to-bl from-blue-500/10 via-cyan-500/5 to-transparent rounded-full blur-3xl transition-all duration-1500 ${
                packageSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
              }`}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className={`bg-white/5 backdrop-blur-sm rounded-2xl p-10 border border-white/10 text-white transition-all duration-700 ${
                packageSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
            >
              <h2 className="text-3xl font-bold mb-6">Estetski paket – za brže oblikovanje tijela</h2>

              <p className="text-lg text-slate-300 mb-6 leading-relaxed">Za još brže i bolje rezultate nudimo poseban paket koji uključuje:</p>

              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 mb-6">
                <ul className="space-y-3 text-slate-300">
                  <li className="flex gap-3">
                    <span className="text-teal-400 font-bold">✓</span>
                    <span>ciljane vježbe za oblikovanje tijela,</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-teal-400 font-bold">✓</span>
                    <span>anticelulitne masaže,</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-teal-400 font-bold">✓</span>
                    <span>presoterapiju (aparaturna limfna drenaža).</span>
                  </li>
                </ul>
              </div>

              <p className="text-slate-300 mb-6 leading-relaxed">
                Program je prilagođen svakom pojedinačno i provodi se pod stručnim nadzorom. U terminu mogu biti do 3 osobe,
                ali pristup je individualiziran kako biste postigli maksimalne rezultate.
              </p>

              <div className="bg-white text-slate-800 rounded-xl p-6">
                <p className="font-bold text-lg mb-2">
                  Ovaj paket osmišljen je da ubrza proces oblikovanja tijela, zategne kožu i podigne vaše samopouzdanje!
                </p>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none" className="w-full h-20">
              <path d="M0,100 L0,0 C360,80 1080,80 1440,0 L1440,100 Z" fill="#f8fafc" />
            </svg>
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
            <div
              className={`bg-gradient-to-br from-slate-800 via-blue-900 to-cyan-900 rounded-2xl p-12 text-white text-center transition-all duration-700 ${
                startSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
            >
              <h2 className="text-3xl font-bold mb-4">Počnite danas!</h2>
              <p className="text-xl text-slate-300 leading-relaxed">
                Ne čekajte da „sutra" postane „nikad". Rezervirajte svoj termin i krenite prema svom najboljem izdanju već sada!
              </p>
            </div>
          </div>
        </section>

        {/* EXPERTISE */}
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
                { icon: Award, title: 'godina iskustva', desc: 'Iz područja masaža, sporta i estetike s dokazanim rezultatima', num: '25+' },
                { icon: Target, title: 'Individualan pristup', desc: 'Za svakog klijenta prema željama i potrebama, s motivacijom i podrškom za ostvarenje postavljenih ciljeva', num: '100%' },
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

        {/* REVIEWS (lazy mount) */}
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
                Ne tražite vježbe za oblikovanje tijela?
              </h2>
              <p className={`mx-auto max-w-2xl text-base md:text-lg text-slate-600 leading-relaxed transition-all duration-700 ${otherServicesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}style={{ transitionDelay: '100ms' }}>
                Pogledajte naše druge opcije
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
  {[
    {
      title: 'Korektivne vježbe',
      description: 'Program usmjeren na pravilno držanje i stabilnost tijela',
      link: '/korektivne-vjezbe',
      image: '/trening.webp'
    },
    {
      title: 'Vježbe za snagu i mobilnost',
      description: 'Snaga + pokretljivost za bolje performanse i lakše kretanje',
      link: '/vjezbe-snaga-mobilnost',
      image: '/trening1.webp'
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
