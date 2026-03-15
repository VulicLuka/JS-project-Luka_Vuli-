import { useState, useEffect, useRef } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import ReviewsAndMap from '../components/ReviewsAndMap';
import GoogleReviews from '../components/GoogleReviews';
import { Heart, Award, Target } from 'lucide-react';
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

export default function LiceITijeloPage() {
  const [isVisible, setIsVisible] = useState(false);
  const contentSection = useScrollAnimation(0.15);
  const treatmentsSection = useScrollAnimation(0.15);
  const expertiseSection = useScrollAnimation(0.15);

  useEffect(() => {
    setIsVisible(true);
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
              backgroundImage: `url('https://images.pexels.com/photos/6629549/pexels-photo-6629549.jpeg?auto=compress&cs=tinysrgb&w=1900')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'brightness(1.07) saturate(1.06) grayscale(60%)',
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-slate-800/45" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-3xl" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div
              className={`transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
            >
              <h1
                className={`text-5xl md:text-6xl lg:text-7xl font-black mb-8 leading-[1.05] transition-all duration-1000 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '300ms' }}
              >
                <span className="text-white">Lice i </span>
                <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  tijelo
                </span>
              </h1>

              <p
                className={`text-xl md:text-2xl text-slate-300 leading-relaxed mb-10 max-w-3xl transition-all duration-1000 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '400ms' }}
              >
                Dobrodošli u EsteFit centar – vaše mjesto za zdravije tijelo i aktivniji život
              </p>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none" className="w-full h-20">
              <path d="M0,100 L0,50 C480,100 960,0 1440,50 L1440,100 Z" fill="rgb(249 250 251)" />
            </svg>
          </div>
        </section>

        {/* CONTENT */}
        <section
          ref={contentSection.ref}
          className="relative py-28 bg-gradient-to-br from-slate-50 via-white to-teal-50/30 overflow-hidden"
        >
          <div className="absolute inset-0 pointer-events-none">
            <div
              className={`absolute top-20 right-20 w-[600px] h-[600px] bg-gradient-to-bl from-teal-200/40 via-cyan-100/30 to-transparent rounded-full transition-all duration-1500 ${
                contentSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
              }`}
            />
            <div
              className={`absolute -bottom-20 -left-20 w-[500px] h-[500px] bg-gradient-to-tr from-blue-200/30 via-cyan-100/20 to-transparent rounded-full transition-all duration-1500 delay-300 ${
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
            <div
              className={`mb-16 transition-all duration-1000 ${
                contentSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
            >
              <p className="text-lg text-slate-700 leading-relaxed">
                Prepustite se vrhunskoj njezi lica i tijela koja će osvježiti vaš izgled i obnoviti energiju! U našem
                centru nudimo masaže lica, vrata i dekoltea te hidratantne i regenerativne maske koje vašu kožu čine
                blistavom i zdravom. Za tijelo smo pripremili anticelulitne masaže, parafinske tretmane za ruke i
                estetske pakete koji oblikuju i revitaliziraju svaki centimetar vaše kože. Naši stručnjaci pažljivo biraju tretmane prema vašim potrebama, uz
                individualni pristup i provjerene metode za vidljive rezultate.. Doživite savršen spoj opuštanja i
                učinkovitosti u ugodnom ambijentu. Rezervirajte svoj termin i započnite put prema ljepšem, zdravijem i
                samopouzdanijem sebi!
              </p>
            </div>

            <div
              className={`mb-16 transition-all duration-700 ${
                contentSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              <h2 className="text-3xl md:text-4xl font-black text-slate-800 text-center">
                Programi prilagođeni različitim dobnim skupinama i{' '}
                <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
                  njihovim potrebama
                </span>
              </h2>
            </div>
          </div>
        </section>

        {/* TREATMENTS (NO ARROWS) */}
       {/* TREATMENTS (NO ARROWS, but same style as before) */}
<section
  ref={treatmentsSection.ref}
  className="relative py-28 bg-gradient-to-br from-slate-50 via-white to-teal-50/30 overflow-hidden"
>
  <div className="absolute inset-0 pointer-events-none">
    <div
      className={`absolute top-20 left-20 w-[500px] h-[500px] bg-gradient-to-tr from-blue-200/30 via-cyan-100/20 to-transparent rounded-full blur-3xl transition-all duration-1500 ${
        treatmentsSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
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
    <div className="grid md:grid-cols-2 gap-8 mb-16">
      {[
        {
          title: 'Tretmani lica',
          image: 'https://images.pexels.com/photos/5659014/pexels-photo-5659014.jpeg?auto=compress&cs=tinysrgb&w=1000',
          link: '/tretmani-lica',
          desc: 'Njega, regeneracija i svjež izgled uz stručno odabrane tretmane',
          gradient: 'from-teal-400 to-cyan-400',
        },
        {
          title: 'Tretmani tijela',
          image: 'https://images.pexels.com/photos/6629559/pexels-photo-6629559.jpeg?auto=compress&cs=tinysrgb&w=1000',
          link: '/tretmani-tijela',
          desc: 'Oblikovanje, relaksacija i bolji tonus kroz ciljane tretmane',
          gradient: 'from-cyan-400 to-blue-400',
        },
      ].map((treatment, i) => (
        <Link
          key={i}
          to={treatment.link}
          className={`group block ${
            treatmentsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
          }`}
          style={{
            transitionDelay: `${i * 80 + 150}ms`,
            transition: 'all 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <article className="relative rounded-3xl overflow-hidden border border-slate-200/70 bg-white shadow-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
            {/* IMAGE */}
            <div className="relative h-56 overflow-hidden">
              <img
                src={treatment.image}
                alt={treatment.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent" />

              {/* top highlight bar (like before) */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 to-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              {/* subtle corner badge (NOT an arrow) */}
              <div className="absolute bottom-4 right-4 w-11 h-11 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 shadow-lg opacity-90 group-hover:opacity-100 transition" />
            </div>

            {/* CONTENT */}
            <div className="p-7">
              <h2 className="text-2xl font-extrabold text-slate-900 mb-2 group-hover:text-cyan-700 transition-colors">
                {treatment.title}
              </h2>

              <p className="text-slate-600 leading-relaxed mb-5">
                {treatment.desc}
              </p>

              {/* CTA (no arrow, but same vibe) */}
              <div className="inline-flex items-center gap-3 font-semibold text-cyan-700">
                <span className="relative">
                  Saznaj više
                  <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-gradient-to-r from-teal-400 to-cyan-400 transition-all duration-500 group-hover:w-full" />
                </span>
              </div>
            </div>
          </article>
        </Link>
      ))}
    </div>
  </div>
</section>


        {/* EXPERTISE */}
        <section
          ref={expertiseSection.ref}
          className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950"
        >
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
