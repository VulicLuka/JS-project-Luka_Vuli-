import { useState, useEffect, useRef } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import ReviewsAndMap from '../components/ReviewsAndMap';
import GoogleReviews from '../components/GoogleReviews';
import { CheckCircle, Users, Phone, Mail, Clock, Heart, Award, Target } from 'lucide-react';

function useScrollAnimation(threshold = 0.3) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, isVisible };
}

export default function ONamaPage() {
  const [isVisible, setIsVisible] = useState(false);
  const contentSection = useScrollAnimation(0.15);
  const goalsSection = useScrollAnimation(0.15);
  const expertiseSection = useScrollAnimation(0.15);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const clientGoals = [
    'poboljšati svoju kondiciju, izdržljivost i snagu',
    'raditi na mobilnosti, koordinaciji, ravnoteži i stabilnosti tijela',
    'oblikovati tijelo i potaknuti gubitak težine',
    'održati zdrav način života uz stručne savjete i motivaciju',
    'sigurno nastaviti s aktivnostima nakon fizikalne terapije (uz prethodne konzultacije)'
  ];

  return (
    <div className="min-h-screen bg-slate-50 overflow-hidden">
      <Navigation />
      <main className="pt-20">
        <section className="relative min-h-[70vh] flex items-center overflow-hidden ">
          <img src="https://images.pexels.com/photos/733856/pexels-photo-733856.jpeg?auto=compress&cs=tinysrgb&w=1920" alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-600 via-blue-800 to-slate-700 opacity-75" />
          

          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '4s' }} />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '5s', animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-3xl" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
              <h1 className={`text-5xl md:text-6xl lg:text-7xl font-black mb-8 leading-[1.05] transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '300ms' }}
              >
                <span className="text-white">Dobrodošli u </span>
                <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">EsteFit</span>
              </h1>

              <p className={`text-xl md:text-2xl text-slate-300 leading-relaxed mb-10 max-w-2xl transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '400ms' }}
              >
                Vaš partner na putu prema zdravijem i aktivnijem životu
              </p>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none" className="w-full h-20">
              <path d="M0,100 L0,50 C480,100 960,0 1440,50 L1440,100 Z" fill="rgb(249 250 251)" />
            </svg>
          </div>
        </section>

        <section ref={contentSection.ref} className="relative py-28 bg-gradient-to-br from-slate-50 via-white to-teal-50/30 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className={`absolute top-20 right-20 w-[600px] h-[600px] bg-gradient-to-bl from-teal-200/40 via-cyan-100/30 to-transparent rounded-full blur-3xl transition-all duration-1500 ${contentSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
            <div className={`absolute -bottom-20 -left-20 w-[500px] h-[500px] bg-gradient-to-tr from-blue-200/30 via-cyan-100/20 to-transparent rounded-full blur-3xl transition-all duration-1500 delay-300 ${contentSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.03]" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }} />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-12 mb-20">
              <div className={`lg:col-span-2 transition-all duration-1000 ${contentSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
                <p className="text-slate-600 text-lg leading-relaxed mb-6">
                  EsteFit je centar gdje se više od 20 godina iskustva u području rekreacije, tjelesne aktivnosti i estetike susreće s modernim pristupima poboljšanju zdravlja i opće dobrobiti. Naša misija je pružiti svakom klijentu individualan pristup, jer vjerujemo da su potrebe i ciljevi svakog pojedinca jedinstveni.
                </p>
                <p className="text-slate-600 text-lg leading-relaxed mb-8">
                  Bez obzira jeste li rekreativac, sportaš ili tek razmišljate o prvim koracima prema zdravijem načinu života, EsteFit vam pruža stručnu podršku i prilagođene programe koji pomažu u postizanju boljeg osjećaja, izgleda i vitalnosti.
                </p>

                <h2 className={`text-3xl md:text-4xl font-black text-slate-800 mb-6 transition-all duration-700 ${contentSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: '200ms' }}
                >
                  Profesionalna podrška i{' '}
                  <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">prilagođeni programi</span>
                </h2>
                <div className="space-y-6 mb-12">
                  <p className="text-slate-600 text-base leading-relaxed">
                    Putem početnih konzultacija, prepoznajemo vaše specifične potrebe i zajedno kreiramo plan aktivnosti koji vam odgovara – bilo da je riječ o poboljšanju tjelesne forme, prevenciji ozljeda, poboljšanju svakodnevne funkcionalnosti ili radu na estetskim ciljevima.
                  </p>
                  <p className="text-slate-600 text-base leading-relaxed">
                    Na raspolaganju su vam i posebno osmišljeni paketi:
                  </p>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-100 rounded-2xl p-6">
                      <h4 className="font-bold text-slate-800 mb-2">„Moje zdravlje"</h4>
                      <p className="text-slate-600 text-sm">
                        programi fokusirani na poboljšanje tjelesnog stanja i osjećaja vitalnosti
                      </p>
                    </div>
                    <div className="bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-100 rounded-2xl p-6">
                      <h4 className="font-bold text-slate-800 mb-2">Estetski paketi</h4>
                      <p className="text-slate-600 text-sm">
                        usmjereni na oblikovanje tijela i postizanje boljeg izgleda
                      </p>
                    </div>
                  </div>
                </div>

                <h2 className={`text-3xl md:text-4xl font-black text-slate-800 mb-6 transition-all duration-700 ${contentSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: '400ms' }}
                >
                  Pronađite motivaciju.{' '}
                  <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">Postignite rezultate.</span>
                </h2>
                <div className="bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-100 rounded-2xl p-8 mb-12">
                  <p className="text-slate-600 text-base leading-relaxed">
                    Naš cilj je pomoći vam da otkrijete i zadržite unutarnju motivaciju – onu pokretačku snagu koja će vas voditi prema željenim promjenama. S nama ćete učiti kako ostvariti ciljeve uz kontinuiranu podršku, stručno vođenje i personaliziran pristup.
                  </p>
                </div>
              </div>

              <div className={`transition-all duration-1000 ${contentSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}
                style={{ transitionDelay: '300ms' }}
              >
                <div className="bg-gradient-to-br from-slate-800 via-blue-900 to-cyan-900 rounded-2xl p-8 text-white h-fit">
                  <h3 className="text-2xl font-bold mb-6">Kontaktirajte nas</h3>
                  <div className="space-y-6">
                                      <a
                    href="tel:+385923817208"
                    className="inline-flex items-center gap-2 rounded-full px-4 
                              text-teal-200 font-semibold
                              
                              hover:text-cyan-200 hover:bg-white/10 hover:border-white/20 hover:-translate-y-0.5
                              focus:outline-none focus:ring-2 focus:ring-cyan-300/40 focus:ring-offset-0
                              transition-all duration-300"
                  >
                    <Phone size={18} />
                    092 3817 208
                  </a>

                  <a
                    href="mailto:info@estefit.eu"
                    className="inline-flex items-center gap-2 rounded-full px-4
                              text-teal-200 font-semibold
                              
                              hover:text-cyan-200 hover:bg-white/10 hover:border-white/20 hover:-translate-y-0.5
                              focus:outline-none focus:ring-2 focus:ring-cyan-300/40 focus:ring-offset-0
                              transition-all duration-300 break-all"
                  >
                    <Mail size={18} />
                    info@estefit.eu
                  </a>
                    <div className="flex gap-4">
                      <Clock size={24} className="flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-medium mb-2">Radno vrijeme</p>
                        <p className="text-slate-300 text-sm">Ponedjeljak, srijeda i petak: 13:00-20:00 h</p>
                        <p className="text-slate-300 text-sm">Utorak i četvrtak: 07:00-14:00 h</p>
                        <p className="text-slate-300 text-sm">Sub: 09:00 - 18:00</p>
                        <p className="text-slate-300 text-sm">Ned: Zatvoreno</p>
                        
                      </div>
                      
                    </div>
                    <a href="./kontakt" 
                        className="inline-flex gap-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg shadow-teal-500/30 hover:shadow-xl hover:shadow-teal-500/40 hover:-translate-y-0.5 transition-all duration-300"
                        >Kontakt
                        </a>
                  </div>
                  
                </div>
              </div>
            </div>
          </div>
        </section>

        <section ref={goalsSection.ref} className="relative py-28 bg-gradient-to-br from-slate-50 via-white to-teal-50/30 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className={`absolute top-20 left-20 w-[500px] h-[500px] bg-gradient-to-tr from-blue-200/30 via-cyan-100/20 to-transparent rounded-full blur-3xl transition-all duration-1500 ${goalsSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.03]" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }} />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`mb-12 transition-all duration-700 ${goalsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h2 className="text-3xl md:text-4xl font-black text-slate-800 mb-4">
                Za koga je{' '}
                <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">EsteFit?</span>
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                Naši programi su namijenjeni svima koji žele:
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              {clientGoals.map((goal, index) => (
                <div key={index} className={`flex gap-3 items-start bg-white rounded-2xl p-5 border border-slate-100 shadow-sm transition-all duration-500 ${goalsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${200 + index * 100}ms` }}
                >
                  <CheckCircle size={20} className="text-teal-600 flex-shrink-0 mt-1" />
                  <span className="text-slate-600">{goal}</span>
                </div>
              ))}
            </div>
            <p className={`text-slate-600 text-lg leading-relaxed mt-8 transition-all duration-700 ${goalsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '700ms' }}
            >
              Bez obzira na vašu razinu tjelesne spremnosti ili životni stil, naš tim stručnjaka pomoći će vam da pronađete ritam koji odgovara upravo vama.
            </p>
          </div>
        </section>

        <section ref={expertiseSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950">
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-slate-900/60" />
          <div className="absolute inset-0 opacity-[0.04]" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: '32px 32px'
          }} />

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
                    className={`text-center px-8 py-10 md:py-12 transition-all duration-700 ${expertiseSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                    style={{ transitionDelay: `${i * 150}ms` }}
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 mb-6 transition-all duration-500">
                      <Icon size={28} className="text-blue-400" />
                    </div>
                    <div className={`text-4xl font-black bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent mb-4 transition-all duration-700 ${expertiseSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}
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
