import { useState, useEffect, useRef } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import ReviewsAndMap from '../components/ReviewsAndMap';
import GoogleReviews from '../components/GoogleReviews';
import { Phone, Award, Target, CalendarDays, Heart,  Clock as ClockIcon, Gift, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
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

export default function KorektivneVjezbePage() {
  const [isVisible, setIsVisible] = useState(false);
  const introSection = useScrollAnimation(0.15);
  const specialSection = useScrollAnimation(0.15);
  const packageSection = useScrollAnimation(0.15);
  const whySection = useScrollAnimation(0.15);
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
              backgroundImage: `url('/trening3.webp')`,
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
                <span className="text-white">Korektivne vježbe – </span>
                <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">jačanje mišića i pokretljivost tijela</span>
              </h1>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none" className="w-full h-20">
              <path d="M0,100 L0,50 C480,100 960,0 1440,50 L1440,100 Z" fill="#f8fafc" />
            </svg>
          </div>
        </section>

        <section ref={introSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50/30">
          <div className="absolute inset-0 pointer-events-none">
            <div className={`absolute top-20 right-20 w-[600px] h-[600px] bg-gradient-to-bl from-teal-200/40 via-cyan-100/30 to-transparent rounded-full blur-3xl transition-all duration-1500 ${introSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
            <div className={`absolute -bottom-20 -left-20 w-[500px] h-[500px] bg-gradient-to-tr from-blue-200/30 via-cyan-100/20 to-transparent rounded-full blur-3xl transition-all duration-1500 delay-300 ${introSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.03]" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }} />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`transition-all duration-700 ${introSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
              <p className="text-lg text-slate-700 leading-relaxed mb-8">
                Korektivne vježbe – program je osmišljen za jačanje mišića, pravilno držanje i povećanje pokretljivosti tijela kroz ciljane vježbe prilagođene svim dobnim skupinama. Program može uključivati:
              </p>

              <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl p-8 border border-teal-100 mb-8">
                <ul className="space-y-3 text-slate-700">
                  <li className="flex gap-3">
                    <span className="text-teal-600 font-bold">•</span>
                    <span><strong>Vježbe za kralježnicu i leđa</strong> – jačanje, stabilnost i bolja pokretljivost</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-teal-600 font-bold">•</span>
                    <span><strong>Vježbe za koljena i kukove</strong> – snaga, fleksibilnost i stabilnost</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-teal-600 font-bold">•</span>
                    <span><strong>Vježbe za vrat i ramena</strong> – povećanje pokretljivosti i oslobađanje napetosti</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-teal-600 font-bold">•</span>
                    <span><strong>Ostale vježbe</strong> – prema procjeni</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-slate-800 via-blue-900 to-cyan-900 rounded-2xl p-8 text-white mb-8">
                <p className="text-slate-200 mb-3">
                  <strong>Sve vježbe su individualno prilagođene</strong> – prema vašem početnom tjelesnom stanju, dobi, snazi i kondiciji
                </p>
                <p className="text-slate-200">
                  <strong>Mogućnost ONLINE vježbanja sa individualnim pristupom</strong> – u udobnosti vlastitog prostora
                </p>
              </div>

              <p className="text-lg text-slate-700 leading-relaxed mb-12">
                Program je idealan za sve koji žele poboljšati funkcionalnost tijela, smanjiti napetost mišića, povećati pokretljivost i stabilnost tijela, te održati vitalnost i energiju u svakodnevnom životu.
              </p>
            </div>
          </div>
        </section>

        <section ref={specialSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50/30">
          <div className="absolute inset-0 pointer-events-none">
            <div className={`absolute top-20 left-20 w-[500px] h-[500px] bg-gradient-to-br from-teal-200/30 via-cyan-100/20 to-transparent rounded-full blur-3xl transition-all duration-1500 ${specialSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.03]" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }} />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`text-center mb-16 transition-all duration-700 ${specialSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h2 className="text-4xl md:text-5xl font-black text-slate-800">
                Posebni{' '}
                <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">programi</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className={`bg-white rounded-2xl p-8 border border-slate-100 shadow-sm transition-all duration-500 ${specialSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                style={{ transitionDelay: '200ms' }}
              >
                <h3 className="text-2xl font-bold text-slate-800 mb-4">Program nakon završenog oporavka</h3>
                <p className="text-slate-700 leading-relaxed">
                  Program je namijenjen isključivo osobama koje su završile proces oporavka prema preporuci liječnika te nije zamjena za medicinsku ili fizikalnu terapiju.
                </p>
              </div>

              <div className={`bg-white rounded-2xl p-8 border border-slate-100 shadow-sm transition-all duration-500 ${specialSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                style={{ transitionDelay: '400ms' }}
              >
                <h3 className="text-2xl font-bold text-slate-800 mb-4">Program vježbi za starije osobe</h3>
                <p className="text-slate-700 leading-relaxed">
                  Namijenjen očuvanju mobilnosti, snage i ravnoteže. Ciljane vježbe poboljšavaju funkcionalnost tijela, jačaju ključne mišićne skupine, povećavaju fleksibilnost i smanjuju rizik od padova u svakodnevnom životu.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section ref={packageSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950">
          <div className="absolute inset-0 pointer-events-none">
            <div className={`absolute top-20 right-20 w-[500px] h-[500px] bg-gradient-to-bl from-blue-500/10 via-cyan-500/5 to-transparent rounded-full blur-3xl transition-all duration-1500 ${packageSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`bg-white/5 backdrop-blur-sm rounded-2xl p-10 border border-white/10 text-white transition-all duration-700 ${packageSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
              <h2 className="text-3xl font-bold mb-6">Paket "Moje zdravlje"</h2>
              <p className="text-lg text-slate-300 mb-4 leading-relaxed">
                Paket "Moje zdravlje" – energija i opuštanje u savršenoj ravnoteži
              </p>
              <p className="text-slate-300 mb-6 leading-relaxed">
                Želite se osjećati bolje, pokretljivije i opuštenije? Paket "Moje zdravlje" spaja korektivne vježbe i ciljane masaže – idealnu kombinaciju za jačanje tijela i oslobađanje od napetosti.
              </p>

              <div className="grid md:grid-cols-2 gap-4 mb-8">
                <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                  <p className="text-slate-300 mb-2">
                    <strong>Prilagođeno svima</strong> – paket je idealan i za početnike, bez obzira na razinu kondicije ili snage.
                  </p>
                </div>
                <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                  <p className="text-slate-300 mb-2">
                    <strong>Za zaposlene i zauzete</strong> – treninzi od 30 minuta omogućuju maksimalan učinak u kratkom vremenu.
                  </p>
                </div>
                <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                  <p className="text-slate-300 mb-2">
                    <strong>Ciljano jačanje mišića</strong> – povećava pokretljivost, vitalnost i funkcionalnu sposobnost tijela.
                  </p>
                </div>
                <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                  <p className="text-slate-300 mb-2">
                    <strong>Za potpuno opuštanje</strong> – ciljane masaže pomažu u smanjenju napetosti i poboljšanju pokretljivosti.
                  </p>
                </div>
              </div>

              <h3 className="text-2xl font-bold mb-6">Odaberite opciju koja vam najviše odgovara:</h3>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-blue-100 text-slate-800 rounded-xl p-6 border border-blue-200 shadow-xl">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                    <h4 className="text-xl font-bold">Mali paket – Idealno za početak</h4>
                  </div>
                  <ul className="space-y-2 text-slate-700">
                    <li>• 5 ciljano osmišljenih treninga (5×30 min)</li>
                    <li>• 2 opuštajuće masaže (2×30 min)</li>
                  </ul>
                </div>

                <div className="bg-blue-100 text-slate-800 rounded-xl p-6 border border-blue-200 shadow-xl">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                    <h4 className="text-xl font-bold">Veliki paket – Za brži napredak</h4>
                  </div>
                  <ul className="space-y-2 text-slate-700 mb-4">
                    <li>• 10 treninga (10×30 min) za jačanje i funkcionalnost</li>
                    <li>• 5 masaža (5×30 min) za oporavak i relaksaciju</li>
                  </ul>
                  <p className="text-slate-700 text-sm">
                    Bez obzira jeste li u dobroj formi ili tek gradite kondiciju – ovaj paket donosi ravnotežu vježbanja i opuštanja, a rezultate ćete osjetiti već nakon nekoliko dolazaka.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none" className="w-full h-20">
              <path d="M0,100 L0,0 C360,80 1080,80 1440,0 L1440,100 Z" fill="#f8fafc" />
            </svg>
          </div>
        </section>

        <section ref={whySection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50/30">
          <div className="absolute inset-0 pointer-events-none">
            <div className={`absolute top-20 right-20 w-[600px] h-[600px] bg-gradient-to-bl from-teal-200/40 via-cyan-100/30 to-transparent rounded-full blur-3xl transition-all duration-1500 ${whySection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.03]" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }} />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`text-center mb-16 transition-all duration-700 ${whySection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h2 className="text-4xl md:text-5xl font-black text-slate-800">
                Zašto odabrati program{' '}
                <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">Korektivne vježbe?</span>
              </h2>
            </div>

            <div className="space-y-3 mb-8">
              {[
                'Ciljane korektivne vježbe za jačanje mišića i pravilno držanje',
                'Stručno vođenje i individualno prilagođene vježbe svakom klijentu',
                'Povećanje pokretljivosti i fleksibilnosti',
                'Siguran pristup za sve dobne skupine, uključujući starije osobe',
                'Mogućnost kombinacije s Paketom "Moje zdravlje" za cjelovitu brigu o tijelu'
              ].map((item, index) => (
                <div key={index} className={`flex gap-3 bg-white rounded-2xl p-6 border border-slate-100 shadow-sm transition-all duration-500 ${whySection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <span className="text-teal-600 font-bold">✓</span>
                  <span className="text-slate-700">{item}</span>
                </div>
              ))}
            </div>

            <div className={`bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl p-8 border border-teal-100 transition-all duration-700 ${whySection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: '600ms' }}
            >
              <p className="text-slate-700">
                <strong>Napomena:</strong> Sve vježbe osmišljene su za opće unapređenje zdravlja i kondicije, a za specifične zdravstvene potrebe preporučujemo konzultacije sa medicinskim stručnjakom.
              </p>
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
                Ne tražite korektivne vježbe?
              </h2>
              <p className={`mx-auto max-w-2xl text-base md:text-lg text-slate-600 leading-relaxed transition-all duration-700 ${otherServicesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}style={{ transitionDelay: '100ms' }}>
                Pogledajte naše druge opcije
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
  {[
    {
      title: 'Vježbe za snagu i mobilnost',
      description: 'Snaga + pokretljivost za bolje performanse i lakše kretanje',
      link: '/vjezbe-snaga-mobilnost',
      image: '/trening1.webp'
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
