import { useState, useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import ReviewsAndMap from '../components/ReviewsAndMap';
import GoogleReviews from '../components/GoogleReviews';
import BookingCalendarLimfa from '../components/BookingCalendarLimfa';

import {
  Droplets,
  Award,
  Target,
  Heart,
  CheckCircle2,
  ChevronDown,
  Sparkles,
  CalendarDays,
  Clock as ClockIcon,
  Users,
  Star,
  Phone
} from 'lucide-react';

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

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

function useScrollAnimation(threshold = 0.3) {
  const ref = useRef<HTMLElement>(null);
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

export default function LimfnaDrenazaPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const sectionWhatIs = useScrollAnimation(0.15);
  const sectionPrograms = useScrollAnimation(0.15);
  const bookingSection = useScrollAnimation(0.15);
  const sectionBenefits = useScrollAnimation(0.15);
  const sectionFaq = useScrollAnimation(0.15);

  const section7 = useScrollAnimation(0.15);
  const section8 = useScrollAnimation(0.15);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToBooking = () => {
    document.getElementById('rezervacija')?.scrollIntoView({ behavior: 'smooth' });
  };

  // EXACT HERO CTA STYLE (pill)
  const HeroCTA = ({
    label = 'Rezerviraj termin',
    className = '',
  }: {
    label?: string;
    className?: string;
  }) => (
    <button
      type="button"
      onClick={scrollToBooking}
      className={[
        // EXACT hero CTA styling:
        'inline-flex items-center gap-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-10 py-5 rounded-full font-black text-lg',
        'shadow-lg shadow-teal-500/30 hover:shadow-xl hover:shadow-teal-500/40 hover:-translate-y-0.5 transition-all duration-300',
        // universal behavior
        'w-full sm:w-auto justify-center',
        className,
      ].join(' ')}
    >
      <CalendarDays size={20} />
      {label}
    </button>
  );

  const benefits = [
    'Poboljšava cirkulaciju i limfni protok',
    'Ublažava osjećaj težine i umora u nogama',
    'Može smanjiti natečenost i zadržavanje tekućine',
    'Pomaže kod smanjenja celulita i poboljšava izgled kože',
    'Smanjuje napetost u mišićima i potiče opuštanje',
    'Tretman je ugodan, bezbolan i neinvazivan'
  ];

  return (
    <div className="min-h-screen bg-slate-50 overflow-hidden">
      <Navigation />

      <main className="pt-20">
        {/* HERO */}
        <section className="relative min-h-[90vh] flex items-center overflow-hidden">
          {/* Base gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-600 via-blue-800 to-slate-700" />

          {/* Background photo wash */}
          <div
            className="absolute inset-0 opacity-35"
            style={{
              backgroundImage: `url('/limfa3.webp')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'brightness(1.095) saturate(1.105) grayscale(57%)',
            }}
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-teal-950/30" />

          {/* minimal decor */}
          <div
            className={`absolute top-20 left-[8%] w-16 h-16 rounded-2xl border-2 border-teal-300/25 -rotate-12 transition-all duration-[1500ms] ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'
            }`}
          />
          <div
            className={`absolute bottom-28 right-[12%] w-5 h-5 bg-teal-300/35 rounded-full transition-all duration-1000 delay-500 ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <div
            className={`absolute top-[35%] left-[3%] w-4 h-4 bg-cyan-300/25 rounded-full transition-all duration-1000 delay-700 ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* LEFT */}
              <div>
                <div
                  className={`flex items-center gap-3 mb-8 transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: '200ms' }}
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-blue-500 flex items-center justify-center shadow-lg shadow-teal-500/25">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-teal-200 font-semibold text-lg tracking-wide">EsteFit</span>
                </div>

                <h1
                  className={`text-5xl md:text-6xl lg:text-7xl font-black leading-[0.95] mb-6 transition-all duration-1000 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
                  }`}
                  style={{ transitionDelay: '400ms' }}
                >
                  <span className="text-white">Limfna drenaža / </span>
                  <span className="bg-gradient-to-r from-teal-200 via-cyan-200 to-blue-200 bg-clip-text text-transparent">
                    presoterapija
                  </span>
                </h1>

                <h2
                  className={`text-2xl md:text-3xl font-bold text-blue-100 mb-5 transition-all duration-1000 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: '600ms' }}
                >
                  Regeneracija, detoksikacija i opuštanje - brzo i učinkovito
                </h2>

                <p
                  className={`text-lg text-blue-100/90 leading-relaxed max-w-xl mb-10 transition-all duration-1000 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: '700ms' }}
                >
                  Presoterapija potiče cirkulaciju i limfni protok te pomaže kod osjećaja težine u nogama,
                  zadržavanja vode i napetosti. Tretman je ugodan, bezbolan i neinvazivan, a program se
                  prilagođava vašim ciljevima.
                </p>

                {/* HERO button + phone (unchanged) */}
                <div
                  className={`flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-10 transition-all duration-1000 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: '800ms' }}
                >
                  <a
                    href="#rezervacija"
                    className="inline-flex items-center gap-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-10 py-5 rounded-full font-black text-lg shadow-lg shadow-teal-500/30 hover:shadow-xl hover:shadow-teal-500/40 hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <CalendarDays size={20} />
                    Rezerviraj termin
                  </a>

                  <a
                    href="tel:+385923817208"
                    className="flex items-center gap-2 text-teal-200 font-bold hover:text-cyan-200 transition-colors duration-300"
                  >
                    <Phone size={18} />
                    092 3817 208
                  </a>
                </div>

                {/* Stats */}
                <div
                  className={`grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-xl transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                  style={{ transitionDelay: '900ms' }}
                >
                  {[
                    { icon: Users, value: 6000, suffix: '+', label: 'Klijenata' },
                    { icon: Award, value: 25, suffix: '+', label: 'Godina iskustva' },
                    { icon: Star, value: 98, suffix: '%', label: 'Zadovoljstvo' },
                  ].map((stat, i) => {
                    const Icon = stat.icon;
                    return (
                      <div key={i} className="rounded-2xl border border-white/15 bg-white/6 backdrop-blur-md px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500/25 to-blue-500/25 border border-white/10 flex items-center justify-center">
                            <Icon size={18} className="text-teal-200" />
                          </div>
                          <div className="leading-tight">
                            <div className="text-2xl font-black text-white">
                              <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                            </div>
                            <div className="text-xs text-blue-100/70 font-semibold tracking-wide">{stat.label}</div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div
                  className={`mt-8 text-xs font-semibold tracking-[0.3em] uppercase text-teal-200/70 transition-all duration-700 ${
                    isVisible ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{ transitionDelay: '1000ms' }}
                >
                  Ciljani tretman, bez komplikacija
                </div>
              </div>

              {/* RIGHT collage */}
              <div
                className={`relative transition-all duration-[1200ms] ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
                }`}
                style={{ transitionDelay: '500ms' }}
              >
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-br from-teal-200/40 to-cyan-200/32 rounded-[2rem] blur-2xl" />

                  <div className="relative rounded-[1.5rem] overflow-hidden shadow-2xl shadow-teal-900/12 border-2 border-white/60">
                    <img
                      src="/limfnadrenaza.webp"
                      alt="Limfna drenaža tretman"
                      className="w-full h-[420px] object-cover"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div
                    className={`absolute -top-5 -right-5 w-28 h-28 rounded-2xl overflow-hidden shadow-xl border-4 border-white transition-all duration-1000 ${
                      isVisible ? 'opacity-100 translate-y-0 rotate-0' : 'opacity-0 -translate-y-4 rotate-6'
                    }`}
                    style={{ transitionDelay: '900ms' }}
                  >
                    <img
                      src="/limfnadrenazamasina.webp"
                      alt=""
                      className="w-full h-full object-cover"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  

                  <div
                    className={`absolute bottom-8 right-4 lg:-right-8 bg-white/95 backdrop-blur-md rounded-2xl px-5 py-3 shadow-xl border border-teal-100 flex items-center gap-3 transition-all duration-700 ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                    }`}
                    style={{ transitionDelay: '1100ms' }}
                  >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center">
                      <Heart className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-lg font-black text-slate-800">Individualno</div>
                      <div className="text-xs text-slate-500 font-medium">pristup prilagođen vama</div>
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

        {/* SECTION: What is */}
        <section
          ref={sectionWhatIs.ref}
          className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50/40"
        >
          {/* background decorations */}
          <div className="absolute inset-0 pointer-events-none">
            <div
              className={`absolute top-16 right-10 w-[680px] h-[680px] bg-gradient-to-bl from-teal-200/40 via-cyan-100/25 to-transparent rounded-full blur-3xl transition-all duration-1500 ${
                sectionWhatIs.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
              }`}
            />
            <div
              className={`absolute -bottom-24 -left-24 w-[560px] h-[560px] bg-gradient-to-tr from-blue-200/30 via-cyan-100/20 to-transparent rounded-full blur-3xl transition-all duration-1500 delay-300 ${
                sectionWhatIs.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
              }`}
            />
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)`,
                backgroundSize: '40px 40px'
              }}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-14 items-start">
              {/* LEFT: image */}
              <div
                className={`relative transition-all duration-1000 ${
                  sectionWhatIs.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
                } translate-y-6 md:translate-y-8`}
              >
                <div className="relative">
                  <div className="absolute -inset-8 bg-gradient-to-r from-teal-500/20 via-cyan-500/15 to-blue-500/20 rounded-[3rem] blur-3xl" />
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-[2rem] rotate-3 opacity-80" />
                    <div className="relative rounded-[2rem] overflow-hidden border-2 border-white/60 shadow-2xl -rotate-3 bg-white">
                      <img
                        src="limfa4.webp"
                        alt=""
                        className="w-full h-[440px] object-cover"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
                    </div>
                  </div>

                  <div
                    className={`absolute -bottom-5 -left-5 bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/20 shadow-2xl transition-all duration-700 ${
                      sectionWhatIs.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
                    style={{ transitionDelay: '250ms' }}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
                        <Sparkles className="text-white" size={26} />
                      </div>
                      <div>
                        <p className="text-2xl font-black text-white">Presoterapija</p>
                        <p className="text-slate-200 text-sm">ugodna relaksacija</p>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`absolute -top-4 -right-4 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-4 shadow-2xl transition-all duration-700 ${
                      sectionWhatIs.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'
                    }`}
                    style={{ transitionDelay: '320ms' }}
                  >
                    <div className="flex items-center gap-2">
                      <Droplets className="text-white" size={20} />
                      <span className="text-white font-bold text-sm">Presoterapija</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT: text */}
              <div
                className={`transition-all duration-1000 ${
                  sectionWhatIs.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
                }`}
              >
                

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-800 leading-[1.1] mb-4">
                  Što je limfna drenaža{' '}
                  <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
                    (presoterapija)?
                  </span>
                </h2>

                <p className="text-lg sm:text-xl text-teal-700/80 font-medium leading-relaxed mb-8">
                  Ugodan tretman za bolju cirkulaciju, regeneraciju i detoksikaciju
                </p>

                <div className="relative">
                  <div className="absolute -inset-6 bg-gradient-to-r from-teal-500/12 via-cyan-500/12 to-blue-500/12 rounded-[2.5rem] blur-2xl" />
                  <div className="relative bg-white rounded-[2rem] border border-slate-100 shadow-2xl p-7 sm:p-9">
                    <div className="space-y-8">
                      {[
                        {
                          title: 'Limfna drenaža, poznata i kao presoterapija',
                          desc:
                            'je tretman koji koristi nježne, ritmičke pritiske zraka kako bi potaknuo limfni sustav i poboljšao cirkulaciju.',
                          grad: 'from-teal-600 via-cyan-600 to-blue-600',
                        },
                        {
                          title: 'Ova metoda pomaže tijelu',
                          desc:
                            'u eliminaciji toksina, smanjenju zadržavanja tekućine i osjećaja težine u nogama.',
                          grad: 'from-cyan-600 via-blue-600 to-teal-600',
                        },
                        {
                          title: 'Tretman je potpuno siguran',
                          desc: 'bezbolan i pruža osjećaj duboke relaksacije.',
                          grad: 'from-blue-600 via-teal-600 to-cyan-600',
                        },
                      ].map((item, i) => (
                        <div key={i} className="relative pl-5">
                          <div className={`absolute left-0 top-1.5 bottom-1.5 w-1 rounded-full bg-gradient-to-b ${item.grad}`} />
                          <h3 className={`text-2xl md:text-3xl font-black bg-gradient-to-r ${item.grad} bg-clip-text text-transparent`}>
                            {item.title}
                          </h3>
                          <p className="text-slate-600 text-lg leading-relaxed mt-2">{item.desc}</p>
                        </div>
                      ))}
                    </div>

                    {/* CTA (hero style) */}
                    <div className="mt-10 flex justify-start">
                      <HeroCTA />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* bottom wave */}
          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 110" fill="none" preserveAspectRatio="none" className="w-full h-20">
              <path d="M0,110 L0,35 C420,110 1020,0 1440,45 L1440,110 Z" fill="white" />
            </svg>
          </div>
        </section>

        {/* SECTION: 24 programs */}
        <section ref={sectionPrograms.ref} className="relative py-28 overflow-hidden bg-white">
          {/* background */}
          <div className="absolute inset-0 pointer-events-none">
            <div
              className={`absolute top-0 right-0 w-[560px] h-[560px] bg-gradient-to-bl from-blue-100 to-transparent rounded-full blur-3xl transition-all duration-1500 ${
                sectionPrograms.isVisible ? 'opacity-100' : 'opacity-0'
              }`}
            />
            <div
              className={`absolute bottom-0 left-0 w-[520px] h-[520px] bg-gradient-to-tr from-teal-100 to-transparent rounded-full blur-3xl transition-all duration-1500 delay-300 ${
                sectionPrograms.isVisible ? 'opacity-100' : 'opacity-0'
              }`}
            />
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgb(14, 116, 144) 1px, transparent 0)`,
                backgroundSize: '44px 44px',
              }}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Title + intro */}
            <div
              className={`transition-all duration-1000 ${
                sectionPrograms.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <h2
                className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-slate-800 leading-tight mb-6 transition-all duration-700 ${
                  sectionPrograms.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '120ms' }}
              >
                Profesionalna presoterapija s{' '}
                <span className="relative inline-block">
                  <span className="relative bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
                    24 programa
                  </span>
                </span>
              </h2>

              <p
                className={`text-slate-600 text-base sm:text-lg leading-[1.8] mb-12 max-w-3xl transition-all duration-700 ${
                  sectionPrograms.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '180ms' }}
              >
                Naš aparat za limfnu drenažu ima 24 specijalizirana programa koji se prilagođavaju vašim potrebama i ciljevima:
              </p>
            </div>

            {/* Zig-zag blocks */}
            <div className="space-y-10 lg:space-y-14">
              {[
                {
                  title: 'Za opuštanje',
                  text: 'Za opuštanje – savršeno nakon dugotrajnog sjedenja, stajanja ili stresnog dana.',
                  img: '/limfa5.webp',
                  align: 'left',
                },
                {
                  title: 'Za sportaše',
                  text: 'Za sportaše – tretman usmjeren na opuštanje mišića nakon tjelesne aktivnosti.',
                  img: '/limfa6.webp',
                  align: 'right',
                },
                {
                  title: 'Za estetiku',
                  text: 'Za estetiku – pomaže u smanjenju celulita, zadržavanja vode i poboljšava tonus kože.',
                  img: '/limfa7.webp',
                  align: 'left',
                },
              ].map((item, idx) => (
                <div key={idx} className={`flex ${item.align === 'right' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`relative w-full max-w-5xl transition-all duration-1000 ${
                      sectionPrograms.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                    }`}
                    style={{ transitionDelay: `${220 + idx * 140}ms` }}
                  >
                    <div className="absolute -inset-4 bg-gradient-to-r from-teal-500/20 via-cyan-500/15 to-blue-500/20 rounded-[2.5rem] blur-3xl" />

                    <div className="relative bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden md:h-[280px]">
                      <div className="grid md:grid-cols-2 h-full">
                        <div className="relative h-56 sm:h-72 md:h-full overflow-hidden">
                          <img
                            src={item.img}
                            alt=""
                            className="w-full h-full object-cover"
                            loading="lazy"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        <div className="relative p-8 sm:p-10 flex flex-col justify-center h-full">
                          <h3 className="text-3xl md:text-4xl font-black mb-4">
                            <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
                              {item.title}
                            </span>
                          </h3>

                          <p className="text-slate-600 leading-relaxed text-lg font-semibold max-w-xl line-clamp-3">
                            {item.text}
                          </p>

                          <div className="mt-6 h-1 bg-slate-200 rounded-full overflow-hidden w-24">
                            <div className="h-full bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500 rounded-full w-full" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA (hero style) */}
            <div className="mt-14 flex justify-center">
              <HeroCTA />
            </div>

            {/* Steps */}
            <div className="mt-24">
              <div
                className={`text-center transition-all duration-700 mb-16 ${
                  sectionPrograms.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: '520ms' }}
              >
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 mb-4">
                  Kako izgleda{' '}
                  <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
                    tretman
                  </span>
                  ?
                </h3>
              </div>

              <div className="relative max-w-6xl mx-auto px-4">
                <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-20 w-[85%] h-[3px] bg-gradient-to-r from-slate-200 via-teal-300 to-slate-200" />

                <div className="grid md:grid-cols-3 gap-8">
                  {[
                    { num: '1', title: 'Konzultacija', desc: 'Kratak razgovor za razumijevanje vaših ciljeva', icon: '💬' },
                    { num: '2', title: 'Odabir programa', desc: 'Stručno osoblje preporučuje najprikladniji program', icon: '⚙️' },
                    { num: '3', title: 'Tretman', desc: 'traje 30 minuta, potpuno je bezbolan i pruža osjećaj lagane, ritmičke masaže.', icon: '✨' },
                  ].map((step, i) => (
                    <div
                      key={i}
                      className={`relative transition-all duration-700 ${
                        sectionPrograms.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                      }`}
                      style={{ transitionDelay: `${560 + i * 120}ms` }}
                    >
                      <div className="text-center">
                        <div className="flex justify-center mb-6">
                          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-teal-500 to-cyan-500 shadow-lg flex items-center justify-center">
                            <span className="text-2xl font-black text-white">{step.num}</span>
                          </div>
                        </div>

                        <div className="text-6xl mb-6">{step.icon}</div>

                        <h4 className="text-xl sm:text-2xl font-black text-slate-900 mb-3">{step.title}</h4>

                        <p className="text-slate-600 leading-relaxed text-base">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="md:hidden absolute left-8 top-28 bottom-0 w-1 bg-gradient-to-b from-teal-300 via-cyan-300 to-blue-300 opacity-20 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* bottom wave */}
          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 110" fill="none" preserveAspectRatio="none" className="w-full h-20">
              <path d="M0,110 L0,45 C420,0 1020,110 1440,55 L1440,110 Z" fill="#0e7490" />
            </svg>
          </div>
        </section>

        {/* BOOKING SECTION */}
        <section ref={bookingSection.ref} id="rezervacija" className="relative py-32 overflow-hidden bg-white">
          <div
            className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-blue-100 to-transparent rounded-full blur-3xl transition-all duration-1000 ${
              bookingSection.isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <div
            className={`absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-teal-100 to-transparent rounded-full blur-3xl transition-all duration-1000 delay-500 ${
              bookingSection.isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div
                className={`transition-all duration-1000 ${
                  bookingSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
              >
                <div
                  className={`inline-flex items-center gap-2 bg-gradient-to-r from-teal-100 to-cyan-100 px-5 py-2.5 rounded-full mb-8 border border-teal-200 transition-all duration-500 ${
                    bookingSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                  }`}
                  style={{ transitionDelay: '100ms' }}
                >
                  <CalendarDays size={16} className="text-teal-600" />
                  <span className="text-teal-700 font-semibold text-sm tracking-wide">ONLINE REZERVACIJA</span>
                </div>

                <h2
                  className={`text-4xl md:text-5xl font-black text-slate-800 mb-6 transition-all duration-700 ${
                    bookingSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: '200ms' }}
                >
                  Rezervirajte svoj{' '}
                  <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent">
                    termin online
                  </span>
                </h2>

                <p
                  className={`text-xl text-slate-600 mb-10 leading-relaxed transition-all duration-700 ${
                    bookingSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: '300ms' }}
                >
                  Odaberite datum i vrijeme koje vam najbolje odgovara. Potvrdu rezervacije dobit ćete putem email-a ili SMS-a.
                </p>

                <div className="space-y-5">
                  <div
                    className={`flex items-start gap-5 bg-gradient-to-r from-slate-50 to-blue-50 rounded-2xl p-5 border border-slate-100 transition-all duration-700 ${
                      bookingSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
                    }`}
                    style={{ transitionDelay: '400ms' }}
                  >
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                      <ClockIcon size={26} className="text-white" />
                    </div>
                    <div className="w-full">
                      <div className="flex items-baseline justify-between gap-4">
                        <h4 className="font-bold text-slate-800 text-lg">Trajanje tretmana</h4>
                        <span className="text-sm font-bold text-teal-700 bg-white/70 border border-teal-100 px-3 py-1 rounded-full">
                          30 min
                        </span>
                      </div>
                      <p className="text-slate-500">30 minuta individualne pažnje</p>
                    </div>
                  </div>

                  <div
                    className={`flex items-center gap-5 bg-gradient-to-r from-slate-50 to-teal-50 rounded-2xl p-5 border border-slate-100 transition-all duration-700 ${
                      bookingSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
                    }`}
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

                {/* CTA (hero style) - one CTA for booking section */}
                
              </div>

              <div
                className={`transition-all duration-1000 ${
                  bookingSection.isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95'
                }`}
                style={{ transitionDelay: '300ms' }}
              >
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/10 via-cyan-500/10 to-teal-500/10 rounded-3xl blur-xl" />
                  <div className="relative">
                    <BookingCalendarLimfa serviceType="limfna-drenaza" serviceName="Limfna drenaža" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* separator into cyan benefits */}
          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 110" fill="none" preserveAspectRatio="none" className="w-full h-20">
              <path d="M0,110 L0,35 C420,110 1020,0 1440,45 L1440,110 Z" fill="#0e7490" />
            </svg>
          </div>
        </section>

        {/* SECTION: Benefits */}
        <section ref={sectionBenefits.ref} className="relative overflow-hidden">
          <div className="relative bg-cyan-700 py-24">
            {/* background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-0 left-0 w-[520px] h-[520px] bg-cyan-600/60 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 right-0 w-[620px] h-[620px] bg-sky-600/45 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
              <div className="absolute top-1/2 left-1/2 w-[420px] h-[420px] bg-teal-600/35 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
              <div
                className="absolute inset-0 opacity-[0.04]"
                style={{
                  backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                  backgroundSize: '32px 32px',
                }}
              />
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2
                className={`text-2xl sm:text-3xl md:text-4xl font-black text-white leading-tight mb-12 transition-all duration-700 ${
                  sectionBenefits.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                Prednosti limfne drenaže{' '}
                <span className="bg-gradient-to-r from-cyan-200 to-sky-200 bg-clip-text text-transparent">
                  (presoterapije)
                </span>
              </h2>

              {/* Desktop diagram */}
              <div className="hidden lg:block">
                {(() => {
                  const BOX_W = 460;
                  const BOX_H = 112;

                  const GAP_Y = 95;
                  const ROW1_TOP = 40;

                  const RIGHT_OFFSET_Y = 95;
                  const GAP_X = 200;

                  const ROW2_TOP = ROW1_TOP + BOX_H + GAP_Y;
                  const ROW3_TOP = ROW2_TOP + BOX_H + GAP_Y;

                  const LEFT_X = 0;
                  const RIGHT_X = BOX_W + GAP_X;

                  const WRAP_W = BOX_W * 2 + GAP_X;
                  const WRAP_H = ROW3_TOP + BOX_H + RIGHT_OFFSET_Y + 40;

                  const centerY = (top: number) => top + BOX_H / 2;

                  const L1 = benefits[0] ?? '';
                  const R1 = benefits[1] ?? '';
                  const L2 = benefits[2] ?? '';
                  const R2 = benefits[3] ?? '';
                  const L3 = benefits[4] ?? '';
                  const R3 = benefits[5] ?? '';

                  const Card = ({
                    text,
                    delay,
                    style,
                  }: {
                    text: string;
                    delay: number;
                    style: CSSProperties;
                  }) => (
                    <div
                      className={`absolute z-10 transition-all duration-700 ${
                        sectionBenefits.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                      }`}
                      style={{ transitionDelay: `${delay}ms`, ...style }}
                    >
                      <div className="relative">
                        <div className="absolute -inset-5 bg-gradient-to-r from-teal-200/20 via-cyan-200/15 to-sky-200/20 rounded-[2.25rem] blur-2xl" />

                        <div
                          className="relative rounded-[2rem] border shadow-[0_22px_70px_rgba(0,0,0,0.28)] px-8 overflow-hidden"
                          style={{
                            width: BOX_W,
                            height: BOX_H,
                            paddingTop: 22,
                            paddingBottom: 22,
                            borderColor: 'rgba(255,255,255,0.32)',
                            background:
                              'linear-gradient(135deg, rgba(20,184,166,0.16) 0%, rgba(6,182,212,0.12) 45%, rgba(2,132,199,0.12) 100%)',
                            backdropFilter: 'blur(14px)',
                          }}
                        >
                          <div
                            className="absolute inset-0 pointer-events-none"
                            style={{
                              background:
                                'radial-gradient(900px 180px at 20% 0%, rgba(255,255,255,0.18), transparent 55%)',
                            }}
                          />

                          <div className="relative flex items-start gap-5 h-full">
                            <div
                              className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0"
                              style={{
                                background:
                                  'linear-gradient(135deg, rgba(153,246,228,1) 0%, rgba(165,243,252,1) 55%, rgba(186,230,253,1) 100%)',
                                boxShadow: '0 14px 30px rgba(0,0,0,0.22)',
                              }}
                            >
                              <CheckCircle2 className="text-cyan-950" size={24} />
                            </div>

                            <p
                              className="text-white font-semibold leading-relaxed text-[17px] line-clamp-2"
                              style={{ textShadow: '0 2px 12px rgba(0,0,0,0.32)' }}
                            >
                              {text}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );

                  const L_TOPS = [ROW1_TOP, ROW2_TOP, ROW3_TOP];
                  const R_TOPS = [
                    ROW1_TOP + RIGHT_OFFSET_Y,
                    ROW2_TOP + RIGHT_OFFSET_Y,
                    ROW3_TOP + RIGHT_OFFSET_Y,
                  ];

                  const leftBoxRightEdgeX = LEFT_X + BOX_W;
                  const rightBoxLeftEdgeX = RIGHT_X;

                  const stroke = 'rgba(255,255,255,0.92)';
                  const strokeWidth = 5;

                  return (
                    <div className="relative mx-auto" style={{ width: WRAP_W, height: WRAP_H }}>
                      <Card text={L1} delay={120} style={{ left: LEFT_X, top: L_TOPS[0] }} />
                      <Card text={L2} delay={280} style={{ left: LEFT_X, top: L_TOPS[1] }} />
                      <Card text={L3} delay={440} style={{ left: LEFT_X, top: L_TOPS[2] }} />

                      <Card text={R1} delay={200} style={{ left: RIGHT_X, top: R_TOPS[0] }} />
                      <Card text={R2} delay={360} style={{ left: RIGHT_X, top: R_TOPS[1] }} />
                      <Card text={R3} delay={520} style={{ left: RIGHT_X, top: R_TOPS[2] }} />

                      <svg
                        className="absolute inset-0 z-20 pointer-events-none"
                        viewBox={`0 0 ${WRAP_W} ${WRAP_H}`}
                        fill="none"
                        aria-hidden="true"
                      >
                        <line
                          x1={leftBoxRightEdgeX}
                          y1={centerY(L_TOPS[0])}
                          x2={rightBoxLeftEdgeX}
                          y2={centerY(R_TOPS[0])}
                          stroke={stroke}
                          strokeWidth={strokeWidth}
                          strokeLinecap="round"
                        />
                        <line
                          x1={leftBoxRightEdgeX}
                          y1={centerY(L_TOPS[1])}
                          x2={rightBoxLeftEdgeX}
                          y2={centerY(R_TOPS[1])}
                          stroke={stroke}
                          strokeWidth={strokeWidth}
                          strokeLinecap="round"
                        />
                        <line
                          x1={leftBoxRightEdgeX}
                          y1={centerY(L_TOPS[2])}
                          x2={rightBoxLeftEdgeX}
                          y2={centerY(R_TOPS[2])}
                          stroke={stroke}
                          strokeWidth={strokeWidth}
                          strokeLinecap="round"
                        />
                        <line
                          x1={rightBoxLeftEdgeX}
                          y1={centerY(R_TOPS[0])}
                          x2={leftBoxRightEdgeX}
                          y2={centerY(L_TOPS[1])}
                          stroke={stroke}
                          strokeWidth={strokeWidth}
                          strokeLinecap="round"
                        />
                        <line
                          x1={rightBoxLeftEdgeX}
                          y1={centerY(R_TOPS[1])}
                          x2={leftBoxRightEdgeX}
                          y2={centerY(L_TOPS[2])}
                          stroke={stroke}
                          strokeWidth={strokeWidth}
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                  );
                })()}
              </div>

              {/* Mobile fallback */}
              <div className="lg:hidden grid sm:grid-cols-2 gap-6">
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className={`transition-all duration-700 ${
                      sectionBenefits.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                    }`}
                    style={{ transitionDelay: `${120 + index * 80}ms` }}
                  >
                    <div className="relative h-full">
                      <div className="absolute -inset-4 bg-gradient-to-r from-teal-200/18 via-cyan-200/14 to-sky-200/18 rounded-[2rem] blur-2xl" />

                      <div
                        className="relative rounded-3xl p-6 border shadow-2xl h-full overflow-hidden"
                        style={{
                          borderColor: 'rgba(255,255,255,0.28)',
                          background:
                            'linear-gradient(135deg, rgba(20,184,166,0.16) 0%, rgba(6,182,212,0.12) 45%, rgba(2,132,199,0.12) 100%)',
                          backdropFilter: 'blur(14px)',
                        }}
                      >
                        <div
                          className="absolute inset-0 pointer-events-none"
                          style={{
                            background:
                              'radial-gradient(700px 160px at 20% 0%, rgba(255,255,255,0.18), transparent 55%)',
                          }}
                        />

                        <div className="relative flex items-start gap-4">
                          <div
                            className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0"
                            style={{
                              background:
                                'linear-gradient(135deg, rgba(153,246,228,1) 0%, rgba(165,243,252,1) 55%, rgba(186,230,253,1) 100%)',
                              boxShadow: '0 14px 30px rgba(0,0,0,0.22)',
                            }}
                          >
                            <CheckCircle2 className="text-cyan-950" size={22} />
                          </div>

                          <p
                            className="text-white font-semibold leading-relaxed"
                            style={{ textShadow: '0 2px 12px rgba(0,0,0,0.32)' }}
                          >
                            {benefit}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA (hero style) */}
              <div className="mt-14 flex justify-center">
                <HeroCTA />
              </div>
            </div>
          </div>

          <div className="relative h-20 bg-white">
            <svg viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none" className="absolute top-0 w-full h-20">
              <path d="M0,0 C480,0 480,80 720,80 C960,80 960,0 1440,0 L1440,0 L0,0 Z" fill="#0e7490" />
            </svg>
          </div>
        </section>

        {/* SECTION: FAQ */}
        <section
          ref={sectionFaq.ref}
          className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50/30"
        >
          <div className="absolute inset-0 pointer-events-none">
            <div
              className={`absolute top-10 left-10 w-[520px] h-[520px] bg-gradient-to-br from-teal-200/30 to-transparent rounded-full blur-3xl transition-all duration-1500 ${
                sectionFaq.isVisible ? 'opacity-100' : 'opacity-0'
              }`}
            />
            <div
              className={`absolute bottom-0 right-0 w-[620px] h-[620px] bg-gradient-to-bl from-blue-200/25 to-transparent rounded-full blur-3xl transition-all duration-1500 delay-300 ${
                sectionFaq.isVisible ? 'opacity-100' : 'opacity-0'
              }`}
            />
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgb(59, 130, 246) 1px, transparent 0)`,
                backgroundSize: '44px 44px'
              }}
            />
          </div>

          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className={`transition-all duration-700 ${
                sectionFaq.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-800 leading-tight mb-10">
                Česta pitanja o{' '}
                <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
                  presoterapiji
                </span>
              </h2>

              <div className="space-y-4">
                {[
                  { q: 'Trebam li sam odabrati program?', a: 'Ne trebate, odabir programa prepustite našem stručnom osoblju koje će ga prilagoditi vašim potrebama.' },
                  { q: 'Je li limfna drenaža bolna?', a: 'Tretman je bezbolan i većina klijenata ga opisuje kao ugodnu, ritmičku masažu.' },
                  { q: 'Kada se primjećuju rezultati?', a: 'Olakšanje i bolja cirkulacija osjete se već nakon prvog tretmana, dok su trajniji rezultati vidljivi nakon 5–10 tretmana, ovisno o individualnim ciljevima.' }
                ].map((item, i) => (
                  <div
                    key={i}
                    className={`relative rounded-3xl border transition-all duration-500 overflow-hidden ${
                      openFaq === i
                        ? 'border-teal-200 bg-white shadow-xl shadow-slate-200/40'
                        : 'border-slate-100 bg-white/80 hover:bg-white hover:border-slate-200 shadow-lg shadow-slate-200/20'
                    } ${sectionFaq.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                    style={{ transitionDelay: `${120 + i * 90}ms` }}
                  >
                    <div className="absolute -inset-4 bg-gradient-to-r from-teal-500/10 via-cyan-500/10 to-blue-500/10 rounded-[2rem] blur-2xl" />

                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                      className="relative w-full flex items-center justify-between gap-4 px-6 py-5 sm:px-7 sm:py-6 text-left"
                      aria-expanded={openFaq === i}
                    >
                      <h3 className="font-black text-slate-800 text-sm sm:text-base">{item.q}</h3>
                      <ChevronDown
                        className={`w-5 h-5 text-teal-600 flex-shrink-0 transition-transform duration-300 ${
                          openFaq === i ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <div
                      className="relative overflow-hidden transition-all duration-300 ease-in-out"
                      style={{ maxHeight: openFaq === i ? 220 : 0, opacity: openFaq === i ? 1 : 0 }}
                    >
                      <p className="px-6 pb-6 sm:px-7 sm:pb-7 text-slate-600 text-sm sm:text-base leading-[1.7]">
                        {item.a}
                      </p>
                    </div>

                    <div
                      className={`absolute left-0 top-5 bottom-5 w-1.5 rounded-full transition-opacity duration-300 ${
                        openFaq === i ? 'opacity-100' : 'opacity-0'
                      }`}
                      style={{ backgroundImage: 'linear-gradient(to bottom, rgb(20 184 166), rgb(34 211 238))' }}
                    />
                  </div>
                ))}
              </div>

              {/* CTA (hero style) */}
              <div className="mt-12 flex justify-center">
                <HeroCTA />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7: Why choose us */}
        <section
          ref={section7.ref}
          className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-br from-white via-teal-50/30 to-cyan-50/20"
        >
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/2 left-0 w-96 h-96 bg-teal-500/8 rounded-full blur-3xl -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/8 rounded-full blur-3xl" />
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)`,
                backgroundSize: '44px 44px'
              }}
            />
          </div>

          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className={`transition-all duration-700 ${
                section7.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-800 leading-[1.1] mb-12">
                Zašto klijenti biraju naš centar za{' '}
                <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
                  limfnu drenažu?
                </span>
              </h2>

              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  { icon: Sparkles, title: 'Vrhunska tehnologija', description: 'Naš aparat s 24 programa prilagođava se vašim potrebama' },
                  { icon: Award, title: 'Stručno i ljubazno osoblje', description: 'Svaki tretman vodi kvalificirani tim' },
                  { icon: Target, title: 'Personaliziran pristup', description: 'Tretmani se osmišljavaju prema vašim ciljevima i željama' },
                  { icon: Heart, title: 'Oporavak i opuštanje', description: 'Mjesto koje vam omogućava da se osjećate bolje i puni energije' },
                  { icon: CheckCircle2, title: 'Dokazani rezultati', description: 'Olakšanje, bolja cirkulacija i vidljivi efekti tretmana već nakon prvih tretmana' }
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={index}
                      className={`transition-all duration-700 ${
                        section7.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                      }`}
                      style={{ transitionDelay: `${(index + 1) * 90}ms` }}
                    >
                      <div className="relative">
                        <div className="absolute -inset-4 bg-gradient-to-r from-teal-500/12 via-cyan-500/10 to-blue-500/10 rounded-[2rem] blur-2xl" />
                        <div className="relative bg-white rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-100">
                          <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                            <Icon className="text-white" size={24} />
                          </div>
                          <h3 className="text-xl font-black text-slate-900 mb-2">{item.title}</h3>
                          <p className="text-slate-600 leading-relaxed">{item.description}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* CTA (hero style) */}
              <div
                className={`mt-12 transition-all duration-700 ${
                  section7.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '600ms' }}
              >
                <div className="flex justify-center">
                  <HeroCTA />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 8 */}
        <section
  ref={section8.ref}
  className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950"
>
  {/* overlays must NOT steal clicks */}
  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-slate-900/60 pointer-events-none" />
  <div
    className="absolute inset-0 opacity-[0.04] pointer-events-none"
    style={{
      backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
      backgroundSize: '32px 32px'
    }}
  />

  {/* content should be above overlays */}
  <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            className={`text-center px-8 py-10 md:py-12 transition-all duration-700 ${
              section8.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
            style={{ transitionDelay: `${i * 150}ms` }}
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 mb-6 transition-all duration-500">
              <Icon size={28} className="text-blue-400" />
            </div>
            <div
              className={`text-4xl font-black bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent mb-4 transition-all duration-700 ${
                section8.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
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

    {/* CTA (hero style) - now clickable and not washed out */}
    <div className="mt-12 md:mt-16 flex justify-center">
      <HeroCTA className="max-w-[420px]" />
    </div>
  </div>

  {/* wave stays on top visually but doesn't block clicks */}
  <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
    <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none" className="w-full h-20">
      <path d="M0,100 L0,0 C360,80 1080,80 1440,0 L1440,100 Z" fill="rgb(249 250 251)" />
    </svg>
  </div>
</section>

        {/* Reviews */}
        <section className="py-20 bg-slate-50">
          
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-teal-500/10 via-cyan-500/10 to-blue-500/10 rounded-[2rem] blur-2xl" />
              
                <GoogleReviews />
              
            </div>

            {/* CTA (hero style) */}
            
          
        </section>

        {/* CTA scroll target */}
        <section id="contact">
          <ReviewsAndMap />

          {/* CTA (hero style) */}
          
        </section>
      </main>

      <Footer />
    </div>
  );
}