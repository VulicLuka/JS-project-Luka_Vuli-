import { useState, useEffect, useRef } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import ReviewsAndMap from '../components/ReviewsAndMap';
import GoogleReviews from '../components/GoogleReviews';
import BookingCalendar from '../components/BookingCalendar';
import {  Heart, Award,Shield, HeartPulse, Move, Feather, TrendingUp, Zap, Target, ArrowRight, Phone, CalendarDays, Clock as ClockIcon, Gift } from 'lucide-react';
import { Link } from 'react-router-dom';

function useScrollAnimation(threshold = 0.3) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}

export default function SportskaMasazaPage() {
  const [isVisible, setIsVisible] = useState(false);
  const contentSection = useScrollAnimation(0.15);
  const benefitCardsSection = useScrollAnimation(0.15);
  const highlightSection = useScrollAnimation(0.15);
  const benefitsListSection = useScrollAnimation(0.15);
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
              backgroundImage: `url('/sportska.webp')`,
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
                <span className="text-white">Sportska </span>
                <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">masaža</span>
              </h1>

              <p className={`text-xl md:text-2xl text-slate-300 leading-relaxed mb-10 max-w-xl transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '400ms' }}
              >
                Stručna masaža za sportaše i aktivne osobe – olakšanje za umorne mišiće, bolne zglobove i prenapregnuto tijelo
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
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.03]" style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)',
              backgroundSize: '40px 40px'
            }} />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`mb-16 transition-all duration-700 ${contentSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h2 className={`text-4xl md:text-5xl font-black text-slate-800 mb-8 leading-tight transition-all duration-700 ${contentSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '200ms' }}
              >
                Sportska masaža – <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">obnovi snagu, ubrzaj oporavak</span> i idi korak dalje
              </h2>

              <div className={`prose prose-lg max-w-none text-slate-700 space-y-6 transition-all duration-700 ${contentSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '300ms' }}
              >
                <p className="leading-relaxed">
                  Tvoje tijelo daje maksimum. Svaki trening, svaka utrka, svako ponavljanje ostavlja trag – u mišićima, tetivama, zglobovima. Bez pravilne njege, čak i najjači organizam gubi energiju, fokus i sposobnost brzog oporavka. Zato je sportska masaža neizostavan dio svakog ozbiljnog pristupa treniranju – bilo da si profesionalac ili rekreativac.
                </p>

                <p className="leading-relaxed">
                 Sportska masaža kod nas nije samo snažan pritisak – to je ciljana, profesionalna masaža usmjerena na napete mišiće, mišićne disbalanse i
                  područja povećanog opterećenja, koja tijelu pomaže da se lakše opusti i regenerira.
                  Koristimo tehnike dubinske masaže kako bismo potaknuli cirkulaciju, poboljšali fleksibilnost i skratili vrijeme regeneracije.
                </p>
              </div>
            </div>

            <div className={`bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl p-8 border border-teal-100 my-8 transition-all duration-700 ${contentSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '400ms' }}
            >
              <h3 className="text-2xl font-bold text-slate-800 mb-6">Za koga je sportska masaža?</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-teal-600 font-bold text-xl">•</span>
                  <span>za profesionalne i rekreativne sportaše</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal-600 font-bold text-xl">•</span>
                  <span>za osobe koje treniraju učestalo ili intenzivno</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal-600 font-bold text-xl">•</span>
                  <span>za one koji osjećaju mišićnu bol, umor ili ograničen opseg pokreta</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal-600 font-bold text-xl">•</span>
                  <span>za sve koji žele spriječiti ozljede i poboljšati funkcionalnost</span>
                </li>
              </ul>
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
                                    <BookingCalendar serviceType="anticelulitna-masaza" serviceName="Sportska masaža" />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        
                          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-slate-50" />
                        </section>

        <section ref={benefitCardsSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '4s' }} />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '5s', animationDelay: '1s' }} />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`text-center mb-16 transition-all duration-700 ${benefitCardsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className={`bg-white/5 backdrop-blur-sm rounded-2xl p-7 border border-white/10 transition-all duration-700 ${benefitCardsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '100ms' }}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
                    <Zap size={24} className="text-white" />
                  </div>
                  <h4 className="leading-relaxed text-white font-medium">razgradnja mliječne kiseline</h4>
                </div>
              </div>
              <div className={`bg-white/5 backdrop-blur-sm rounded-2xl p-7 border border-white/10 transition-all duration-700 ${benefitCardsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '200ms' }}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
                    <Shield size={24} className="text-white" />
                  </div>
                  <h4 className="leading-relaxed text-white font-medium">ekstremiteti bez grčeva</h4>
                </div>
              </div>
              <div className={`bg-white/5 backdrop-blur-sm rounded-2xl p-7 border border-white/10 transition-all duration-700 ${benefitCardsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '300ms' }}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
                    <HeartPulse size={24} className="text-white" />
                  </div>
                  <h4 className="leading-relaxed text-white font-medium">smanjena bolnost mišića</h4>
                </div>
              </div>
              <div className={`bg-white/5 backdrop-blur-sm rounded-2xl p-7 border border-white/10 transition-all duration-700 ${benefitCardsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '400ms' }}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
                    <Move size={24} className="text-white" />
                  </div>
                  <h4 className="leading-relaxed text-white font-medium">elastičniji i fleksibilniji mišići</h4>
                </div>
              </div>
              <div className={`bg-white/5 backdrop-blur-sm rounded-2xl p-7 border border-white/10 transition-all duration-700 ${benefitCardsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '500ms' }}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
                    <Feather size={24} className="text-white" />
                  </div>
                  <h4 className="leading-relaxed text-white font-medium">opuštenost mišića bez napetosti</h4>
                </div>
              </div>
              <div className={`bg-white/5 backdrop-blur-sm rounded-2xl p-7 border border-white/10 transition-all duration-700 ${benefitCardsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '600ms' }}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
                    <TrendingUp size={24} className="text-white" />
                  </div>
                  <h4 className="leading-relaxed text-white font-medium">povećana produktivnost</h4>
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

        <section ref={highlightSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50/30">
          <div className="absolute inset-0 pointer-events-none">
            <div className={`absolute top-20 right-20 w-[600px] h-[600px] bg-gradient-to-bl from-teal-200/40 via-cyan-100/30 to-transparent rounded-full blur-3xl transition-all duration-1500 ${highlightSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.03]" style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)',
              backgroundSize: '40px 40px'
            }} />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`bg-gradient-to-br from-slate-800 via-blue-900 to-cyan-900 rounded-2xl p-8 text-white my-8 transition-all duration-700 ${highlightSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '100ms' }}
            >
              <h3 className="text-2xl font-bold mb-4">Zašto baš mi?</h3>
              <p className="leading-relaxed mb-4">
                Jer razumijemo tvoje tijelo iznutra. Ne radimo „po šabloni" – kod nas je svaki tretman precizno prilagođen vrsti aktivnosti, opterećenju i ciljevima koje želiš postići. Naši terapeuti educirani su za rad sa sportašima, a ono što nas najviše razlikuje je posvećenost rezultatu – tvojoj slobodi kretanja, bržem oporavku i sigurnijem napretku.
              </p>
              <p className="leading-relaxed font-bold text-xl">
                Radiš na sebi. Mi radimo s tobom. Pokrenimo tvoje tijelo s novom energijom.
              </p>
            </div>
          </div>
        </section>

        <section ref={benefitsListSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50/30">
          <div className="absolute inset-0 pointer-events-none">
            <div className={`absolute -bottom-20 -left-20 w-[500px] h-[500px] bg-gradient-to-tr from-blue-200/30 via-cyan-100/20 to-transparent rounded-full blur-3xl transition-all duration-1500 ${benefitsListSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.03]" style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)',
              backgroundSize: '40px 40px'
            }} />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`bg-gradient-to-r from-slate-50 to-cyan-50 rounded-2xl p-8 border border-cyan-100 transition-all duration-700 ${benefitsListSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '100ms' }}
            >
              <h3 className="text-2xl font-bold text-slate-800 mb-6">Benefiti:</h3>
              <ul className="space-y-3">
                <li className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm flex items-start gap-3">
                  <span className="text-teal-600 font-bold text-xl">✓</span>
                  <span>elastičniji i fleksibilniji mišići</span>
                </li>
                <li className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm flex items-start gap-3">
                  <span className="text-teal-600 font-bold text-xl">✓</span>
                  <span>povećana pokretljivost</span>
                </li>
                <li className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm flex items-start gap-3">
                  <span className="text-teal-600 font-bold text-xl">✓</span>
                  <span>smanjen rizik od ozljeda</span>
                </li>
                <li className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm flex items-start gap-3">
                  <span className="text-teal-600 font-bold text-xl">✓</span>
                  <span>smanjenost upale mišića</span>
                </li>
              </ul>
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
                Ne tražite sportsku masažu?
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
