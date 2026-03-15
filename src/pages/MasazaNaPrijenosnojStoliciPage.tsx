import { useState, useEffect, useRef } from 'react';
import Navigation from '../components/Navigation';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import { Heart, Award,  Zap, ShieldCheck,  Target,  ArrowRight,   Phone,  CalendarDays, Clock as ClockIcon, Gift  } from 'lucide-react';
import ReviewsAndMap from '../components/ReviewsAndMap';
import GoogleReviews from '../components/GoogleReviews';
import BookingCalendar from '../components/BookingCalendar';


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

export default function MasazaNaPrijenosnojStoliciPage() {
  const [isVisible, setIsVisible] = useState(false);
  const contentSection = useScrollAnimation(0.15);
  const featureCardsSection = useScrollAnimation(0.15);
  const programSection = useScrollAnimation(0.15);
  const benefitsSection = useScrollAnimation(0.15);
  const expertiseSection = useScrollAnimation(0.15);
  const bookingSection = useScrollAnimation(0.15);
  const otherServicesSection = useScrollAnimation(0.15);
  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 overflow-hidden">
      <Navigation />
      <main className="pt-20">
        <section className="relative min-h-[70vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-500 via-blue-800 to-slate-700" />

          <div
            className="absolute inset-0 opacity-35"
            style={{
              backgroundImage: `url('/stolica.webp')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              
              filter: 'brightness(1.07) saturate(1.06) grayscale(60%)',
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-slate-800/45" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
              <h1 className={`text-5xl md:text-6xl lg:text-7xl font-black mb-8 leading-[1.05] transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '300ms' }}
              >
                <span className="text-white">Masaža na </span>
                <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">prijenosnoj stolici</span>
              </h1>

              <p className={`text-xl md:text-2xl text-slate-300 leading-relaxed mb-10 max-w-xl transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '400ms' }}
              >
                Trenutno olakšanje stresa u uredu ili EsteFit centru
              </p>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none" className="w-full h-20">
              <path d="M0,100 L0,50 C480,100 960,0 1440,50 L1440,100 Z" fill="#f8fafc" />
            </svg>
          </div>
        </section>

        <section ref={contentSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50/30">
          <div className="absolute inset-0 pointer-events-none">
            <div className={`absolute top-20 right-20 w-[600px] h-[600px] bg-gradient-to-bl from-teal-200/40 via-cyan-100/30 to-transparent rounded-full blur-3xl transition-all duration-1500 ${contentSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
            <div className={`absolute -bottom-20 -left-20 w-[500px] h-[500px] bg-gradient-to-tr from-blue-200/30 via-cyan-100/20 to-transparent rounded-full blur-3xl transition-all duration-1500 delay-300 ${contentSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.03]" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }} />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`mb-16 transition-all duration-700 ${contentSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h2 className={`text-4xl md:text-5xl font-black text-slate-800 mb-8 leading-tight transition-all duration-700 ${contentSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '100ms' }}
              >
                Što je masaža na <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">prijenosnoj stolici?</span>
              </h2>

              <div className="prose prose-lg max-w-none text-slate-700 space-y-6">
                <p className={`leading-relaxed transition-all duration-700 ${contentSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: '200ms' }}
                >
                  Masaža na prijenosnoj stolici je brza i učinkovita metoda opuštanja koja traje svega 10-15
                  minuta, a pruža snažno olakšanje napetosti u vratu, ramenima, leđima i rukama –
                  dijelovima tijela koji su najizloženiji stresu i dugotrajnom sjedenju.
                </p>

                <p className={`leading-relaxed transition-all duration-700 ${contentSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: '250ms' }}
                >
                  Izvodi se na ergonomskoj stolici, posebno dizajniranoj za udobnost, a naši profesionalni i
                  certificirani maseri koriste posebnu tehniku masaže koja se provodi preko odjeće, bez
                  korištenja ulja. To znači da se nakon tretmana odmah možete vratiti svakodnevnim
                  obavezama – bilo da ste na poslu, pauzi, predavanju i sl.
                </p>

                <div className={`bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl p-8 my-8 border border-teal-100 transition-all duration-700 ${contentSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: '300ms' }}
                >
                  <h3 className="text-2xl font-bold text-slate-800 mb-6">Prednosti masaže na stolici</h3>

                  <div className="space-y-6">
                    <div>
                      <h4 className="text-xl font-bold text-slate-800 mb-3">Brzo opuštanje i osjećaj osvježenja u samo 15 minuta</h4>
                      <ul className="space-y-2 ml-4">
                        <li className="flex items-start gap-3">
                          <span className="text-teal-600 font-bold">•</span>
                          <span>Stvara osjećaj opuštenosti u području vrata i ramena</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-teal-600 font-bold">•</span>
                          <span>Podiže razinu energije i poboljšava raspoloženje</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-teal-600 font-bold">•</span>
                          <span>Stvara ugodan osjećaj topline i bolje prokrvljenosti</span>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xl font-bold text-slate-800 mb-3">Mentalna jasnoća i bolji fokus</h4>
                      <ul className="space-y-2 ml-4">
                        <li className="flex items-start gap-3">
                          <span className="text-teal-600 font-bold">•</span>
                          <span>Doprinosi opuštanju i smanjenju svakodnevnog stresa</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-teal-600 font-bold">•</span>
                          <span>Podržava osjećaj mentalne jasnoće i bolje koncentracije</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-teal-600 font-bold">•</span>
                          <span>Stvara uvjete za veću usredotočenost i kreativno razmišljanje</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-teal-600 font-bold">•</span>
                          <span>Pomaže u opuštanju područja lica i zone oko očiju nakon duljeg rada za ekranom</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section ref={bookingSection.ref} id="rezervacija" className="relative py-32 overflow-hidden bg-white">
                 <div className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-blue-100 to-transparent rounded-full blur-3xl transition-all duration-1000 ${bookingSection.isVisible ? 'opacity-100' : 'opacity-0'}`} />
                 <div className={`absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-teal-100 to-transparent rounded-full blur-3xl transition-all duration-1000 delay-500 ${bookingSection.isVisible ? 'opacity-100' : 'opacity-0'}`} />
               
                 <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                   <div className="grid lg:grid-cols-2 gap-16 items-start">
                     <div className={`transition-all duration-1000 ${bookingSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
                       <div
                         className={`inline-flex items-center gap-2 bg-gradient-to-r from-teal-100 to-cyan-100 px-5 py-2.5 rounded-full mb-8 border border-teal-200 transition-all duration-500 ${bookingSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
                         style={{ transitionDelay: '100ms' }}
                       >
                         <CalendarDays size={16} className="text-teal-600" />
                         <span className="text-teal-700 font-semibold text-sm tracking-wide">ONLINE REZERVACIJA</span>
                       </div>
               
                       <h2
                         className={`text-4xl md:text-5xl font-black text-slate-800 mb-6 transition-all duration-700 ${bookingSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                         style={{ transitionDelay: '200ms' }}
                       >
                         Rezervirajte svoj{' '}
                         <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent">termin online</span>
                       </h2>
               
                       <p
                         className={`text-xl text-slate-600 mb-10 leading-relaxed transition-all duration-700 ${bookingSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                         style={{ transitionDelay: '300ms' }}
                       >
                         Odaberite datum i vrijeme koje vam najbolje odgovara. Potvrdu rezervacije dobit ćete putem email-a ili SMS-a.
                       </p>
               
                       <div className="space-y-5">
                         <div
                           className={`flex items-center gap-5 bg-gradient-to-r from-slate-50 to-blue-50 rounded-2xl p-5 border border-slate-100 transition-all duration-700 ${bookingSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}
                           style={{ transitionDelay: '400ms' }}
                         >
                           <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                             <ClockIcon size={26} className="text-white" />
                           </div>
                           <div>
                             <h4 className="font-bold text-slate-800 text-lg">Trajanje tretmana</h4>
                             <p className="text-slate-500">30-60 minuta individualne pažnje</p>
                           </div>
                         </div>
               
                         <div
                           className={`flex items-center gap-5 bg-gradient-to-r from-teal-50 to-emerald-50 rounded-2xl p-5 border border-teal-100 transition-all duration-700 ${bookingSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}
                           style={{ transitionDelay: '500ms' }}
                         >
                           <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                             <Gift size={26} className="text-white" />
                           </div>
                           <div>
                             <h4 className="font-bold text-slate-800 text-lg">Bonus za prvi dolazak</h4>
                             <p className="text-slate-500">30 min limfna drenaža GRATIS</p>
                           </div>
                         </div>
               
                         <div
                           className={`flex items-center gap-5 bg-gradient-to-r from-slate-50 to-teal-50 rounded-2xl p-5 border border-slate-100 transition-all duration-700 ${bookingSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}
                           style={{ transitionDelay: '600ms' }}
                         >
                           <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                             <Phone size={26} className="text-white" />
                           </div>
                           <div>
                             <h4 className="font-bold text-slate-800 text-lg">Imate pitanja?</h4>
                             <p className="text-slate-500">
                               Nazovite nas na{' '}
                               <a href="tel:+385923817208" className="text-blue-600 font-semibold hover:underline">
                                 092 3817 208
                               </a>
                             </p>
                           </div>
                         </div>
                       </div>
                     </div>
               
                     <div
                       className={`transition-all duration-1000 ${bookingSection.isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95'}`}
                       style={{ transitionDelay: '300ms' }}
                     >
                       <div className="relative">
                         <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/10 via-cyan-500/10 to-teal-500/10 rounded-3xl blur-xl" />
                         <div className="relative">
                           <BookingCalendar serviceType="anticelulitna-masaza" serviceName="Masaža na prijenosnoj stolici" />
                         </div>
                       </div>
                     </div>
                   </div>
                 </div>
               
                 <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-slate-50" />
               </section>

        <section ref={featureCardsSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50/30">
          <div className="absolute inset-0 pointer-events-none">
            <div className={`absolute top-20 left-20 w-[500px] h-[500px] bg-gradient-to-br from-teal-200/30 via-cyan-100/20 to-transparent rounded-full blur-3xl transition-all duration-1500 ${featureCardsSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`grid md:grid-cols-3 gap-6 mb-16 transition-all duration-700 ${featureCardsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm">
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
                    <Zap size={28} className="text-white" />
                  </div>
                  <h4 className="font-bold text-slate-800 text-lg">Osjećaj razbuđenosti i mentalne svježine</h4>
                </div>
              </div>
              <div className={`bg-white rounded-2xl p-8 border border-slate-100 shadow-sm transition-all duration-700 ${featureCardsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '100ms' }}
              >
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
                    <ShieldCheck size={28} className="text-white" />
                  </div>
                  <h4 className="font-bold text-slate-800 text-lg">Osjećaj opuštenosti u tijelu</h4>
                </div>
              </div>
              <div className={`bg-white rounded-2xl p-8 border border-slate-100 shadow-sm transition-all duration-700 ${featureCardsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '200ms' }}
              >
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
                    <Heart size={28} className="text-white" />
                  </div>
                  <h4 className="font-bold text-slate-800 text-lg">Osjećaj ugode i opuštenosti tijekom tretmana</h4>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section ref={programSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950">
          <div className="absolute inset-0 pointer-events-none">
            <div className={`absolute top-20 right-20 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl transition-all duration-1500 ${programSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
            <div className={`absolute bottom-20 left-20 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-3xl transition-all duration-1500 delay-300 ${programSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`bg-white/5 backdrop-blur-sm rounded-2xl p-7 border border-white/10 text-white mb-16 transition-all duration-700 ${programSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h3 className="text-2xl font-bold mb-6">Informacije o programu:</h3>

              <h4 className="text-xl font-bold mb-3">Gdje se masaža izvodi?</h4>
              <p className="leading-relaxed mb-4">Masaža na prijenosnoj stolici se izvodi:</p>
              <ul className="space-y-2 mb-6 ml-4">
                <li className="flex items-start gap-3">
                  <span className="text-white font-bold">•</span>
                  <span>U našem centru – u ugodnom i opuštajućem ambijentu</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-white font-bold">•</span>
                  <span>Na vašoj adresi – donosimo svu potrebnu opremu i provodimo masažu u prostoru vaše tvrtke</span>
                </li>
              </ul>
              <p className="leading-relaxed mb-6">
                Ova masaža u uredu savršen je dodatak korporativnim događanjima i izvrstan način da zaposlenicima pokažete brigu. Idealna kao redoviti benefit koji potiče zadovoljstvo, produktivnost i dobrobit na radnom mjestu.
              </p>

              <h4 className="text-xl font-bold mb-3">Idealna za tvrtke i zaposlenike</h4>
              <p className="leading-relaxed mb-4">
                Tvrtke sve više prepoznaju važnost ulaganja u mentalno i fizičko zdravlje zaposlenika.
                Masaža u uredu ne remeti radni proces, traje kratko, a pozitivno utječe na timsku atmosferu i individualnu učinkovitost.
              </p>
              <p className="leading-relaxed font-bold text-xl mb-4">
                Povećajte zadovoljstvo zaposlenika bez prekida u radu
              </p>
              <p className="leading-relaxed">
                Uslugu prilagođavamo vašim potrebama – bilo da želite jednokratnu masažu za neki događaj ili redoviti dolazak masera u tvrtku.
              </p>
            </div>
          </div>
        </section>

        <section ref={benefitsSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50/30">
          <div className="absolute inset-0 pointer-events-none">
            <div className={`absolute top-20 right-20 w-[600px] h-[600px] bg-gradient-to-bl from-teal-200/40 via-cyan-100/30 to-transparent rounded-full blur-3xl transition-all duration-1500 ${benefitsSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl p-8 border border-teal-100 mb-16 transition-all duration-700 ${benefitsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h3 className="text-2xl font-bold text-slate-800 mb-6">Zašto odabrati našu masažu na stolici?</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-teal-600 font-bold text-xl">✓</span>
                  <span className="font-semibold">Iskusni, certificirani maseri</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal-600 font-bold text-xl">✓</span>
                  <span className="font-semibold">Profesionalna, prenosiva oprema</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal-600 font-bold text-xl">✓</span>
                  <span className="font-semibold">Dolazak na vašu lokaciju ili tretman u našem centru</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal-600 font-bold text-xl">✓</span>
                  <span className="font-semibold">Fleksibilnost termina</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal-600 font-bold text-xl">✓</span>
                  <span className="font-semibold">Brzi i vidljivi rezultati</span>
                </li>
              </ul>
            </div>

            <div className={`bg-gradient-to-br from-slate-800 via-blue-900 to-cyan-900 rounded-2xl p-8 text-white text-center mb-16 transition-all duration-700 ${benefitsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '100ms' }}
            >
              <h3 className="text-2xl font-bold mb-4">Rezervirajte svoj termin već danas!</h3>
              <p className="text-lg leading-relaxed">
                Dogovorite svoj termin u našem EsteFit centru ili zatražite ponudu za masažu u vašoj tvrtki. Pobrinite se za svoje zdravlje ili zdravlje svog tima na jednostavan i učinkovit način.
              </p>
            </div>

            <div className={`bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl p-8 border border-teal-100 transition-all duration-700 ${benefitsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '200ms' }}
            >
              <h3 className="text-2xl font-bold text-slate-800 mb-6">Benefiti:</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-teal-600 font-bold text-xl">✓</span>
                    <span>Energija i mentalna svježina</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-teal-600 font-bold text-xl">✓</span>
                    <span>Ugoda i opuštenost</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-teal-600 font-bold text-xl">✓</span>
                    <span>Osjećaj smanjenja napetosti</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-teal-600 font-bold text-xl">✓</span>
                    <span>Opuštanje i rasterećenje od stresa</span>
                  </li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-teal-600 font-bold text-xl">✓</span>
                    <span>Mentalna jasnoća i fokus</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-teal-600 font-bold text-xl">✓</span>
                    <span>Ugoda nakon rada za računalom</span>
                  </li>
                </ul>
              </div>
            </div>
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
        <section ref={otherServicesSection.ref} className="relative pt-32 pb-24 overflow-hidden bg-white">
          <div className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-teal-100/50 to-transparent rounded-full blur-3xl transition-all duration-1000 ${otherServicesSection.isVisible ? 'opacity-100' : 'opacity-0'}`} />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`text-center mb-12 transition-all duration-700 ${otherServicesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-12'}`}>
              <h2 className={`text-3xl md:text-4xl font-black text-slate-800 mb-4 transition-all duration-700 ${otherServicesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                Ne tražite masažu na prijenosnoj stolici?
              </h2>
              <p className={`text-xl text-slate-600 transition-all duration-700 ${otherServicesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '100ms' }}
              >
                Saznaj više o svim našim masažama
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Opuštajuća masaža',
                  description: 'Za opuštanje i ravnotežu nakon stresnih dana',
                  link: '/masaza/opustajuca',
                  image: 'https://images.pexels.com/photos/6629555/pexels-photo-6629555.jpeg?auto=compress&cs=tinysrgb&w=800'
                },
                {
                  title: 'Masažu lica, vrata i dekoltea',
                  image: '/masazalica.webp',
                  link: '/masaza/lica-vrata',
                  description: 'Osvježava kožu i ublažava napetost u licu i vratu',
                },
                {
                  title: 'Anticelulitna masaža',
                  image: 'https://images.pexels.com/photos/5888064/pexels-photo-5888064.jpeg?auto=compress&cs=tinysrgb&w=1000',
                  link: '/masaza/anticelulitna',
                  description: 'Potiče cirkulaciju i poboljšava izgled kože na tretiranim područjima',
                }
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

            <div className={`mt-12 text-center transition-all duration-700 ${otherServicesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: '600ms' }}
            >
              <Link
                to="/masaza"
                className="inline-flex items-center gap-3 text-teal-600 hover:text-teal-700 font-bold text-lg transition-colors"
              >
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
