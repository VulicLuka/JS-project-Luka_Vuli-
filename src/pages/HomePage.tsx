import { useState, useEffect, useRef } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import ConsultationModal from '../components/ConsultationModal';
import ReviewsAndMap from '../components/ReviewsAndMap';
import GoogleReviews from '../components/GoogleReviews';

import { Link } from 'react-router-dom';
import {
  Heart,
  Award,
  Sparkles,
  Clock,
  Users,
  Star,
  ArrowRight,
  CheckCircle,
  CalendarDays,
  Shield,
  Gift,
  MessageSquare,
  Settings,
  TrendingUp,
  ChevronDown,
  Phone,
  Dumbbell,
  Droplets,
  Footprints,
} from 'lucide-react';

function useScrollAnimation(threshold = 0.3) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
      }
    }, { threshold });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const statsSection = useScrollAnimation(0.2);
  const servicesSection = useScrollAnimation(0.15);
  const processSection = useScrollAnimation(0.15);
  const offerSection = useScrollAnimation(0.15);

  useEffect(() => {
    setIsVisible(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    {
      title: 'Programi vježbanja',
      description: 'Individualni treninzi prilagođeni vašim ciljevima - od sigurnog i kontroliranog vježbanja do oblikovanja tijela',
      icon: Dumbbell,
      link: '/programi-vjezbanja',
      gradient: 'from-emerald-500 to-teal-600',
      image: '/trening.webp',
    },
    {
      title: 'Masaža',
      description: 'Profesionalne masaže za smanjenje napetosti i opuštanje tijela',
      icon: Heart,
      link: '/masaza',
      gradient: 'from-blue-500 to-cyan-500',
      image: '/masaza3.webp',
    },
    {
      title: 'Lice i tijelo',
      description: 'Estetski tretmani za njegu lica i tijela s profesionalnom kozmetikom',
      icon: Sparkles,
      link: '/lice-i-tijelo',
      gradient: 'from-rose-400 to-pink-500',
      image: 'https://images.pexels.com/photos/3985329/pexels-photo-3985329.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Nordijsko hodanje',
      description: 'Grupne aktivnosti na svježem zraku za poboljšanje kondicije i zdravlja',
      icon: Footprints,
      link: '/nordijsko-hodanje',
      gradient: 'from-green-500 to-emerald-600',
      image: '/setnja3.webp',
    },
    {
      title: 'Limfna drenaža',
      description: 'Specijalizirani tretman za poticanje cirkulacije i smanjenje zadržavanja tekućine.',
      icon: Droplets,
      link: '/limfna-drenaza',
      gradient: 'from-cyan-500 to-blue-500',
      image: '/limfnadrenaza.webp',
    },
    {
      title: 'Poklon bonovi',
      description: 'Poklonite iskustvo koje potiče zdraviji i aktivniji stil života.',
      icon: Gift,
      link: '/poklon-bonovi',
      gradient: 'from-amber-400 to-orange-500',
      image: 'https://images.pexels.com/photos/1007533/pexels-photo-1007533.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  const steps = [
    {
      number: '1',
      icon: MessageSquare,
      title: 'Razgovor i procjena',
      description: 'Slušamo vaše potrebe i ciljeve. Bez pritiska, bez obveze - samo iskrena procjena.',
    },
    {
      number: '2',
      icon: Settings,
      title: 'Personalizirani plan',
      description: 'Kreiramo program prilagođen upravo vama - bilo da se radi o tretmanu ili vježbanju.',
    },
    {
      number: '3',
      icon: TrendingUp,
      title: 'Praćenje napretka',
      description: 'Redovito pratimo vaš napredak i prilagođavamo pristup. Vaši rezultati su prioritet.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 overflow-hidden">
      <Navigation />
      <ConsultationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />


      <main className="pt-20">
        {/* HERO */}
        <section className="relative min-h-screen flex items-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-500 via-blue-800 to-slate-700" />

          <div
            className="absolute inset-0 opacity-35"
            style={{
              backgroundImage: `url('https://images.pexels.com/photos/3757952/pexels-photo-3757952.jpeg?auto=compress&cs=tinysrgb&w=1920')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              
              filter: 'brightness(1.07) saturate(1.06) grayscale(60%)',
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-slate-800/45" />

          <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-0">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-[calc(100vh-5rem)]">
              <div className="max-w-xl">
                <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                  <div
                    className={`inline-flex items-center gap-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-4 py-2 mb-8 transition-all duration-700 ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
                    }`}
                    style={{ transitionDelay: '100ms' }}
                  >
                    <div className="w-2 h-2 bg-teal-400 rounded-full animate-pulse" />
                    <span className="text-slate-300 text-sm font-medium">Centar za zdraviji i aktivniji stil života u Zagrebu</span>
                  </div>

                  <h1
                    className={`text-4xl sm:text-5xl lg:text-6xl font-black mb-6 leading-[1.1] transition-all duration-700 ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
                    style={{ transitionDelay: '200ms' }}
                  >
                    <span className="text-white block">
                      Zdravlje i ljepota na{' '}
                      <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-300 bg-clip-text text-transparent">jednom mjestu</span>
                    </span>
                  </h1>

                  <p
                    className={`text-lg text-slate-300 leading-relaxed mb-10 transition-all duration-700 ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
                    style={{ transitionDelay: '300ms' }}
                  >
                    Individualni pristup svakom klijentu. Programi vježbanja, stručne masaže i estetski tretmani prilagođeni prema tvojem vremenu i potrebama.
                  </p>

                  <div
                    className={`flex flex-col sm:flex-row gap-4 mb-12 transition-all duration-700 ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
                    style={{ transitionDelay: '400ms' }}
                  >
                    <button
                      onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                      className="group relative inline-flex items-center justify-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 hover:scale-[1.02] overflow-hidden"
                    >
                      <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-teal-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <span className="relative flex items-center gap-2">
                        <CalendarDays size={18} />
                        Rezerviraj termin
                      </span>
                    </button>

                    <a
                      href="tel:+385923817208"
                      className="group inline-flex items-center justify-center gap-2 bg-white/5 backdrop-blur-sm hover:bg-white/10 text-white font-medium py-4 px-6 rounded-xl transition-all duration-300 border border-white/10 hover:border-white/20"
                    >
                      <Phone size={18} className="text-teal-400" />
                      <span>092 381 7208</span>
                    </a>
                  </div>

                  <div
                    className={`grid grid-cols-3 gap-6 transition-all duration-700 ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
                    style={{ transitionDelay: '500ms' }}
                  >
                    <div className="relative">
                      <div className="absolute -inset-1 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 rounded-2xl blur-lg" />
                      <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 text-center">
                        <p className="text-3xl font-black text-white mb-1">25+</p>
                        <p className="text-slate-400 text-xs">Godina iskustva</p>
                      </div>
                    </div>

                    <div className="relative">
                      <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 to-teal-500/20 rounded-2xl blur-lg" />
                      <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 text-center">
                        <p className="text-3xl font-black text-white mb-1">6000+</p>
                        <p className="text-slate-400 text-xs">Klijenata</p>
                      </div>
                    </div>

                    <div className="relative">
                      <div className="absolute -inset-1 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 rounded-2xl blur-lg" />
                      <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 text-center">
                        <div className="flex items-center justify-center gap-1 mb-1">
                          <Star className="text-yellow-400 fill-yellow-400" size={16} />
                          <p className="text-3xl font-black text-white">4.9</p>
                        </div>
                        <p className="text-slate-400 text-xs">Google ocjena</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className={`hidden lg:block transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}
                style={{ transitionDelay: '300ms' }}
              >
                <div className="relative">
                  <div className="absolute -inset-8 bg-gradient-to-br from-teal-500/20 via-transparent to-cyan-500/20 rounded-full blur-3xl" />

                  <div className="relative">
                    <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/50">
                      <img src="/masaza.webp" alt="Profesionalni wellness tretman" className="w-full h-[500px] object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                    </div>

                    <div
                      className={`absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-2xl shadow-black/20 transition-all duration-700 ${
                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                      }`}
                      style={{ transitionDelay: '700ms' }}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center">
                          <Shield className="text-white" size={28} />
                        </div>
                        <div>
                          
                          <p className="text-slate-700 font-bold text-lg">Profesionalni terapeuti</p>
                        </div>
                      </div>
                    </div>

                    <div
                      className={`absolute -top-4 -right-4 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-2xl p-4 shadow-xl shadow-teal-500/30 transition-all duration-700 ${
                        isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                      }`}
                      style={{ transitionDelay: '600ms' }}
                    >
                      <div className="flex items-center gap-2 text-white">
                        <CheckCircle size={20} />
                        <span className="font-semibold text-sm">Besplatna konzultacija</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2">
            <span className="text-slate-300 text-xs tracking-wider uppercase">Istražite ponudu</span>
            <ChevronDown size={28} className="text-teal-400 animate-bounce" />
          </div>

          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none" className="w-full h-16">
              <path d="M0,80 L0,40 Q360,80 720,40 Q1080,0 1440,40 L1440,80 Z" fill="white" />
            </svg>
          </div>
        </section>

        {/* STATS */}
        <section ref={statsSection.ref} className="relative py-24 lg:py-32 bg-gradient-to-b from-white via-slate-50 to-white overflow-hidden">
          <div className="absolute inset-0">
            <div
              className={`absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-teal-100/70 to-transparent rounded-full blur-3xl transition-all duration-1500 ${
                statsSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'
              }`}
            />
            <div
              className={`absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-cyan-100/70 to-transparent rounded-full blur-3xl transition-all duration-1500 delay-300 ${
                statsSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'
              }`}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className={`transition-all duration-700 ${statsSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
                <div
                  className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-teal-500/10 to-cyan-500/10 rounded-full border border-teal-200/50 mb-6 transition-all duration-700 ${
                    statsSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                  }`}
                >
                  <Award className="w-4 h-4 text-teal-600" />
                  <span className="text-sm font-semibold text-teal-700 tracking-wide">Dokazana izvrsnost</span>
                </div>

                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-800 mb-6 leading-tight">
                  Dokazani rezultati{' '}
                  <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-emerald-600 bg-clip-text text-transparent">Tisuće transformacija</span>
                </h2>

                <p className="text-lg text-slate-600 mb-10">
                  Iza svakog broja stoji prava osoba koja nam je povjerila svoje zdravlje - i koja se vratila
                </p>

                <div className="space-y-6">
                  {[
                    { icon: Clock, value: '25+', label: 'Godina predanog rada', highlight: 'Više od dva desetljeća stručnosti i rezultata', gradient: 'from-teal-500 to-cyan-500' },
                    { icon: Users, value: '6000+', label: 'Prezadovoljnih klijenata', highlight: 'I svaki dan ih je sve više', gradient: 'from-blue-500 to-cyan-500' },
                    { icon: Star, value: '4.9', label: 'Zvjezdica na Googleu', highlight: 'Vrhunska ocjena', gradient: 'from-emerald-500 to-teal-500' },
                  ].map((stat, index) => (
                    <div
                      key={index}
                      className={`flex items-center gap-5 p-4 rounded-2xl bg-white/60 backdrop-blur-sm border border-slate-100 transition-all duration-500 ${
                        statsSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                      }`}
                      style={{ transitionDelay: `${index * 100 + 200}ms` }}
                    >
                      <div className={`flex-shrink-0 w-14 h-14 bg-gradient-to-br ${stat.gradient} rounded-xl flex items-center justify-center shadow-lg`}>
                        <stat.icon className="text-white" size={24} />
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-baseline gap-2">
                          <span className={`text-3xl font-black bg-gradient-to-br ${stat.gradient} bg-clip-text text-transparent`}>{stat.value}</span>
                          <span className="text-slate-800 font-bold">{stat.label}</span>
                        </div>
                        <span className="text-sm text-slate-500">{stat.highlight}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`relative transition-all duration-1000 ${statsSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`} style={{ transitionDelay: '300ms' }}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className={`relative overflow-hidden rounded-2xl shadow-xl transition-all duration-700 ${statsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '400ms' }}>
                      <div className="aspect-[3/4] overflow-hidden">
                        <img src="/prostor.webp" alt="Prostor za tretmane" className="w-full h-full object-cover transition-transform duration-700" />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <p className="text-white font-bold">Ugodan prostor</p>
                        <p className="text-white/70 text-sm">Za relaksaciju i osobni reset</p>
                      </div>
                    </div>

                    <div className={`relative overflow-hidden rounded-2xl shadow-xl transition-all duration-700 ${statsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '500ms' }}>
                      <div className="aspect-[4/3] overflow-hidden">
                        <img src="/trening1.webp" alt="Individualni treninzi" className="w-full h-full object-cover transition-transform duration-700" />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <p className="text-white font-bold">Programi vježbanja</p>
                        <p className="text-white/70 text-sm">Prilagođeni svakom klijentu</p>
                      </div>
                    </div>
                  </div>

                  <div className={`pt-8 transition-all duration-700 ${statsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '600ms' }}>
                    <div className="relative overflow-hidden rounded-2xl shadow-xl h-full transition-all duration-700">
                      <img src="/masaza3.webp" alt="Strucna masaza" className="w-full h-full object-cover transition-transform duration-700" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <p className="text-white font-bold">Profesionalni pristup</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  className={`absolute -bottom-4 -left-4 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-2xl p-4 shadow-xl transition-all duration-700 ${
                    statsSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                  }`}
                  style={{ transitionDelay: '700ms' }}
                >
                  <div className="flex items-center gap-2 text-white">
                    <CheckCircle size={20} />
                    <span className="font-semibold text-sm">Sve na jednom mjestu</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES (LIGHTER VERSION) */}
               {/* SERVICES */}
        <section
          id="services"
          ref={servicesSection.ref}
          className="relative py-32 overflow-hidden bg-gradient-to-br from-blue-500 via-cyan-500 to-blue-600"
        >
          <div className="absolute inset-0">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `linear-gradient(to right, rgba(255, 255, 255, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.08) 1px, transparent 1px)`,
                backgroundSize: '60px 60px',
              }}
            />
          </div>

          <div
            className={`absolute top-20 left-20 w-40 h-40 border-2 border-white/25 rounded-full transition-all duration-1500 ${
              servicesSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
            }`}
          />
          <div
            className={`absolute bottom-20 right-20 w-60 h-60 border-2 border-white/20 rounded-full transition-all duration-1500 delay-300 ${
              servicesSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
            }`}
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className={`text-center mb-20 transition-all duration-700 ${
                servicesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-12'
              }`}
            >
              <h2
                className={`text-4xl md:text-5xl font-black text-white mb-6 transition-all duration-700 ${
                  servicesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                Sve što trebate za{' '}
                <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-emerald-300 bg-clip-text text-transparent drop-shadow-lg">
                  zdraviji i aktivniji stil života
                </span>
              </h2>
              <p
                className={`text-blue-50 text-xl max-w-2xl mx-auto transition-all duration-700 ${
                  servicesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                Od programa vježbanja do profesionalnih tretmana - kompletna ponuda na jednom mjestu
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, index) => (
                <Link
                  key={index}
                  to={service.link}
                  className={`group block ${servicesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}
                  style={{
                    transitionDelay: `${index * 80 + 150}ms`,
                    transition: 'all 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <div className="relative bg-gradient-to-br from-white/85 to-blue-50/85 backdrop-blur-sm rounded-3xl overflow-hidden border border-blue-200/50 h-full transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-300/30 hover:border-cyan-300/60 hover:bg-gradient-to-br hover:from-white/95 hover:to-blue-50/95">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 via-blue-900/20 to-transparent" />
                      <div
                        className={`absolute bottom-4 left-4 w-14 h-14 bg-gradient-to-br ${service.gradient} rounded-xl flex items-center justify-center shadow-xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 text-white`}
                      >
                        <service.icon size={26} />
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-bold text-blue-900 mb-3 group-hover:text-cyan-600 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-blue-700 leading-relaxed mb-4">{service.description}</p>
                      <div className="flex items-center gap-2 text-cyan-600 font-semibold text-sm group-hover:gap-3 transition-all">
                        <span>Saznaj više</span>
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>

                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none" className="w-full h-20">
              <path d="M0,100 L0,0 C360,80 1080,80 1440,0 L1440,100 Z" fill="rgb(241, 245, 250)" />
            </svg>
          </div>
        </section>


        {/* PROCESS */}
        <section ref={processSection.ref} className="relative py-32 bg-white overflow-hidden">
          <div
            className={`absolute top-20 right-20 w-32 h-32 border-4 border-teal-200 rounded-3xl rotate-12 transition-all duration-1000 ${
              processSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
            }`}
          />
          <div
            className={`absolute bottom-40 left-20 w-24 h-24 bg-gradient-to-br from-cyan-200 to-teal-200 rounded-full transition-all duration-1000 delay-300 ${
              processSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
            }`}
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className={`text-center mb-20 transition-all duration-700 ${
                processSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-12'
              }`}
            >
              <h2
                className={`text-4xl md:text-5xl font-black text-slate-800 mb-6 transition-all duration-700 ${
                  processSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                Kako radimo <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">s vama</span>
              </h2>
            </div>

            <div className="max-w-5xl mx-auto">
              <div className="relative">
                <div
                  className={`hidden md:block absolute top-24 left-[16.67%] right-[16.67%] h-0.5 bg-gradient-to-r from-teal-200 via-cyan-300 to-teal-200 transition-all duration-1000 ${
                    processSection.isVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                  }`}
                />

                <div className="grid md:grid-cols-3 gap-10">
                  {steps.map((step, index) => (
                    <div
                      key={index}
                      className={`flex flex-col items-center text-center relative ${
                        processSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
                      }`}
                      style={{
                        transitionDelay: `${index * 100 + 150}ms`,
                        transition: 'all 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                    >
                      <div className="relative mb-8">
                        <div
                          className={`absolute inset-0 bg-teal-100 rounded-full blur-xl opacity-50 transition-all duration-500 ${
                            processSection.isVisible ? 'scale-100' : 'scale-0'
                          }`}
                          style={{ transitionDelay: `${400 + index * 150}ms` }}
                        />
                        <div
                          className={`relative w-24 h-24 rounded-full bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center shadow-xl shadow-teal-500/25 transition-all duration-500 ${
                            processSection.isVisible ? 'scale-100 rotate-0' : 'scale-0 rotate-45'
                          }`}
                          style={{ transitionDelay: `${400 + index * 150}ms` }}
                        >
                          <step.icon className="text-white" size={40} />
                        </div>
                        <div
                          className={`absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-teal-500 transition-all duration-500 ${
                            processSection.isVisible ? 'scale-100' : 'scale-0'
                          }`}
                          style={{ transitionDelay: `${500 + index * 150}ms` }}
                        >
                          <span className="text-teal-600 font-bold text-sm">{step.number}</span>
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                      <p className="text-slate-600 leading-relaxed">{step.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 120" fill="none" preserveAspectRatio="none" className="w-full h-20">
              <path d="M0,60 C240,120 480,0 720,60 C960,120 1200,0 1440,60 L1440,120 L0,120 Z" fill="url(#wave-gradient)" fillOpacity="0.08" />
              <path d="M0,80 C360,20 720,100 1080,40 C1260,10 1380,30 1440,50" stroke="url(#line-gradient)" strokeWidth="2" fill="none" strokeOpacity="0.3" />
              <path d="M0,90 C480,130 960,50 1440,90" stroke="url(#line-gradient-2)" strokeWidth="1.5" fill="none" strokeOpacity="0.2" />
              <defs>
                <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#14b8a6" />
                  <stop offset="50%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#14b8a6" />
                </linearGradient>
                <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#14b8a6" />
                  <stop offset="50%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#0ea5e9" />
                </linearGradient>
                <linearGradient id="line-gradient-2" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#14b8a6" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </section>

        {/* OFFER */}
        <section ref={offerSection.ref} className="relative py-24 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50/30">
          <div
            className={`absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-teal-200/40 to-transparent rounded-full blur-3xl transition-all duration-1000 ${
              offerSection.isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <div
            className={`absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-cyan-200/40 to-transparent rounded-full blur-3xl transition-all duration-1000 delay-500 ${
              offerSection.isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className={`grid lg:grid-cols-2 gap-12 items-center transition-all duration-1000 ${
                offerSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
            >
              <div className={`relative transition-all duration-700 ${offerSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`} style={{ transitionDelay: '200ms' }}>
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-teal-500/20 via-cyan-500/20 to-blue-500/20 rounded-[2rem] blur-2xl" />
                  <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white">
                    <img src="/limfnadrenaza.webp" alt="Limfna drenaža tretman" className="w-full h-[450px] object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-teal-900/40 via-transparent to-transparent" />
                  </div>

                  <div
                    className={`absolute -bottom-6 -right-6 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-2xl p-5 shadow-2xl transition-all duration-700 ${
                      offerSection.isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-90'
                    }`}
                    style={{ transitionDelay: '500ms' }}
                  >
                    <div className="flex items-center gap-3">
                      <Gift className="text-white" size={32} />
                      <div>
                        <p className="text-white font-black text-xl">GRATIS</p>
                        <p className="text-white/80 text-sm">30-min tretman</p>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`absolute -top-4 -left-4 bg-white rounded-2xl p-4 shadow-xl border border-slate-100 transition-all duration-700 ${
                      offerSection.isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-8 scale-90'
                    }`}
                    style={{ transitionDelay: '600ms' }}
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle className="text-teal-500" size={24} />
                      <span className="text-slate-800 font-bold">Bez obveze</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`transition-all duration-700 ${offerSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`} style={{ transitionDelay: '300ms' }}>
                <div className="inline-flex items-center gap-2 bg-teal-100 text-teal-700 font-semibold px-4 py-2 rounded-full mb-6">
                  <Sparkles size={18} />
                  <span>Posebna ponuda za nove klijente</span>
                </div>

                <h2
                  className={`text-4xl md:text-5xl font-black text-slate-800 mb-6 leading-tight transition-all duration-700 ${
                    offerSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: '400ms' }}
                >
                  Prvi dolazak uključuje{' '}
                  <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">GRATIS</span>
                  <br />
                  30-min limfnu drenažu
                </h2>

                <div className={`space-y-4 mb-10 transition-all duration-700 ${offerSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '500ms' }}>
                  {['Bez obveze', 'Bez paketa', 'Bez nagovaranja'].map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="text-white" size={14} />
                      </div>
                      <span className="text-slate-600 text-lg">{item}</span>
                    </div>
                  ))}
                </div>

                <p className={`text-xl text-slate-500 mb-10 transition-all duration-700 ${offerSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '550ms' }}>
                  Samo prvi korak prema boljem zdravlju.
                </p>

                <button
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                  className={`group inline-flex items-center justify-center gap-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-bold py-5 px-10 rounded-2xl transition-all duration-500 shadow-xl shadow-teal-500/25 hover:shadow-teal-500/40 hover:scale-105 text-lg ${
                    offerSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: '600ms' }}
                >
                  <CalendarDays size={22} />
                  <span>Rezerviraj termin</span>
                  <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </div>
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
