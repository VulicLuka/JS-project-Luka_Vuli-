import { useState, useEffect, useRef } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import ReviewsAndMap from '../components/ReviewsAndMap';
import GoogleReviews from '../components/GoogleReviews';
import { CheckCircle, Award, Target, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';


function useScrollAnimation(threshold = 0.3) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true);
    }, { threshold });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}

export default function ProgramiVjezbanjaPage() {
  const [isVisible, setIsVisible] = useState(false);
  const contentSection = useScrollAnimation(0.15);
  const benefitsSection = useScrollAnimation(0.15);
  const infoSection = useScrollAnimation(0.15);
  const programsSection = useScrollAnimation(0.15);
  const expertiseSection = useScrollAnimation(0.15);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const benefits = [
    'brži i sigurniji rezultati',
    'kombinacija različitih programa za maksimalan učinak',
    'plan prilagođen prema vašoj dobi, kondiciji i osobnim ciljevima',
    'personalizirani treninzi za zdravije i snažnije tijelo',
    'motivacija, podrška i stručno vođenje',
    'fleksibilnost i kombinacija različitih pristupa',
    'individualno kreirani programi online vježbanja',
  ];

  const goals = [
    'ispraviti držanje i ojačati tijelo kroz korektivne programe',
    'podići svoju snagu i performanse uz vježbe za snagu i mobilnost',
    'oblikovati svoje tijelo uz ciljane vježbe za oblikovanje tijela',
  ];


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
            <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
              <h1
                className={`text-5xl md:text-6xl lg:text-7xl font-black mb-8 leading-[1.05] transition-all duration-1000 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '300ms' }}
              >
                <span className="text-white">Programi vježbanja </span>
                <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  u EsteFit centru
                </span>
              </h1>

              <p
                className={`text-xl md:text-2xl text-slate-300 leading-relaxed mb-10 max-w-2xl transition-all duration-1000 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '400ms' }}
              >
                Mjesto gdje vaša snaga, zdravlje i samopouzdanje dolaze na prvo mjesto!
              </p>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none" className="w-full h-20">
              <path d="M0,100 L0,50 C480,100 960,0 1440,50 L1440,100 Z" fill="#f8fafc" />
            </svg>
          </div>
        </section>
<section
  ref={programsSection.ref}
  className="relative py-32 bg-gradient-to-br from-slate-50 via-white to-blue-50/20 overflow-hidden"
>
  {/* soft blobs + subtle dots (optional, ali lijepo) */}
  <div className="absolute inset-0 pointer-events-none">
    <div
      className={`absolute top-20 left-20 w-[520px] h-[520px] bg-gradient-to-br from-blue-200/30 via-cyan-100/20 to-transparent rounded-full blur-3xl transition-all duration-[1500ms] ${
        programsSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
      }`}
    />
    <div
      className="absolute inset-0 opacity-[0.03]"
      style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, rgb(59 130 246) 1px, transparent 0)`,
        backgroundSize: '40px 40px',
      }}
    />
  </div>

  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    {/* heading */}
    <div
      className={`text-center mb-16 transition-all duration-700 ${
        programsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <h2 className="text-4xl md:text-5xl font-black text-slate-800 mb-4">
        Programi{' '}
        <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
          vježbanja
        </span>
      </h2>
      <p className="text-slate-500 text-lg max-w-2xl mx-auto">
        Odaberite program prema svojim ciljevima i krenite pametno, sigurno i postupno.
      </p>
    </div>

    {/* grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[
        {
          title: 'Korektivne vježbe',
          description: 'Program usmjeren na pravilno držanje i stabilnost tijela',
          image: '/trening.webp',
          link: '/korektivne-vjezbe',
          gradient: 'from-teal-400 to-cyan-500',
        },
        {
          title: 'Vježbe za snagu i mobilnost',
          description: 'Snaga + pokretljivost za bolje performanse i lakše kretanje',
          image: '/trening1.webp',
          link: '/vjezbe-snaga-mobilnost',
          gradient: 'from-blue-400 to-cyan-500',
        },
        {
          title: 'Vježbe za oblikovanje tijela',
          description: 'Ciljane vježbe za oblikovanje, tonus i kondiciju',
          image: '/trening3.webp',
          link: '/vjezbe-oblikovanje-tijela',
          gradient: 'from-cyan-400 to-teal-500',
        },
      ].map((program, index) => (
        <Link
          key={index}
          to={program.link}
          className={`group block ${
            programsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
          }`}
          style={{
            transitionDelay: `${index * 80 + 150}ms`,
            transition: 'all 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <div className="relative bg-gradient-to-br from-white/85 to-blue-50/85 backdrop-blur-sm rounded-3xl overflow-hidden border border-blue-200/50 h-full transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-300/30 hover:border-cyan-300/60 hover:bg-gradient-to-br hover:from-white/95 hover:to-blue-50/95">
            {/* image */}
            <div className="relative h-52 overflow-hidden">
              <img
                src={program.image}
                alt={program.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/35 via-blue-900/15 to-transparent" />
            </div>

            {/* content */}
            <div className="p-6">
              <h3 className="text-xl font-bold text-blue-900 mb-2 group-hover:text-cyan-600 transition-colors">
                {program.title}
              </h3>
              <p className="text-blue-700 leading-relaxed mb-4">{program.description}</p>

              {/* CTA text only - no arrows, no underline */}
              <div className="text-cyan-700 font-semibold text-sm">Saznaj više</div>
            </div>

            {/* top highlight bar */}
            <div
              className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${program.gradient} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}
            />
          </div>
        </Link>
      ))}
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
      {
        icon: Heart,
        title: 'Stručnjaci smo za unapređenje zdravlja i njegu tijela',
        desc: 'Pružamo profesionalan pristup zdravlju i dobrobiti s fokusom na trajne rezultate',
        num: '6000+ klijenata',
      },
      {
        icon: Award,
        title: 'Godina iskustva',
        desc: 'Iz područja masaža, sporta i estetike s dokazanim rezultatima',
        num: '25+',
      },
      {
        icon: Target,
        title: 'Individualan pristup',
        desc: 'Za svakog klijenta prema željama i potrebama, s motivacijom i podrškom za ostvarenje postavljenih ciljeva',
        sub: 'Mogućnost ONLINE treninzi uz individualni pristup – u udobnosti vlastitog prostora.',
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

          {/* Main description */}
          <p className="text-slate-400 leading-relaxed text-sm">{item.desc}</p>

          {/* Sub line (bigger) */}
          {'sub' in item && item.sub ? (
            <p className="mt-3 text-slate-200 leading-snug text-base">
              <span className="text-cyan-300 font-semibold">ONLINE:</span>{' '}
              {item.sub.replace(/^Mogućnost\s*/i, '')}
            </p>
          ) : null}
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

        {/* CONTENT */}
        <section ref={contentSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50/30">
          <div className="absolute inset-0 pointer-events-none">
            <div
              className={`absolute top-20 right-20 w-[600px] h-[600px] bg-gradient-to-bl from-teal-200/40 via-cyan-100/30 to-transparent rounded-full blur-3xl transition-all duration-1500 ${
                contentSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
              }`}
            />
            <div
              className={`absolute -bottom-20 -left-20 w-[500px] h-[500px] bg-gradient-to-tr from-blue-200/30 via-cyan-100/20 to-transparent rounded-full blur-3xl transition-all duration-1500 delay-300 ${
                contentSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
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
            <div className={`transition-all duration-700 ${contentSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
              <p className="text-lg text-slate-700 mb-6 leading-relaxed">
                Znate li da je redovita tjelesna aktivnost najbolja investicija u vaše zdravlje, energiju i izgled? U EsteFit centru vjerujemo
                da vježbanje nije samo rutina – ono je put prema boljem osjećaju, većoj izdržljivosti i tijelu na koje ste ponosni.
              </p>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Naši programi vježbanja pažljivo su osmišljeni kako bi se prilagodili vašim ciljevima i životnom stilu. Bilo da želite:
              </p>

              <div className="grid md:grid-cols-1 gap-3 mb-6 ml-6">
                {goals.map((goal, index) => (
                  <div key={index} className="flex gap-3 items-start">
                    <div className="w-2 h-2 bg-teal-600 rounded-full mt-2 flex-shrink-0" />
                    <span className="text-slate-600">{goal},</span>
                  </div>
                ))}
              </div>

              <p className="text-slate-600 mb-8 leading-relaxed">
                u našem centru pronaći ćete rješenje koje je stvoreno baš za vas.
              </p>
            </div>
          </div>
        </section>

        {/* BENEFITS (no arrows) */}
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
              <h2 className="text-4xl md:text-5xl font-black text-slate-800 mb-4">
                Zašto odabrati individualno prilagođen{' '}
                <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
                  program vježbanja?
                </span>
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className={`group relative bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 ${
                    benefitsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
                  }`}
                  style={{
                    transitionDelay: `${index * 80 + 100}ms`,
                    transition: 'all 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <div className="flex gap-3 items-start">
                    <CheckCircle size={20} className="text-teal-600 flex-shrink-0 mt-1" />
                    <span className="text-slate-600 flex-1">{benefit}</span>
                  </div>

                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 to-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-t-2xl" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* INFO */}
        <section ref={infoSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50/30">
          <div className="absolute inset-0 pointer-events-none">
            <div
              className={`absolute -bottom-20 right-20 w-[500px] h-[500px] bg-gradient-to-tl from-teal-200/30 via-cyan-100/20 to-transparent rounded-full blur-3xl transition-all duration-1500 ${
                infoSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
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
              className={`bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl p-8 border border-teal-100 transition-all duration-700 ${
                infoSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
            >
              <p className="text-slate-700 leading-relaxed mb-6">
                U EsteFit centru znamo da je svaka osoba jedinstvena. Vaš put prema promjeni započinje besplatnim konzultacijama, gdje zajedno
                dogovaramo ciljeve i plan treninga prilagođen vama.
              </p>
              <p className="text-slate-700 leading-relaxed mb-6">
                Svi naši programi dostupni su u trajanju od <span className="font-semibold">30 ili 55 minuta</span> – ovisno o vašem vremenu i
                ciljevima.
              </p>
              <p className="text-slate-700 leading-relaxed mb-6">
                U istom terminu mogu trenirati do <span className="font-semibold">3 osobe</span>, a trening svakog klijenta se profesionalno
                nadzire i vodi kroz njegov individualno prilagođen program. Također su dostupni i{' '}
                <span className="font-semibold">individualni programi online vježbanja</span>.
              </p>
              <p className="text-teal-600 text-lg font-bold">✨ Krenite već danas – jer najbolje vrijeme za promjenu je sada!</p>
            </div>
          </div>
        </section>

        {/* PROGRAMS (no arrows) */}
        
        {/* REVIEWS */}
        <section className="py-20 bg-slate-50">
          <div className="px-4 sm:px-6 lg:px-8">
            <GoogleReviews />
          </div>
        </section>

        <ReviewsAndMap />
      </main>

      <Footer />
    </div>
  );
}
