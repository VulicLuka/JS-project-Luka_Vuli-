import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import BookingCalendar from '../components/BookingCalendar';
import ReviewsAndMap from '../components/ReviewsAndMap';
import GoogleReviews from '../components/GoogleReviews';
import { Heart, Award, X, Target, Activity, Sparkles, ArrowRight, Droplets, Smile, Eye,  Star, ChevronDown,  Brain, Play,  Phone, Users, CalendarDays, Clock as ClockIcon, Gift  } from 'lucide-react';


function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const duration = 2000;
          const increment = target / (duration / 16);
          const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, hasAnimated]);

  return <span ref={ref}>{count}{suffix}</span>;
}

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

export default function MasazaLicaVrataPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const experienceSection = useScrollAnimation(0.15);
  const targetSection = useScrollAnimation(0.15);
  const bookingSection = useScrollAnimation(0.15);
  const expectSection = useScrollAnimation(0.15);
  const whyUsSection = useScrollAnimation(0.15);
  const urgencySection = useScrollAnimation(0.15);
  const otherServicesSection = useScrollAnimation(0.15);


  useEffect(() => {
    setIsVisible(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 overflow-hidden">
      <Navigation />


      <main className="pt-20">
        <section className="relative min-h-screen flex items-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-500 via-blue-800 to-slate-700" />

          <div
            className="absolute inset-0 opacity-35"
            style={{
              backgroundImage: `url('https://images.pexels.com/photos/3985329/pexels-photo-3985329.jpeg?auto=compress&cs=tinysrgb&w=1920')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              
              filter: 'brightness(1.07) saturate(1.06) grayscale(60%)',
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-slate-800/45" />

          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '4s' }} />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '5s', animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-3xl" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
                <h1 className={`text-5xl md:text-6xl lg:text-7xl font-black mb-8 leading-[1.05] transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: '300ms' }}
                >
                  <span className="text-white">Masaža </span>
                  <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">lica, vrata</span>
                  <span className="text-white"> i dekoltea</span>
                </h1>

                <p className={`text-xl md:text-2xl text-slate-300 leading-relaxed mb-4 max-w-xl transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: '400ms' }}
                >
                  Ritual pomlađivanja, opuštanja i brige o sebi koji vraća sjaj, tonus i unutarnji mir.
                </p>
                <p className={`text-lg md:text-xl text-teal-300 font-semibold mb-10 max-w-xl transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: '450ms' }}
                >
                  Jer koža pamti pažnju jednako kao i stres.
                </p>

                <div className={`flex flex-col sm:flex-row gap-4 mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: '500ms' }}
                >
                  <a
                    href="#rezervacija"
                    className="group relative inline-flex items-center justify-center gap-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-bold py-5 px-10 rounded-2xl transition-all duration-500 shadow-2xl shadow-teal-500/30 hover:shadow-teal-500/50 hover:scale-105 overflow-hidden"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <span className="relative flex items-center gap-3">
                      <Play size={20} fill="currentColor" />
                      Rezerviraj termin
                    </span>
                  </a>
                  <a
                    href="tel:+385923817208"
                    className="group inline-flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold py-5 px-8 rounded-2xl transition-all duration-300 border border-white/20 hover:border-white/40"
                  >
                    <Phone size={20} className="text-teal-400" />
                    092 3817 208
                  </a>
                </div>

                <div className={`grid grid-cols-3 gap-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: '600ms' }}
                >
                  {[
                    { icon: Users, value: 6000, suffix: '+', label: 'Klijenata' },
                    { icon: Award, value: 25, suffix: '+', label: 'Godina iskustva' },
                    { icon: Star, value: 98, suffix: '%', label: 'Zadovoljstvo' },
                  ].map((stat, i) => (
                    <div key={i} className="text-center group">
                      <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-xl mb-3 border border-white/10">
                        <stat.icon size={26} className="text-teal-400" />
                      </div>
                      <p className="text-3xl font-black text-white">
                        <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                      </p>
                      <p className="text-slate-400 text-sm">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`hidden lg:block transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-90 rotate-3'}`}>
                <div className="relative">
                  <div className="absolute -inset-8 bg-gradient-to-r from-teal-500/30 via-cyan-500/20 to-blue-500/30 rounded-[3rem] blur-3xl animate-pulse" style={{ animationDuration: '3s' }} />

                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-[2rem] rotate-3 opacity-80" />
                    <div className="relative rounded-[2rem] overflow-hidden border-2 border-white/20 shadow-2xl -rotate-3">
                      <img
                        src="https://images.pexels.com/photos/3985329/pexels-photo-3985329.jpeg?auto=compress&cs=tinysrgb&w=800"
                        alt="Masaža lica"
                        className="w-full h-[520px] object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                    </div>
                  </div>

                  <div className={`absolute -bottom-4 -left-4 bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/20 shadow-2xl transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                    style={{ transitionDelay: '800ms' }}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
                        <Sparkles className="text-white" size={28} />
                      </div>
                      <div>
                        <p className="text-3xl font-black text-white">Anti-age</p>
                        <p className="text-slate-300 text-sm">prirodan lifting</p>
                      </div>
                    </div>
                  </div>

                  <div className={`absolute -top-4 -right-4 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-4 shadow-2xl transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'}`}
                    style={{ transitionDelay: '900ms' }}
                  >
                    <div className="flex items-center gap-2">
                      <Heart className="text-white" size={20} fill="currentColor" />
                      <span className="text-white font-bold text-sm">Selvert kozmetika</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
              <div className="flex flex-col items-center gap-2">
                <span className="text-slate-400 text-sm">Saznajte više</span>
                <ChevronDown size={28} className="text-teal-400 animate-bounce" />
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none" className="w-full h-20">
              <path d="M0,100 L0,50 C480,100 960,0 1440,50 L1440,100 Z" fill="white" />
            </svg>
          </div>
        </section>

        <section ref={experienceSection.ref} className="relative py-32 bg-gradient-to-br from-slate-50 via-white to-teal-50/30 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className={`absolute top-20 right-20 w-[600px] h-[600px] bg-gradient-to-bl from-teal-200/40 via-cyan-100/30 to-transparent rounded-full blur-3xl transition-all duration-1500 ${experienceSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
            <div className={`absolute -bottom-20 -left-20 w-[500px] h-[500px] bg-gradient-to-tr from-blue-200/30 via-cyan-100/20 to-transparent rounded-full blur-3xl transition-all duration-1500 delay-300 ${experienceSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />

            <div className={`absolute top-32 left-[15%] w-20 h-20 border-2 border-teal-300/40 rounded-2xl rotate-12 transition-all duration-1000 ${experienceSection.isVisible ? 'opacity-100 rotate-12' : 'opacity-0 rotate-45'}`} />
            <div className={`absolute top-48 right-[10%] w-16 h-16 bg-gradient-to-br from-cyan-400/20 to-teal-400/20 rounded-full transition-all duration-1000 delay-200 ${experienceSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`} />
            <div className={`absolute bottom-40 right-[20%] w-12 h-12 border-2 border-cyan-300/30 rounded-lg -rotate-12 transition-all duration-1000 delay-400 ${experienceSection.isVisible ? 'opacity-100 -rotate-12' : 'opacity-0 rotate-45'}`} />
            <div className={`absolute bottom-32 left-[25%] w-8 h-8 bg-gradient-to-br from-teal-400/30 to-emerald-400/30 rounded-full transition-all duration-1000 delay-500 ${experienceSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`} />

            <div className="absolute top-0 left-0 w-full h-full opacity-[0.03]" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }} />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className={`relative transition-all duration-1000 ${experienceSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
                <div className="relative">
                  <div className={`relative z-10 transition-all duration-700 ${experienceSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                    style={{ transitionDelay: '200ms' }}
                  >
                    <div className="absolute -inset-4 bg-gradient-to-r from-teal-500/20 via-cyan-500/20 to-blue-500/20 rounded-[2rem] blur-2xl" />
                    <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white">
                      <img
                        src="https://images.pexels.com/photos/5659008/pexels-photo-5659008.jpeg?auto=compress&cs=tinysrgb&w=700"
                        alt="Masaža lica"
                        className="w-full h-[400px] object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-teal-900/30 via-transparent to-transparent" />
                    </div>
                  </div>

                  <div className={`absolute -bottom-8 -right-8 w-48 h-48 z-20 transition-all duration-700 ${experienceSection.isVisible ? 'opacity-100 translate-y-0 rotate-0' : 'opacity-0 translate-y-12 rotate-6'}`}
                    style={{ transitionDelay: '400ms' }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl rotate-6 shadow-xl" />
                    <div className="relative rounded-2xl overflow-hidden border-4 border-white shadow-xl -rotate-3">
                      <img
                        src="https://images.pexels.com/photos/3764568/pexels-photo-3764568.jpeg?auto=compress&cs=tinysrgb&w=400"
                        alt="Njega lica"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  <div className={`absolute -top-6 -left-6 w-36 h-36 z-20 transition-all duration-700 ${experienceSection.isVisible ? 'opacity-100 translate-y-0 rotate-0' : 'opacity-0 -translate-y-12 -rotate-6'}`}
                    style={{ transitionDelay: '500ms' }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl -rotate-6 shadow-xl" />
                    <div className="relative rounded-2xl overflow-hidden border-4 border-white shadow-xl rotate-3">
                      <img
                        src="https://images.pexels.com/photos/3997993/pexels-photo-3997993.jpeg?auto=compress&cs=tinysrgb&w=300"
                        alt="Opuštanje"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  <div className={`absolute top-1/2 -right-4 transform -translate-y-1/2 z-30 transition-all duration-700 ${experienceSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}
                    style={{ transitionDelay: '600ms' }}
                  >
                    <div className="bg-white rounded-2xl p-4 shadow-2xl border border-slate-100">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center">
                          <Sparkles className="text-white" size={24} />
                        </div>
                        <div>
                          <p className="text-2xl font-black text-slate-800">100%</p>
                          <p className="text-slate-500 text-xs">Prirodne tehnike</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`transition-all duration-1000 ${experienceSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
                <h2 className={`text-4xl md:text-5xl font-black text-slate-800 mb-8 leading-tight transition-all duration-700 ${experienceSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: '200ms' }}
                >
                  Prirodan lifting i{' '}
                  <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">dubinska relaksacija</span>
                </h2>

                <div className="space-y-8">
                  {[
                    {
                      title: 'Koža pamti pažnju',
                      description: 'Nježno stimuliramo mikrocirkulaciju, poboljšavamo tonus mišića i vraćamo elastičnost koži',
                      color: 'from-teal-600 to-cyan-600',
                      delay: 300
                    },
                    {
                      title: 'Anti-age bez kirurgije',
                      description: 'Redovitim tretmanima ublažavaju se sitne bore, a lice postaje osvježeno, glatko i čvrsto',
                      color: 'from-cyan-600 to-blue-600',
                      delay: 400
                    },
                    {
                      title: 'Selvert profesionalna kozmetika',
                      description: 'Naši tretmani provode se uz profesionalnu kozmetiku razvijenu kroz napredne formulacije, s naglaskom na učinkovitost i individualno prilagođenu njegu kože.',
                      color: 'from-blue-600 to-teal-600',
                      delay: 500
                    },
                    {
                      title: 'Prevencija već od 25. godine',
                      description: 'Ova masaža nije samo za zreliju kožu — preporučuje se kao prevencija starenju i briga o sebi',
                      color: 'from-emerald-600 to-teal-600',
                      delay: 600
                    }
                  ].map((item, index) => (
                    <div
                      key={index}
                      className={`group transition-all duration-500 ${experienceSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}
                      style={{ transitionDelay: `${item.delay}ms` }}
                    >
                      <h3 className={`text-2xl md:text-3xl font-black mb-2 bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>
                        {item.title}
                      </h3>
                      <p className="text-slate-600 text-lg leading-relaxed pl-1">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>

                <a
                  href="#rezervacija"
                  className={`group mt-10 inline-flex items-center justify-center gap-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-bold py-4 px-8 rounded-xl transition-all duration-500 shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 hover:scale-105 ${experienceSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: '700ms' }}
                >
                  <CalendarDays size={20} />
                  <span>Isprobaj sada</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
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
                   <BookingCalendar serviceType="anticelulitna-masaza" serviceName="Masaža lica vrata dekoltea" />
                 </div>
               </div>
             </div>
           </div>
         </div>
       
         <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-slate-50" />
       </section>

        <section ref={targetSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-10"
            style={{ backgroundImage: 'url(https://images.pexels.com/photos/5659008/pexels-photo-5659008.jpeg?auto=compress&cs=tinysrgb&w=1920)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-slate-900/60" />

          <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 1440 800">
            <path
              d="M-100,200 Q200,100 400,250 T800,200 T1200,280 T1600,180"
              fill="none"
              stroke="rgba(59, 130, 246, 0.15)"
              strokeWidth="2"
              className={`transition-all duration-1500 ${targetSection.isVisible ? 'opacity-100' : 'opacity-0'}`}
            />
            <path
              d="M-50,400 Q250,320 500,420 T950,360 T1400,440 T1800,340"
              fill="none"
              stroke="rgba(96, 165, 250, 0.1)"
              strokeWidth="2"
              className={`transition-all duration-1500 delay-300 ${targetSection.isVisible ? 'opacity-100' : 'opacity-0'}`}
            />
            <path
              d="M-80,600 Q180,520 420,620 T880,560 T1350,640 T1750,540"
              fill="none"
              stroke="rgba(59, 130, 246, 0.12)"
              strokeWidth="2"
              className={`transition-all duration-1500 delay-500 ${targetSection.isVisible ? 'opacity-100' : 'opacity-0'}`}
            />
          </svg>

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`text-center mb-16 transition-all duration-700 ${targetSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-12'}`}>
              <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-5 transition-all duration-700 ${targetSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '100ms' }}
              >
                Kome je namijenjena ova masaža?
              </h2>
              <p className={`text-slate-300 text-lg max-w-2xl mx-auto transition-all duration-700 ${targetSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '200ms' }}
              >
                Prepoznajte se u jednoj od situacija i napravite prvi korak prema ljepšoj koži:
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-14">
              {[
                {
                  icon: Eye,
                  title: 'Znakovi starenja',
                  description: 'Namijenjeno koži koja pokazuje vidljive znakove starenja, poput pojave bora te gubitka tonusa i prirodnog sjaja na licu i dekolteu.',
                  iconBg: 'bg-blue-500/20',
                  iconColor: 'text-blue-400'
                },
                {
                  icon: Brain,
                  title: 'Stres i umor',
                  description: 'Za one koji osjećaju napetost u licu, čelu i vratu zbog svakodnevnog stresa',
                  iconBg: 'bg-teal-500/20',
                  iconColor: 'text-teal-400'
                },
                {
                  icon: Droplets,
                  title: 'Prevencija od 25+',
                  description: 'Namijenjeno onima koji žele očuvati mladolik izgled kože te ublažiti vidljive znakove starenja na licu i dekolteu.',
                  iconBg: 'bg-sky-500/20',
                  iconColor: 'text-sky-400'
                }
              ].map((item, index) => (
                <div
                  key={index}
                  className={`transition-all duration-700 ${targetSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                  style={{ transitionDelay: `${300 + index * 150}ms` }}
                >
                  <div className="relative h-full bg-white/5 backdrop-blur-sm rounded-2xl p-7 border border-white/10">
                    <div className={`w-14 h-14 ${item.iconBg} rounded-xl flex items-center justify-center mb-5`}>
                      <item.icon className={item.iconColor} size={26} />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3">{item.title}</h3>
                    <p className="text-slate-300 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className={`text-center transition-all duration-700 ${targetSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '700ms' }}
            >
              <p className="text-lg text-blue-300 font-medium">
                Postignite svježiji, revitaliziran izgled kože i doživite duboku relaksaciju
                uz tretman koji djeluje i na izgled i na osjećaj.
              </p>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none" className="w-full h-20">
              <path d="M0,100 L0,0 C360,80 1080,80 1440,0 L1440,100 Z" fill="white" />
            </svg>
          </div>
        </section>


        <section ref={expectSection.ref} className="relative overflow-hidden">
          <div className="relative h-20 bg-white">
            <svg viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none" className="absolute bottom-0 w-full h-20">
              <path d="M0,80 C480,80 480,0 720,0 C960,0 960,80 1440,80 L1440,80 L0,80 Z" fill="#0e7490" />
            </svg>
          </div>

          <div className="relative bg-cyan-700 py-24">
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-600/60 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-sky-600/50 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
              <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-teal-600/40 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />

              <div className="absolute top-20 right-[15%] w-32 h-32 border border-white/10 rounded-full" />
              <div className="absolute top-32 right-[12%] w-20 h-20 border border-white/5 rounded-full" />
              <div className="absolute bottom-24 left-[10%] w-40 h-40 border border-white/10 rounded-full" />
              <div className="absolute bottom-40 left-[15%] w-16 h-16 border border-white/5 rounded-full" />

              <div className="absolute inset-0 opacity-[0.04]" style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                backgroundSize: '32px 32px'
              }} />
            </div>

            <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div className={`transition-all duration-1000 ${expectSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
                  <h2 className={`text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-[1.1] transition-all duration-700 ${expectSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                    style={{ transitionDelay: '100ms' }}
                  >
                    Vrijeme je da tvoje{' '}
                    <span className="bg-gradient-to-r from-cyan-200 to-sky-200 bg-clip-text text-transparent">lice zablista</span>
                  </h2>

                  <p className={`text-lg text-cyan-50/90 leading-relaxed mb-8 transition-all duration-700 ${expectSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                    style={{ transitionDelay: '200ms' }}
                  >
                    Stres, umor, nedostatak sna i godine — koža sve pamti. Ali jednako tako pamti i pažnju, dodir i njegu. Programi njege lica prilagođeni su osobama koje žele održavati uredan, njegovan i svjež izgled kože.
                  </p>

                  <div className={`border-l-4 border-cyan-300 pl-6 transition-all duration-700 ${expectSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                    style={{ transitionDelay: '300ms' }}
                  >
                    <p className="text-xl text-white font-medium leading-relaxed">
                      "Tretman je nježan, ali rezultat je <span className="text-cyan-200 font-bold">vidljiv</span>."
                    </p>
                    <p className="text-cyan-200 mt-2">Njegovana koža je odraz unutarnjeg mira.</p>
                  </div>
                </div>

                <div className={`transition-all duration-1000 ${expectSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}
                  style={{ transitionDelay: '200ms' }}
                >
                  <div className="space-y-7">
                    {[
                      { icon: Sparkles, text: 'Zaglađenije bore, čvršća i sjajnija koža', color: 'text-cyan-100' },
                      { icon: Activity, text: 'Bolja mikrocirkulacija i tonus mišića lica', color: 'text-sky-200' },
                      { icon: Heart, text: 'Duboka relaksacija i ublažen stres', color: 'text-teal-200' },
                      { icon: Smile, text: 'Kvalitetniji san i emocionalna ravnoteža', color: 'text-emerald-200' }
                    ].map((item, index) => (
                      <div
                        key={index}
                        className={`flex items-start gap-5 transition-all duration-500 ${expectSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                        style={{ transitionDelay: `${350 + index * 100}ms` }}
                      >
                        <item.icon className={`${item.color} flex-shrink-0 mt-1`} size={32} />
                        <p className={`${item.color} text-2xl font-bold leading-relaxed`}>{item.text}</p>
                      </div>
                    ))}
                  </div>

                  <a
                    href="#rezervacija"
                    className={`group mt-10 inline-flex items-center justify-center gap-3 bg-white text-cyan-800 font-bold py-4 px-8 rounded-xl transition-all duration-300 shadow-lg shadow-black/20 hover:shadow-black/30 hover:scale-105 ${expectSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                    style={{ transitionDelay: '750ms' }}
                  >
                    <CalendarDays size={20} />
                    <span>Rezerviraj termin</span>
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="relative h-20 bg-white">
            <svg viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none" className="absolute top-0 w-full h-20">
              <path d="M0,0 C480,0 480,80 720,80 C960,80 960,0 1440,0 L1440,0 L0,0 Z" fill="#0e7490" />
            </svg>
          </div>
        </section>

        <section ref={whyUsSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-50 via-cyan-50 to-teal-50">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-cyan-200/40 to-transparent rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-teal-200/40 to-transparent rounded-full blur-3xl" />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12 items-start mb-16">
              <div className={`lg:col-span-5 transition-all duration-700 ${whyUsSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-800 leading-[1.1]">
                  Zašto nas klijenti{' '}
                  <span className="bg-gradient-to-r from-cyan-600 via-teal-500 to-emerald-500 bg-clip-text text-transparent">stalno preporučuju?</span>
                </h2>
              </div>

              <div className={`lg:col-span-7 flex items-center transition-all duration-700 ${whyUsSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}
                style={{ transitionDelay: '200ms' }}
              >
                <div className="flex items-baseline gap-4">
                  <span className="text-[120px] md:text-[160px] font-black bg-gradient-to-br from-cyan-500 via-teal-500 to-emerald-500 bg-clip-text text-transparent leading-none">25+</span>
                  <div>
                    <p className="text-2xl md:text-3xl font-bold text-slate-800">godina</p>
                    <p className="text-xl text-slate-600">iskustva</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Target,
                  title: 'Individualni pristup svakom licu',
                  description: 'Terapeut procjenjuje stanje kože i prilagođava tretman baš vama',
                  titleColor: 'text-cyan-600',
                  accent: 'bg-cyan-500',
                  image: 'https://images.pexels.com/photos/3985329/pexels-photo-3985329.jpeg?auto=compress&cs=tinysrgb&w=600',
                  number: '01'
                },
                {
                  icon: Users,
                  title: 'Profesionalni terapeuti',
                  description: 'S dugogodišnjim iskustvom u fizikalnoj medicini i estetici',
                  titleColor: 'text-teal-600',
                  accent: 'bg-teal-500',
                  image: 'https://images.pexels.com/photos/5659008/pexels-photo-5659008.jpeg?auto=compress&cs=tinysrgb&w=600',
                  number: '02'
                },
                {
                  icon: Heart,
                  title: 'Profesionalna Selvert kozmetika',
                  description: 'Premium proizvodi za njegu, hidrataciju i obnovu kože.',
                  titleColor: 'text-emerald-600',
                  accent: 'bg-emerald-500',
                  image: 'https://images.pexels.com/photos/3764568/pexels-photo-3764568.jpeg?auto=compress&cs=tinysrgb&w=600',
                  number: '03'
                }
              ].map((item, index) => (
                <div
                  key={index}
                  className={`relative transition-all duration-700 ${whyUsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}
                  style={{ transitionDelay: `${400 + index * 150}ms` }}
                >
                  <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100 h-full">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                      <span className="absolute bottom-4 right-4 text-6xl font-black text-white/30">{item.number}</span>
                    </div>
                    <div className="p-8">
                      <div className={`w-14 h-14 ${item.accent} rounded-2xl flex items-center justify-center shadow-lg mb-5 -mt-14 relative z-10`}>
                        <item.icon className="text-white" size={28} />
                      </div>
                      <h3 className={`text-2xl font-bold ${item.titleColor} mb-3`}>{item.title}</h3>
                      <p className="text-slate-600 text-lg leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className={`mt-16 text-center transition-all duration-700 ${whyUsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: '800ms' }}
            >
              <div className="inline-block bg-gradient-to-r from-cyan-500 via-teal-500 to-emerald-500 rounded-2xl p-1">
                <div className="bg-white rounded-xl px-8 py-6">
                  <p className="text-xl md:text-2xl font-bold text-slate-800">
                    <span className="text-2xl md:text-3xl font-black bg-gradient-to-r from-cyan-600 to-teal-600 bg-clip-text text-transparent">Ovo nije samo masaža lica.</span>
                    <br className="md:hidden" />
                    <span className="md:ml-2">Ovo je ritual pomlađivanja koji vraća sjaj i mir.</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section ref={urgencySection.ref} className="relative py-32 overflow-hidden bg-gradient-to-b from-white via-amber-50/30 to-rose-50/30">
          <div className={`absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-amber-200/60 to-transparent rounded-full blur-3xl transition-all duration-1000 ${urgencySection.isVisible ? 'opacity-100' : 'opacity-0'}`} />
          <div className={`absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-rose-200/60 to-transparent rounded-full blur-3xl transition-all duration-1000 delay-500 ${urgencySection.isVisible ? 'opacity-100' : 'opacity-0'}`} />
          <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-orange-100/40 to-transparent rounded-full blur-3xl transition-all duration-1000 delay-300 ${urgencySection.isVisible ? 'opacity-100' : 'opacity-0'}`} />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className={`text-4xl md:text-5xl lg:text-6xl font-black text-slate-800 mb-6 transition-all duration-700 ${urgencySection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                style={{ transitionDelay: '150ms' }}
              >
                Što ako još malo{' '}
                <span className="relative">
                  <span className="bg-gradient-to-r from-amber-600 via-orange-500 to-rose-600 bg-clip-text text-transparent">odgađaš?</span>
                  <span className="absolute -bottom-2 left-0 right-0 h-2 bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 rounded-full opacity-60" />
                </span>
              </h2>

              <p className={`text-xl md:text-2xl text-slate-600 max-w-2xl mx-auto transition-all duration-700 ${urgencySection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '250ms' }}
              >
                Svaki dan bez njege je dan koji tvoja koža <span className="font-bold text-rose-600">pamti</span>.
              </p>
            </div>

            <div className={`mb-16 transition-all duration-700 ${urgencySection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: '350ms' }}
            >
              <p className="text-center text-lg text-slate-500 mb-6 font-medium">Zvuči poznato?</p>
              <div className="flex flex-wrap justify-center gap-4">
                {[
                  '"Nemam vremena za sebe..."',
                  '"Dovoljno je dobra krema..."',
                  '"Još sam premlada za to..."',
                  '"Krenut ću kad bude gore..."'
                ].map((excuse, index) => (
                  <div
                    key={index}
                    className={`bg-white/80 backdrop-blur-sm px-6 py-4 rounded-2xl border-2 border-dashed border-amber-300 shadow-lg transition-all duration-500 ${urgencySection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                    style={{ transitionDelay: `${400 + index * 100}ms` }}
                  >
                    <p className="text-slate-600 text-lg italic">{excuse}</p>
                  </div>
                ))}
              </div>
            </div>

          <div className={`relative mb-16 transition-all duration-700 ${urgencySection.isVisible ? 'opacity-100' : 'opacity-0'}`}style={{ transitionDelay: '500ms' }}>
<div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-amber-300 via-orange-400 to-rose-500 rounded-full hidden md:block" />

  <div className="space-y-8 md:space-y-0 md:grid md:grid-cols-3 md:gap-8">
    {[
      {
        time: 'Danas',
        title: 'Prve linije',
        description: '"Ma to su samo linije od smijeha, jedva se vide..."',
        image:'https://images.pexels.com/photos/3762402/pexels-photo-3762402.jpeg?auto=compress&cs=tinysrgb&w=600',
        color: 'from-amber-400 to-amber-500',
        borderColor: 'border-amber-400',
        bgColor: 'bg-amber-50'
      },
      {
        time: 'Za godinu dana',
        title: 'Vidljive bore',
        description:'Koža gubi elastičnost. Umoran izgled postaje svakodnevica. Kreme više nisu dovoljne.',
        image:'https://images.pexels.com/photos/15353405/pexels-photo-15353405.jpeg?auto=compress&cs=tinysrgb&w=600',
        color: 'from-orange-400 to-orange-500',
        borderColor: 'border-orange-400',
        bgColor: 'bg-orange-50'
      },
      {
        time: 'Za 3 godine',
        title: 'Duboke bore',
        description:'Invazivni tretmani. Botox. Fileri. Tisuće eura. Da li je vrijedno čekanja?',
        image:'https://images.pexels.com/photos/6874426/pexels-photo-6874426.jpeg?auto=compress&cs=tinysrgb&w=600',
        color: 'from-rose-400 to-rose-500',
        borderColor: 'border-rose-400',
        bgColor: 'bg-rose-50'
      }
    ].map((stage, index) => (
      <div
        key={index}
        className={`relative transition-all duration-700 ${
          urgencySection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
        }`}
        style={{ transitionDelay: `${600 + index * 200}ms` }}
      >
        <div className={`${stage.bgColor} rounded-3xl p-8 border-2 ${stage.borderColor} shadow-xl h-full`}>
          {/* IMAGE (preferred) or EMOJI fallback */}
          <div className="flex justify-center mb-4">
            <div className="relative h-48 w-48 rounded-2xl overflow-hidden ring-1 ring-black/10 shadow-md bg-white">
              {stage.image ? (
                <img
                  src={stage.image}
                  alt={stage.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    // fallback: hide image if it fails, show emoji overlay
                    (e.currentTarget as HTMLImageElement).style.display = 'none';
                  }}
                />
              ) : null}

            </div>
          </div>

          <div className={`inline-block bg-gradient-to-r ${stage.color} text-white text-sm font-bold px-4 py-1.5 rounded-full mb-4`}>
            {stage.time}
          </div>
          <h3 className="text-2xl font-black text-slate-800 mb-3">{stage.title}</h3>
          <p className="text-slate-600 text-lg leading-relaxed">{stage.description}</p>
        </div>

        {index < 2 && (
          <div className="hidden md:flex absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
            <ArrowRight size={32} className="text-orange-400" />
          </div>
        )}
      </div>
    ))}
  </div>
</div>

            <div className={`text-center mb-12 transition-all duration-700 ${urgencySection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: '900ms' }}
            >
              <div className="inline-block bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 rounded-3xl p-1">
                <div className="bg-white rounded-[22px] px-8 py-8 md:px-12">
                  <p className="text-2xl md:text-3xl font-black text-slate-800 mb-4">
                    <span className="bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">Svaki dan čekanja</span> je dan kada:
                  </p>
                  <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-lg text-slate-600">
                    <span className="flex items-center gap-2">
                      <X size={20} className="text-rose-500" />
                      Bore postaju dublje
                    </span>
                    <span className="flex items-center gap-2">
                      <X size={20} className="text-rose-500" />
                      Koža gubi sjaj
                    </span>
                    <span className="flex items-center gap-2">
                      <X size={20} className="text-rose-500" />
                      Propuštaš prevenciju
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className={`max-w-3xl mx-auto transition-all duration-700 ${urgencySection.isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95'}`}
              style={{ transitionDelay: '1000ms' }}
            >
              <div className="relative bg-gradient-to-br from-teal-500 via-emerald-500 to-cyan-500 rounded-3xl p-1 shadow-2xl">
                <div className="bg-gradient-to-br from-teal-500 via-emerald-500 to-cyan-500 rounded-[22px] px-8 py-10 md:px-12 text-center text-white">
                  <h3 className="text-3xl md:text-4xl font-black mb-4">
                    Danas možeš napraviti prvi korak
                  </h3>
                  <p className="text-xl text-white/90 mb-8 max-w-xl mx-auto">
                    Za 60 minuta možeš osjetiti osvježenje koje čekaš mjesecima. Tvoja koža zaslužuje pažnju.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a
                      href="#rezervacija"
                      className="group bg-white text-teal-700 px-8 py-4 rounded-2xl font-black text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center gap-3"
                    >
                      <Gift size={24} className="text-teal-600" />
                      <span>Rezerviraj sada</span>
                      <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </a>
                    <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-xl">
                      <Sparkles size={20} className="text-yellow-300" />
                      <span className="font-bold">+ BESPLATNA limfna drenaža</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-slate-50" />
        </section>

        <section className="py-20 bg-slate-50">
          <div className="px-4 sm:px-6 lg:px-8">
            <GoogleReviews />
          </div>
        </section>
        <ReviewsAndMap/>

        <section ref={otherServicesSection.ref} className="relative pt-32 pb-24 overflow-hidden bg-white">
          <div className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-teal-100/50 to-transparent rounded-full blur-3xl transition-all duration-1000 ${otherServicesSection.isVisible ? 'opacity-100' : 'opacity-0'}`} />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`text-center mb-12 transition-all duration-700 ${otherServicesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-12'}`}>
              <h2 className={`text-3xl md:text-4xl font-black text-slate-800 mb-4 transition-all duration-700 ${otherServicesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                Ne tražite masažu ruku i šaka?
              </h2>
              <p className={`text-xl text-slate-600 transition-all duration-700 ${otherServicesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '100ms' }}
              >
                Saznajte više o svim našim masažama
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
                  title: 'Masaža leđa',
                  image: 'https://cdn.pixabay.com/photo/2014/12/13/18/27/woman-567021_1280.jpg?auto=compress&cs=tinysrgb&w=1000',
                  link: '/masaza/masaza-leda',
                  description: 'Usmjerena na opuštanje napetih mišića leđa, vrata i ramena te osjećaj veće pokretljivosti',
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
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </section>
        
      </main>
      <Footer />
    </div>
  );
}
