import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { Heart, Award, CheckCircle, Shield, Moon, Sparkles, ArrowRight, Brain, Phone, Users, CalendarDays, Clock as ClockIcon, Gift } from 'lucide-react';
import ReviewsAndMap from '../components/ReviewsAndMap';
import { useState, useEffect, useRef } from 'react';
import ConsultationModal from '../components/ConsultationModal';
import GoogleReviews from '../components/GoogleReviews';
import BookingCalendar from '../components/BookingCalendar';
import { Link } from 'react-router-dom';

function useScrollAnimation(threshold = 0.3) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}

export default function OpustajucaMasazaPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const forYouSection = useScrollAnimation(0.15);
  const howItHelpsSection = useScrollAnimation(0.15);
  const whyEsteFitSection = useScrollAnimation(0.15);
  const otherServicesSection = useScrollAnimation(0.15);
  const bookingSection = useScrollAnimation(0.15);
  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 overflow-hidden">
      <ConsultationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <Navigation />
      <main className="pt-20">
        <section className="relative min-h-[70vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-500 via-blue-800 to-slate-700" />

          <div
            className="absolute inset-0 opacity-35"
            style={{
              backgroundImage: `url('https://images.pexels.com/photos/6629555/pexels-photo-6629555.jpeg')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              
              filter: 'brightness(1.07) saturate(1.06) grayscale(60%)',
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-slate-800/45" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
            <div className="max-w-3xl">
              <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
                <h1 className={`text-5xl md:text-6xl lg:text-7xl font-black mb-8 leading-[1.05] transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: '300ms' }}
                >
                  <span className="text-white">Opuštajuća masaža </span>
                  <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">prilagođena tvom tijelu</span>
                </h1>

                <p className={`text-xl md:text-2xl text-slate-300 leading-relaxed mb-10 max-w-xl transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: '400ms' }}
                >
                  Profesionalan, nježan tretman koji smiruje živčani sustav, opušta mišiće i vraća osjećaj unutarnjeg mira.
                </p>

                <div className={`flex flex-col sm:flex-row gap-4 mb-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: '500ms' }}
                >
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="inline-flex items-center justify-center bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-bold py-5 px-10 rounded-2xl transition-all duration-500 shadow-2xl shadow-teal-500/30 hover:shadow-teal-500/50 hover:scale-105 text-lg"
                  >
                    Rezerviraj termin
                  </button>
                  <a
                    href="tel:+385923817208"
                    className="inline-flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold py-5 px-8 rounded-2xl transition-all duration-300 border border-white/20 hover:border-white/40 text-lg"
                  >
                    <Phone size={20} className="text-teal-400" />
                    Nazovi nas
                  </a>
                </div>

                <div className={`bg-white/10 backdrop-blur-sm border-l-4 border-teal-400 rounded-r-lg p-4 mb-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: '600ms' }}
                >
                  <p className="text-white font-semibold text-base mb-1">
                    Prvi dolazak uključuje GRATIS 30-min limfnu drenažu
                  </p>
                  <p className="text-slate-300 text-sm">
                    Bez obveze. Bez paketa. Samo prvi korak prema opuštanju.
                  </p>
                </div>

                <div className={`flex flex-wrap items-center gap-6 text-slate-400 text-sm transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: '700ms' }}
                >
                  <div className="flex items-center gap-2">
                    <Award size={18} className="text-teal-400" />
                    <span>25+ godina iskustva</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Shield size={18} className="text-teal-400" />
                    <span>Certificirani terapeuti</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={18} className="text-teal-400" />
                    <span>Povjerenje klijenata u Zagrebu</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none" className="w-full h-20">
              <path d="M0,100 L0,50 C480,100 960,0 1440,50 L1440,100 Z" fill="#f8fafc" />
            </svg>
          </div>
        </section>

        <section ref={forYouSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50/30">
          <div className="absolute inset-0 pointer-events-none">
            <div className={`absolute top-20 right-20 w-[500px] h-[500px] bg-gradient-to-bl from-teal-200/40 via-cyan-100/30 to-transparent rounded-full blur-3xl transition-all duration-[1500ms] ${forYouSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
            <div className={`absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-gradient-to-tr from-blue-200/30 via-cyan-100/20 to-transparent rounded-full blur-3xl transition-all duration-[1500ms] delay-300 ${forYouSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.03]" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }} />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <div className={`text-center mb-10 transition-all duration-700 ${forYouSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-12'}`}>
                <h2 className={`text-4xl md:text-5xl font-black text-slate-800 mb-6 transition-all duration-700 ${forYouSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: '100ms' }}
                >
                  Je li opuštajuća masaža{' '}
                  <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">za vas?</span>
                </h2>
                <p className={`text-lg text-slate-600 mb-8 transition-all duration-700 ${forYouSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: '200ms' }}
                >
                  Ovaj tretman posebno je prikladan ako:
                </p>
              </div>

              <div className="space-y-4">
                {[
                  'Ste pod stalnim mentalnim ili fizičkim stresom',
                  'Imate problema sa snom, tjeskobom ili kroničnim umorom',
                  'Osjećate napetost u vratu, ramenima ili leđima',
                  'Želite nježan, ali učinkovit tretman bez agresivnih tehnika'
                ].map((text, index) => (
                  <div
                    key={index}
                    className={`flex items-start gap-4 bg-white rounded-xl p-5 border border-slate-100 shadow-sm transition-all duration-700 ${forYouSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                    style={{ transitionDelay: `${300 + index * 100}ms` }}
                  >
                    <CheckCircle size={24} className="text-teal-600 flex-shrink-0 mt-0.5" />
                    <p className="text-slate-700 text-lg font-semibold">{text}</p>
                  </div>
                ))}
              </div>

              <p className={`text-center text-slate-600 mt-8 font-medium transition-all duration-700 ${forYouSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '700ms' }}
              >
                Ako se prepoznajete u barem jednoj kategoriji – ovaj tretman je za vas.
              </p>
              <div className={`mt-8 text-center transition-all duration-700 ${forYouSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '800ms' }}
              >
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-center justify-center bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-bold py-4 px-8 rounded-xl transition-all duration-500 shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 hover:scale-105 text-lg"
                >
                  Rezerviraj termin
                </button>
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
                            <BookingCalendar serviceType="anticelulitna-masaza" serviceName="Opuštajuća masaža" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                
                  <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-slate-50" />
                </section>
        

        <section ref={howItHelpsSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950">
          <div className="absolute inset-0 pointer-events-none">
            <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 1440 800">
              <path
                d="M-100,200 Q200,100 400,250 T800,200 T1200,280 T1600,180"
                fill="none"
                stroke="rgba(59, 130, 246, 0.15)"
                strokeWidth="2"
                className={`transition-all duration-[1500ms] ${howItHelpsSection.isVisible ? 'opacity-100' : 'opacity-0'}`}
              />
              <path
                d="M-50,400 Q250,320 500,420 T950,360 T1400,440 T1800,340"
                fill="none"
                stroke="rgba(96, 165, 250, 0.1)"
                strokeWidth="2"
                className={`transition-all duration-[1500ms] delay-300 ${howItHelpsSection.isVisible ? 'opacity-100' : 'opacity-0'}`}
              />
            </svg>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className={`text-4xl md:text-5xl font-black text-white mb-12 text-center transition-all duration-700 ${howItHelpsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-12'}`}>
              Kako opuštajuća masaža{' '}
              <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">pomaže</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {[
                { icon: Brain, text: 'Ublažava stres i mentalnu napetost' },
                { icon: Heart, text: 'Opušta mišiće i smanjuje bol' },
                { icon: Moon, text: 'Poboljšava kvalitetu sna' },
                { icon: Sparkles, text: 'Vraća ravnotežu živčanog sustava' }
              ].map((item, index) => (
                <div
                  key={index}
                  className={`bg-white/5 backdrop-blur-sm rounded-2xl p-7 border border-white/10 flex items-start gap-5 transition-all duration-700 ${howItHelpsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                  style={{ transitionDelay: `${200 + index * 150}ms` }}
                >
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
                    <item.icon size={26} className="text-white" />
                  </div>
                  <p className="text-white text-lg font-medium">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none" className="w-full h-20">
              <path d="M0,100 L0,0 C360,80 1080,80 1440,0 L1440,100 Z" fill="#f8fafc" />
            </svg>
          </div>
        </section>

        <section ref={whyEsteFitSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50/30">
          <div className="absolute inset-0 pointer-events-none">
            <div className={`absolute top-20 left-20 w-[400px] h-[400px] bg-gradient-to-br from-teal-200/30 via-cyan-100/20 to-transparent rounded-full blur-3xl transition-all duration-[1500ms] ${whyEsteFitSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
            <div className={`absolute bottom-20 right-20 w-[350px] h-[350px] bg-gradient-to-tl from-blue-200/30 via-cyan-100/20 to-transparent rounded-full blur-3xl transition-all duration-[1500ms] delay-300 ${whyEsteFitSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.03]" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }} />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <div className={`text-center mb-16 transition-all duration-700 ${whyEsteFitSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-12'}`}>
                <h2 className={`text-4xl md:text-5xl font-black text-slate-800 mb-4 leading-tight transition-all duration-700 ${whyEsteFitSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: '200ms' }}
                >
                  Zašto EsteFit nije klasična{' '}
                  <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">opuštajuća masaža</span>
                </h2>
                <p className={`text-xl text-slate-600 transition-all duration-700 ${whyEsteFitSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: '300ms' }}
                >
                  Kod nas opuštanje nije slučajno — ono je rezultat pravilnog personaliziranog pristupa.
                </p>
              </div>

              <h3 className={`text-2xl font-bold text-slate-800 mb-8 text-center transition-all duration-700 ${whyEsteFitSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '400ms' }}
              >
                Kako to izgleda u praksi:
              </h3>

              <div className="grid md:grid-cols-3 gap-6 mb-12">
                {[
                  {
                    num: '1',
                    title: 'Kratka procjena prije tretmana',
                    desc: 'Razgovorom i opažanjem otkrivamo gdje se napetost stvarno nakuplja.'
                  },
                  {
                    num: '2',
                    title: 'Prilagodba pristupa',
                    desc: 'Tretman se prilagođava vama — bez agresivnih tehnika i forsiranja.'
                  },
                  {
                    num: '3',
                    title: 'Smirivanje živčanog sustava',
                    desc: 'Cilj nije samo opustiti mišiće, već smanjiti unutarnju napetost i mentalni umor.'
                  }
                ].map((step, index) => (
                  <div
                    key={index}
                    className={`bg-white rounded-xl p-6 border border-slate-100 shadow-sm transition-all duration-700 ${whyEsteFitSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                    style={{ transitionDelay: `${500 + index * 150}ms` }}
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-lg flex items-center justify-center mb-4 shadow-lg">
                      <span className="text-white font-bold text-2xl">{step.num}</span>
                    </div>
                    <h4 className="font-bold text-slate-800 mb-3 text-lg">{step.title}</h4>
                    <p className="text-slate-700 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>

              <p className={`text-center text-lg text-slate-700 transition-all duration-700 ${whyEsteFitSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '900ms' }}
              >
                Upravo zato mnogi klijenti osjećaju olakšanje već nakon prvog dolaska.
              </p>
            </div>
          </div>
        </section>

        <section className="relative py-20 overflow-hidden bg-white">
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <GoogleReviews />
          </div>
        </section>

        <ReviewsAndMap/>
        <section ref={otherServicesSection.ref} className="relative pt-32 pb-24 overflow-hidden bg-white">
          <div className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-teal-100/50 to-transparent rounded-full blur-3xl transition-all duration-1000 ${otherServicesSection.isVisible ? 'opacity-100' : 'opacity-0'}`} />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`text-center mb-12 transition-all duration-700 ${otherServicesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-12'}`}>
              <h2 className={`text-3xl md:text-4xl font-black text-slate-800 mb-4 transition-all duration-700 ${otherServicesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                Ne tražite opuštajuću masažu?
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
                  title: 'Masaža leđa',
                  image: 'https://cdn.pixabay.com/photo/2014/12/13/18/27/woman-567021_1280.jpg?auto=compress&cs=tinysrgb&w=1000',
                  link: '/masaza/masaza-leda',
                  description: 'Usmjerena na opuštanje napetih mišića leđa, vrata i ramena te osjećaj veće pokretljivosti',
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
