import { useState, useEffect, useRef } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import {  Heart, Flame, Dumbbell,  MapPin,CheckCircle, Zap, Hand,  Mail, Target,  Sparkles, ArrowRight, Droplets, Phone, Users, CalendarDays, Clock as ClockIcon, Gift } from 'lucide-react';
import GoogleReviews from '../components/GoogleReviews';
import BookingCalendar from '../components/BookingCalendar';
import ReviewsAndMap from '../components/ReviewsAndMap'
import { Link } from 'react-router-dom';

function useScrollAnimation(threshold = 0.2) {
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

export default function TretmaniTijelaPage() {
  const [isVisible, setIsVisible] = useState(false);
  const gridSection = useScrollAnimation(0.1);
  const infoSection = useScrollAnimation(0.1);
  const parafinSection = useScrollAnimation(0.1);
  const mapSection = useScrollAnimation(0.15);
  const bookingSection = useScrollAnimation(0.15);
  const otherServicesSection = useScrollAnimation(0.15);
  useEffect(() => {
    setIsVisible(true);
  }, []);

  const bodyTreatments = [
    {
      title: 'Anticelulitni program',
      image: 'https://images.pexels.com/photos/32069777/pexels-photo-32069777.jpeg?auto=compress&cs=tinysrgb&w=1200&',
      description: 'Intenzivan program usmjeren na poboljšanje izgleda kože na nogama, stražnjici i bokovima.'
    },
    {
      title: 'Parafin za ruke',
      image: 'https://images.pexels.com/photos/8219161/pexels-photo-8219161.jpeg?auto=compress&cs=tinysrgb&w=1200',
      description: 'Toplinski tretman koji pruža intenzivnu hidrataciju kože te osjećaj ugode i opuštenosti ruku'
    },
    {
      title: 'Masaža šaka i ruku',
      image: 'https://images.pexels.com/photos/161477/treatment-finger-keep-hand-161477.jpeg?auto=compress&cs=tinysrgb&w=1200',
      description: 'Tretman usmjeren na ublažavanje osjećaja napetosti i opuštanje šaka i ruku'
    },
    {
      title: 'Estetski paket',
      image: 'https://cdn.pixabay.com/photo/2014/12/13/18/27/woman-567021_1280.jpg?auto=compress&cs=tinysrgb&w=1200',
      description: 'Sveobuhvatni paket tretmana za cjelokupnu njegu i poboljšanje izgleda tijela'
    },
  ];

  return (
    <div className="min-h-screen bg-[#f0f7f7] overflow-hidden">
      <Navigation />
      <main className="pt-20">

        {/* HERO - two-column with floating image composition */}
        <section className="relative min-h-[90vh] flex items-center overflow-hidden">
         <div className="absolute inset-0 bg-gradient-to-br from-slate-500 via-blue-800 to-slate-700" />

          <div
            className="absolute inset-0 opacity-35"
            style={{
              backgroundImage: `url('https://images.pexels.com/photos/6629559/pexels-photo-6629559.jpeg?auto=compress&cs=tinysrgb&w=1920')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              
              filter: 'brightness(1.07) saturate(1.06) grayscale(60%)',
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-slate-800/45" />

          <div className={`absolute top-16 left-[5%] w-20 h-20 rounded-2xl border-2 border-blue-300/30 rotate-12 transition-all duration-[1500ms] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'}`} />
          <div className={`absolute bottom-32 left-[15%] w-4 h-4 bg-blue-400/40 rounded-full transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`} />
          <div className={`absolute top-[30%] right-[8%] w-6 h-6 bg-cyan-300/30 rounded-full transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`} />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <div className={`flex items-center gap-3 mb-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: '200ms' }}
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/25">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-cyan-300 font-semibold text-lg tracking-wide">EsteFit</span>
                </div>

                <h1 className={`text-5xl md:text-6xl lg:text-7xl font-black leading-[0.95] mb-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}
                  style={{ transitionDelay: '400ms' }}
                >
                  <span className="text-white">Tretmani </span>
                  <span className="bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent">tijela</span>
                </h1>

                <h2 className={`text-2xl md:text-3xl font-bold text-blue-100 mb-5 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: '600ms' }}
                >
                  Tvoja dnevna doza zdravlja i ljepote
                </h2>

                <p className={`text-lg text-blue-200 leading-relaxed max-w-xl mb-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: '700ms' }}
                >
                  Vaš partner za bolje zdravlje i ljepši izgled. Profesionalni tretmani tijela koji će vam pomoći postići željene rezultate uz stručno vodstvo i podršku.
                </p>
              <div className={`flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: '800ms' }}
                >
                  <a
                    href="tel:+385923817208"
                    className="inline-flex items-center gap-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg shadow-cyan-500/30 hover:shadow-xl hover:shadow-cyan-500/40 hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <Phone size={20} />
                    Rezerviraj termin
                  </a>
                  <a
                    href="tel:+385923817208"
                    className="flex items-center gap-2 text-cyan-300 font-semibold hover:text-cyan-200 transition-colors duration-300"
                  >
                    <Phone size={18} />
                    092 3817 208
                  </a>
                </div>
                <div className={`text-xs font-semibold tracking-[0.3em] uppercase text-cyan-300/70 transition-all duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
                  style={{ transitionDelay: '900ms' }}
                >
                  Vrhunska njega tijela za zdravlje i dobrobit
                </div>
              </div>

              <div className={`relative transition-all duration-[1200ms] ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}
                style={{ transitionDelay: '500ms' }}
              >
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-br from-teal-200/40 to-cyan-200/40 rounded-[2rem] blur-2xl" />
                  <div className="relative rounded-[1.5rem] overflow-hidden shadow-2xl shadow-teal-900/15 border-2 border-white/60">
                    <img
                      src="/tijelo.webp?auto=compress&cs=tinysrgb&w=1920"
                      alt=""
                      className="w-full h-[420px] object-cover"
                    />
                  </div>

                  <div className={`absolute -top-6 -left-6 w-28 h-28 rounded-2xl overflow-hidden shadow-xl border-4 border-white transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0 rotate-0' : 'opacity-0 -translate-y-4 -rotate-6'}`}
                    style={{ transitionDelay: '900ms' }}
                  >
                    <img
                      src="https://images.pexels.com/photos/3865796/pexels-photo-3865796.jpeg?auto=compress&cs=tinysrgb&w=400"
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className={`absolute -bottom-4 -right-4 w-32 h-32 rounded-2xl overflow-hidden shadow-xl border-4 border-white transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0 rotate-0' : 'opacity-0 translate-y-4 rotate-6'}`}
                    style={{ transitionDelay: '1000ms' }}
                  >
                    <img
                      src="https://images.pexels.com/photos/6629559/pexels-photo-6629559.jpeg?auto=compress&cs=tinysrgb&w=400"
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 lg:left-auto lg:translate-x-0 lg:-left-10 bg-white/95 backdrop-blur-md rounded-2xl px-5 py-3 shadow-xl border border-blue-100 flex items-center gap-3 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                    style={{ transitionDelay: '1100ms' }}
                  >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                      <Heart className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-lg font-black text-slate-800">25+</div>
                      <div className="text-xs text-slate-500 font-medium">godina iskustva</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none" className="w-full h-16">
              <path d="M0,80 L0,30 Q360,80 720,30 Q1080,-20 1440,30 L1440,80 Z" fill="white" />
            </svg>
          </div>
        </section>

        {/* TREATMENT GRID */}
        <section ref={gridSection.ref} className="relative py-28 bg-white overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-white via-[#f5fafa] to-white" />
          <div className="absolute inset-0 pointer-events-none">
            <div className={`absolute top-10 right-20 w-[400px] h-[400px] bg-gradient-to-br from-teal-100/40 to-cyan-100/30 rounded-full blur-3xl transition-all duration-[1500ms] ${gridSection.isVisible ? 'opacity-100' : 'opacity-0'}`} />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`text-center mb-16 transition-all duration-700 ${gridSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-800 mb-5">
                Odaberite tretman prema <span className="bg-gradient-to-r from-teal-600 to-cyan-500 bg-clip-text text-transparent">svojim potrebama</span>
              </h2>
              <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                Svaki tretman je pažljivo osmišljen kako bi vam pružio optimalnu njegu i vidljive rezultate
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-7 max-w-5xl mx-auto">
              {bodyTreatments.map((treatment, index) => (
                <div
                  key={index}
                  className={`relative overflow-hidden rounded-[1.25rem] h-[340px] shadow-lg shadow-slate-900/10 ${gridSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}
                  style={{ transitionDelay: `${index * 100 + 150}ms`, transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)' }}
                >
                  <img
                    src={treatment.image}
                    alt={treatment.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-7">
                    <h3 className="text-2xl font-bold text-white mb-2">{treatment.title}</h3>
                    <p className="text-slate-300 text-sm leading-relaxed">{treatment.description}</p>
                  </div>
                </div>
              ))}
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
                                            <BookingCalendar serviceType="anticelulitna-masaza" serviceName="Tretmani tijela" />
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                
                                  <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-slate-50" />
                                </section>

        {/* ANTICELULITNI PROGRAM - two-column with floating image */}
        <section ref={infoSection.ref} className="relative py-28 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#edf7f7] via-[#f5fbfb] to-white" />
          <div className="absolute inset-0 opacity-[0.025]" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #0d9488 1px, transparent 0)',
            backgroundSize: '32px 32px'
          }} />
          <div className="absolute top-20 right-20 w-[500px] h-[500px] bg-gradient-to-br from-teal-200/25 to-cyan-200/20 rounded-full blur-3xl" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`text-center mb-20 transition-all duration-700 ${infoSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="inline-flex items-center gap-2 bg-teal-50 border border-teal-200/60 rounded-full px-5 py-2 mb-6">
                <Sparkles className="w-4 h-4 text-teal-500" />
                <span className="text-sm font-semibold text-teal-700">Informacije o programu</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-800">
                Informacije o programu
              </h2>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-24">
              <div className={`relative transition-all duration-1000 ${infoSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}
                style={{ transitionDelay: '200ms' }}
              >
                <div className="absolute -inset-6 bg-gradient-to-br from-teal-100/50 to-cyan-100/40 rounded-[2.5rem] blur-xl" />
                <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-teal-900/15 border-2 border-white/80">
                  <img
                    src="/celulit.webp"
                    alt=""
                    className="w-full h-[480px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-teal-900/30 via-transparent to-transparent" />
                </div>

                <div className={`absolute -bottom-6 -right-6 bg-white rounded-2xl p-4 shadow-xl border border-teal-100 transition-all duration-700 ${infoSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                  style={{ transitionDelay: '700ms' }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-medium">Program</div>
                      <div className="text-sm font-bold text-slate-800">Anticelulitni</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`transition-all duration-1000 ${infoSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}
                style={{ transitionDelay: '300ms' }}
              >
                <h3 className="text-3xl md:text-4xl font-black text-slate-800 mb-2">
                  Anticelulitni <span className="bg-gradient-to-r from-teal-600 to-cyan-500 bg-clip-text text-transparent">program</span>
                </h3>

                <div className="w-16 h-1 bg-gradient-to-r from-teal-500 to-cyan-400 rounded-full mb-6" />

                <p className="text-slate-600 leading-relaxed mb-8 text-[17px]">
                  Anticelulitni program je sveobuhvatni estetski paket koji kombinira masažu, vježbanje i presoterapiju/aparaturnu limfnu drenažu. Ovaj program može pridonijeti oblikovanju tijela, poboljšanju tonusa te ujednačenijem izgledu kože.
                </p>

                <div className="space-y-6 mb-8">
                  <div className="bg-white rounded-2xl p-6 shadow-lg shadow-slate-900/5 border border-slate-100/80">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center shadow-lg shadow-teal-500/20">
                        <Zap className="w-5 h-5 text-white" />
                      </div>
                      <h4 className="text-lg font-bold text-slate-800">Kako program djeluje</h4>
                    </div>
                    <ul className="space-y-3">
                      {[
                        'Poboljšava cirkulaciju i smanjuje zadržavanje tekućine',
                        'Stimulira eliminaciju toksina iz tijela',
                        'Povećava tonus i elastičnost kože kroz anticelulitne masaže',
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-teal-500 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-600 text-[15px]">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-white rounded-2xl p-6 shadow-lg shadow-slate-900/5 border border-slate-100/80">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                        <Dumbbell className="w-5 h-5 text-white" />
                      </div>
                      <h4 className="text-lg font-bold text-slate-800">Prednosti vježbanja</h4>
                    </div>
                    <ul className="space-y-3">
                      {[
                        'Potiče sagorijevanje masti i učvršćivanje mišića',
                        'Smanjuje vidljivost celulita kroz ciljane vježbe snage',
                        'Aktivira mišiće na problematičnim područjima (bedrima i stražnjici)',
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-cyan-500 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-600 text-[15px]">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="relative p-6 bg-gradient-to-r from-teal-600 to-cyan-600 rounded-2xl overflow-hidden shadow-xl shadow-teal-600/20">
                  <div className="absolute inset-0 opacity-10" style={{
                    backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                    backgroundSize: '20px 20px'
                  }} />
                  <p className="relative text-white font-semibold text-[17px] leading-relaxed">
                    Redovita kombinacija masaže, vježbanja i presoterapije/aparaturne limfne drenaže omogućuje učinkovitije smanjenje celulita, dok istovremeno poboljšava opću kondiciju i zdravlje.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PARAFINSKA KUPKA & MASAZA - dark blue section */}
        <section ref={parafinSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-[#1e3a5f] via-[#1e40af] to-[#1e3a8a]">
          <div className="absolute inset-0 opacity-[0.04]" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '28px 28px'
          }} />
          <div className="absolute top-0 left-0 right-0">
            <svg viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none" className="w-full h-16">
              <path d="M0,0 L0,50 Q360,0 720,50 Q1080,100 1440,50 L1440,0 Z" fill="#edf7f7" />
            </svg>
          </div>

          <div className={`absolute top-32 left-12 w-24 h-24 rounded-2xl border-2 border-blue-400/20 rotate-12 transition-all duration-[1500ms] ${parafinSection.isVisible ? 'opacity-100' : 'opacity-0'}`} />
          <div className={`absolute bottom-24 right-16 w-4 h-4 bg-blue-400/30 rounded-full transition-all duration-1000 ${parafinSection.isVisible ? 'opacity-100' : 'opacity-0'}`} />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
              <div className={`transition-all duration-1000 ${parafinSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                style={{ transitionDelay: '100ms' }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400/20 to-cyan-400/20 border border-blue-400/30 flex items-center justify-center">
                    <Droplets className="w-6 h-6 text-blue-300" />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-black text-white">Parafinska <span className="text-blue-300">kupka</span></h3>
                </div>

                <p className="text-slate-300 leading-relaxed mb-8 text-[17px]">
                  Parafinska kupka je toplinski tretman namijenjen intenzivnoj hidrataciji kože ruku te pružanju osjećaja ugode i opuštenosti. Posebno je cijenjena zbog svog učinka omekšavanja kože i ugodne
                  topline koja doprinosi općem osjećaju relaksacije ruku.
                </p>

                <div className="space-y-5">
                  <div className="bg-white/[0.07] backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400/20 to-orange-400/20 border border-amber-400/30 flex items-center justify-center">
                        <Flame className="w-5 h-5 text-amber-400" />
                      </div>
                      <h4 className="font-bold text-white text-lg">Termoterapijski učinak</h4>
                    </div>
                    <p className="text-slate-300 text-[15px] leading-relaxed">
                      Toplina parafinske kupke stvara ugodan, opuštajući osjećaj u području ruku, šaka i zglobova te pridonosi osjećaju lakoće i rasterećenja nakon svakodnevnih napora.
                    </p>
                  </div>

                  <div className="bg-white/[0.07] backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400/20 to-cyan-400/20 border border-blue-400/30 flex items-center justify-center">
                        <Hand className="w-5 h-5 text-blue-300" />
                      </div>
                      <h4 className="font-bold text-white text-lg">Estetska prednost</h4>
                    </div>
                    <p className="text-slate-300 text-[15px] leading-relaxed">
                      Parafinski vosak stvara sloj koji zadržava vlagu u koži, čineći je mekom, glatkom i hidriranom, što je idealno za osobe sa suhom i ispucalom kožom ruku.
                    </p>
                  </div>
                </div>
              </div>

              <div className={`transition-all duration-1000 ${parafinSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                style={{ transitionDelay: '250ms' }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400/20 to-cyan-400/20 border border-blue-400/30 flex items-center justify-center">
                    <Target className="w-6 h-6 text-blue-300" />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-black text-white">Masaža šaka <span className="text-cyan-300">i ruku</span></h3>
                </div>

                <p className="text-slate-300 leading-relaxed mb-8 text-[17px]">
                  Masaža šaka i ruku je profesionalna ručna masažna tehnika usmjerena na opuštanje mišića i stvaranje osjećaja rasterećenja u području šaka i ruku. Tretman se provodi s ciljem povećanja osjećaja ugode i
                  opuštenosti, posebno kod osoba koje svakodnevno koriste ruke u radu ili imaju osjećaj napetosti u tom području.
                </p>

                <div className="space-y-5 mb-8">
                  <div className="bg-white/[0.07] backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400/20 to-cyan-400/20 border border-blue-400/30 flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-blue-300" />
                      </div>
                      <h4 className="font-bold text-white text-lg">Benefiti</h4>
                    </div>
                    <ul className="space-y-3 text-[15px] text-slate-300">
                      <li className="flex items-start gap-3">
                        <span className="w-2 h-2 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                        Smanjenje osjećaja napetosti u šakama i rukama
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="w-2 h-2 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                        Ugodan osjećaj opuštenosti i rasterećenja
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="w-2 h-2 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                        Osjećaj lakoće i opuštenosti u području zglobova šaka
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="w-2 h-2 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                        Opći osjećaj ugode nakon tretmana
                      </li>
                    </ul>
                  </div>

                  <div className="bg-white/[0.07] backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400/20 to-cyan-400/20 border border-blue-400/30 flex items-center justify-center">
                        <Users className="w-5 h-5 text-blue-300" />
                      </div>
                      <h4 className="font-bold text-white text-lg">Namijenjena za</h4>
                    </div>
                    <ul className="space-y-3 text-[15px] text-slate-300">
                      <li className="flex items-start gap-3">
                        <span className="w-2 h-2 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                        Sve dobne skupine
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="w-2 h-2 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                        Osobe koje rade za računalom
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="w-2 h-2 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                        Profesije s ponavljajućim pokretima i pojačanim radom šaka i ruku
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="w-2 h-2 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                        Osobe pod stresom i starije životne dobi
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Savrsena kombinacija banner */}
            <div className={`mt-16 transition-all duration-700 ${parafinSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: '500ms' }}
            >
              <div className="relative bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-sm rounded-3xl p-8 md:p-10 border border-blue-400/30 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400" />
                <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/30">
                    <Heart className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">Savršena kombinacija</h4>
                    <p className="text-blue-100 text-lg leading-relaxed">
                      Parafinska kupka i masaža ruku i šaka zajedno stvaraju cjelovit tretman usmjeren na opuštanje i ugodan osjećaj rasterećenja ruku.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none" className="w-full h-16">
              <path d="M0,80 L0,30 Q360,80 720,30 Q1080,-20 1440,30 L1440,80 Z" fill="#f0f7f7" />
            </svg>
          </div>
        </section>

        <section className="py-20 bg-[#f0f7f7]">
          <div className="px-4 sm:px-6 lg:px-8">
            <GoogleReviews />
          </div>
        </section>

        {/* MAP SECTION */}
        <section>
          <ReviewsAndMap/>
        </section>
        
          <section ref={otherServicesSection.ref} className="relative pt-32 pb-24 overflow-hidden bg-white">
  <div
    className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-teal-100/50 to-transparent rounded-full blur-3xl transition-all duration-1000 ${
      otherServicesSection.isVisible ? 'opacity-100' : 'opacity-0'
    }`}
  />

  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div
      className={`text-center mb-12 transition-all duration-700 ${
        otherServicesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-12'
      }`}
    >
      <h2
        className={`text-3xl md:text-4xl font-black text-slate-800 mb-4 transition-all duration-700 ${
          otherServicesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        Ne zanimaju vas tretmani tijela?
      </h2>

      {/* FIXED: proper text color class */}
      <p
        className={`font-medium text-slate-600 transition-all duration-700 ${
          otherServicesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        Probaj tretmane lica
      </p>
    </div>

    {/* FIXED: center single card */}
    <div className="flex justify-center">
      <div className="w-full max-w-xl">
        {[
          {
            title: 'Tretmani lica',
            description: 'Njega, regeneracija i svjež izgled uz stručno odabrane tretmane',
            link: '/tretmani-tijela',
            image: 'https://images.pexels.com/photos/5659014/pexels-photo-5659014.jpeg',
          },
        ].map((service, index) => (
          <Link
            key={index}
            to={service.link}
            className={`group relative block transition-all duration-700 ${
              otherServicesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
            }`}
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
                <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-teal-600 transition-colors">
                  {service.title}
                </h3>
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
    </div>

    <div
      className={`mt-12 text-center transition-all duration-700 ${
        otherServicesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: '600ms' }}
    >
      <Link
        to="/lice-i-tijelo"
        className="group inline-flex items-center gap-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-bold text-lg py-4 px-8 rounded-xl transition-all duration-500 shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 hover:scale-105"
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
