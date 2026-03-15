import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import BookingCalendar from '../components/BookingCalendar';
import GoogleReviews from '../components/GoogleReviews';
import ConsultationModal from '../components/ConsultationModal';
import ReviewsAndMap from '../components/ReviewsAndMap';
import {
  Heart,
  Award,
  Target,
  Sparkles,
  Activity,
  Clock as ClockIcon,
  Smile,
  Monitor,
  Dumbbell,
  Brain,
  Phone,
  ChevronDown,
  Star,
  Users,
  Zap,
  ArrowRight,
  Play,
  CalendarDays,
  AlertTriangle,
  Gift,
  X,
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

export default function MasazaLeda() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0); // kept (used elsewhere maybe), but hero no longer depends on it
  const [isModalOpen, setIsModalOpen] = useState(false);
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
      <ConsultationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      <main className="pt-20">
        {/* HERO (Hero2 content restyled to Hero1 composition) */}


<section className="relative min-h-[90vh] flex items-center overflow-hidden">
  {/* Base gradient: slight teal lean, not loud */}
  <div className="absolute inset-0 bg-gradient-to-br from-slate-600 via-blue-800 to-slate-700" />

  {/* Background photo wash: modest green pop */}
  <div
    className="absolute inset-0 opacity-35"
    style={{
      backgroundImage: `url('https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=1920')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      filter: 'brightness(1.095) saturate(1.105) grayscale(57%)',
    }}
  />

  {/* Overlay: hint of teal in the shadows (subtle) */}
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
          {/* Brand chip: nudged slightly greener */}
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
          <span className="text-white">Masaža leđa za </span>
          {/* Gradient: subtle teal blend (middle) */}
          <span className="bg-gradient-to-r from-teal-200 via-cyan-200 to-blue-200 bg-clip-text text-transparent">
            olakšanje
          </span>
        </h1>

        <h2
          className={`text-2xl md:text-3xl font-bold text-blue-100 mb-5 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '600ms' }}
        >
          Napetost u leđima, vratu i ramenima ne mora biti “normalna”.
        </h2>

        <p
          className={`text-lg text-blue-100/90 leading-relaxed max-w-xl mb-10 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '700ms' }}
        >
          Ako te leđa bole svakog jutra, vrijeme je za tretman koji se prilagođava tvom tijelu.
          Ciljani rad na napetim mišićima, bez “spa” pristupa, s ciljem vidljivog olakšanja.
        </p>

        {/* CTAs: shift from cyan->blue to teal->cyan (middle pop) */}
        <div
          className={`flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '800ms' }}
        >
          <a
            href="#rezervacija"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg shadow-teal-500/30 hover:shadow-xl hover:shadow-teal-500/40 hover:-translate-y-0.5 transition-all duration-300"
          >
            <CalendarDays size={20} />
            Rezerviraj termin
          </a>

          <a
            href="tel:+385923817208"
            className="flex items-center gap-2 text-teal-200 font-semibold hover:text-cyan-200 transition-colors duration-300"
          >
            <Phone size={18} />
            092 3817 208
          </a>
        </div>

        {/* stats: cyan + tiny teal */}
        <div
          className={`grid grid-cols-3 gap-4 max-w-xl transition-all duration-700 ${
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
              <div key={i} className="rounded-2xl border border-white/15 bg-white/5 backdrop-blur-md px-4 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500/22 to-blue-500/22 border border-white/10 flex items-center justify-center">
                    <Icon size={18} className="text-teal-200" />
                  </div>
                  <div className="leading-tight">
                    <div className="text-xl font-black text-white">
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
          Ciljani tretman, bez kompliciranja
        </div>
      </div>

      {/* RIGHT collage: glow middle strength */}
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
              src="https://images.pexels.com/photos/3757952/pexels-photo-3757952.jpeg?auto=compress&cs=tinysrgb&w=1920"
              alt="Relaxing back massage"
              className="w-full h-[420px] object-cover"
            />
          </div>

          <div
            className={`absolute -top-5 -right-5 w-28 h-28 rounded-2xl overflow-hidden shadow-xl border-4 border-white transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0 rotate-0' : 'opacity-0 -translate-y-4 rotate-6'
            }`}
            style={{ transitionDelay: '900ms' }}
          >
            <img
              src="/masaza2.webp"
              alt=""
              className="w-full h-full object-cover"
            />
          </div>

          <div
            className={`absolute -bottom-4 -left-4 w-32 h-32 rounded-2xl overflow-hidden shadow-xl border-4 border-white transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0 rotate-0' : 'opacity-0 translate-y-4 -rotate-6'
            }`}
            style={{ transitionDelay: '1000ms' }}
          >
            <img
              src="/masaza4.webp"
              alt=""
              className="w-full h-full object-cover"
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
              <div className="text-xs text-slate-500 font-medium">pristup prilagođen tebi</div>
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

        {/* PERSONALIZED EXPERIENCE */}
        <section ref={experienceSection.ref} className="relative py-32 bg-gradient-to-br from-slate-50 via-white to-teal-50/30 overflow-hidden">
          {/* Background Graphics */}
          <div className="absolute inset-0 pointer-events-none">
            <div className={`absolute top-20 right-20 w-[600px] h-[600px] bg-gradient-to-bl from-teal-200/40 via-cyan-100/30 to-transparent rounded-full blur-3xl transition-all duration-1500 ${experienceSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
            <div className={`absolute -bottom-20 -left-20 w-[500px] h-[500px] bg-gradient-to-tr from-blue-200/30 via-cyan-100/20 to-transparent rounded-full blur-3xl transition-all duration-1500 delay-300 ${experienceSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />

            {/* Geometric Shapes */}
            <div className={`absolute top-32 left-[15%] w-20 h-20 border-2 border-teal-300/40 rounded-2xl rotate-12 transition-all duration-1000 ${experienceSection.isVisible ? 'opacity-100 rotate-12' : 'opacity-0 rotate-45'}`} />
            <div className={`absolute top-48 right-[10%] w-16 h-16 bg-gradient-to-br from-cyan-400/20 to-teal-400/20 rounded-full transition-all duration-1000 delay-200 ${experienceSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`} />
            <div className={`absolute bottom-40 right-[20%] w-12 h-12 border-2 border-cyan-300/30 rounded-lg -rotate-12 transition-all duration-1000 delay-400 ${experienceSection.isVisible ? 'opacity-100 -rotate-12' : 'opacity-0 rotate-45'}`} />
            <div className={`absolute bottom-32 left-[25%] w-8 h-8 bg-gradient-to-br from-teal-400/30 to-emerald-400/30 rounded-full transition-all duration-1000 delay-500 ${experienceSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`} />

            {/* Dotted Pattern */}
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.03]" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }} />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Side - Images */}
              <div className={`relative transition-all duration-1000 ${experienceSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
                <div className="relative">
                  {/* Main Image */}
                  <div className={`relative z-10 transition-all duration-700 ${experienceSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                    style={{ transitionDelay: '200ms' }}
                  >
                    <div className="absolute -inset-4 bg-gradient-to-r from-teal-500/20 via-cyan-500/20 to-blue-500/20 rounded-[2rem] blur-2xl" />
                    <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white">
                      <img
                        src="/masaza3.webp"
                        alt="Professional back massage treatment"
                        className="w-full h-[400px] object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-teal-900/30 via-transparent to-transparent" />
                    </div>
                  </div>

                  {/* Floating Secondary Image */}
                  <div className={`absolute -bottom-8 -right-8 w-48 h-48 z-20 transition-all duration-700 ${experienceSection.isVisible ? 'opacity-100 translate-y-0 rotate-0' : 'opacity-0 translate-y-12 rotate-6'}`}
                    style={{ transitionDelay: '400ms' }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl rotate-6 shadow-xl" />
                    <div className="relative rounded-2xl overflow-hidden border-4 border-white shadow-xl -rotate-3">
                      <img
                        src='/masaza1.webp'
                        alt="Therapist hands"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Floating Third Image */}
                  <div className={`absolute -top-6 -left-6 w-36 h-36 z-20 transition-all duration-700 ${experienceSection.isVisible ? 'opacity-100 translate-y-0 rotate-0' : 'opacity-0 -translate-y-12 -rotate-6'}`}
                    style={{ transitionDelay: '500ms' }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl -rotate-6 shadow-xl" />
                    <div className="relative rounded-2xl overflow-hidden border-4 border-white shadow-xl rotate-3">
                      <img
                        src="/masaza1.webp"
                        alt="Relaxation"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Floating Badge */}
                  <div className={`absolute top-1/2 -right-4 transform -translate-y-1/2 z-30 transition-all duration-700 ${experienceSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}
                    style={{ transitionDelay: '600ms' }}
                  >
                    <div className="bg-white rounded-2xl p-4 shadow-2xl border border-slate-100">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center">
                          <Heart className="text-white" size={24} />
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

              {/* Right Side - Content */}
              <div className={`transition-all duration-1000 ${experienceSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
                <div className={`inline-flex items-center gap-2 bg-gradient-to-r from-teal-100 to-cyan-100 px-5 py-2.5 rounded-full mb-6 border border-teal-200 transition-all duration-500 ${experienceSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
                  style={{ transitionDelay: '100ms' }}
                >
                  <Sparkles size={16} className="text-teal-600" />
                  <span className="text-teal-700 font-semibold text-sm tracking-wide">VIŠE OD OBIČNE MASAŽE</span>
                </div>

                <h2 className={`text-4xl md:text-5xl font-black text-slate-800 mb-8 leading-tight transition-all duration-700 ${experienceSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: '200ms' }}
                >
                  Ciljani tretman prilagođen{' '}
                  <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">tvom tijelu</span>
                </h2>

                <div className="space-y-8">
                  {[
                    {
                      title: 'Prilagođavamo se tebi, ne obrnuto',
                      description: 'Rezervirajte svoj termin, uz personalizirani i pažljivo osmišljen tretman.',
                      color: 'from-teal-600 to-cyan-600',
                      delay: 300
                    },
                    {
                      title: 'Ovo nije samo opuštanje',
                      description: 'Već ciljani tretman za napetost u leđima, vratu i ramenima.',
                      color: 'from-teal-600 to-cyan-600',
                      delay: 300
                    },
                    {
                      title: 'Prvo slušamo, pa djelujemo',
                      description: 'Terapeut procjenjuje gdje je napetost najveća i prilagođava tretman baš tebi.',
                      color: 'from-cyan-600 to-blue-600',
                      delay: 400
                    },
                    {
                      title: 'Dubinsko olakšanje, bez neugode',
                      description: 'Ciljane, precizne tehnike prodiru duboko u mišiće i oslobađaju kroničnu ukočenost.',
                      color: 'from-blue-600 to-teal-600',
                      delay: 500
                    },
                    {
                      title: 'Osjeti razliku već nakon prvog dolaska',
                      description: 'Veća pokretljivost, manji osjećaj napetosti i tijelo koje napokon surađuje s tobom.',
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

        {/* TARGET AUDIENCE */}
        <section ref={targetSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-blue-800 via-slate-900 to-slate-950">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-15"
            style={{ backgroundImage: 'url(https://images.pexels.com/photos/4506109/pexels-photo-4506109.jpeg?auto=compress&cs=tinysrgb&w=1920)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 via-transparent to-slate-900/60" />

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
              <span className="inline-block text-blue-400 font-medium text-sm tracking-widest uppercase mb-4">Idealno za vas</span>
              <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-5 transition-all duration-700 ${targetSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '100ms' }}
              >
                Kome je namijenjena masaža leđa?
              </h2>
              <p className={`text-slate-300 text-lg max-w-2xl mx-auto transition-all duration-700 ${targetSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '200ms' }}
              >
                Prepoznajte se u jednoj od situacija i napravite prvi korak prema olakšanju:
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-14">
              {[
                {
                  icon: Dumbbell,
                  title: 'Aktivni pojedinci',
                  description: 'Za one koji žele poboljšati zdravlje i funkcionalnost mišića i zglobova',
                  color: 'from-blue-500 to-blue-600',
                  iconBg: 'bg-blue-500/20',
                  iconColor: 'text-blue-400'
                },
                {
                  icon: Monitor,
                  title: 'Uredski radnici',
                  description: 'Za one koji često sjede, osjećaju napetost u vratu, ramenima ili leđima',
                  color: 'from-teal-500 to-teal-600',
                  iconBg: 'bg-teal-500/20',
                  iconColor: 'text-teal-400'
                },
                {
                  icon: Brain,
                  title: 'Stres i napetost',
                  description: 'Za one koji zbog stresa osjećaju pritisak u području glave, vrata ili kralježnice',
                  color: 'from-sky-500 to-sky-600',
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
                Ako ste često ukočeni, pod stresom ili sjedite satima — ovo je za vas.
              </p>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none" className="w-full h-20">
              <path d="M0,100 L0,0 C360,80 1080,80 1440,0 L1440,100 Z" fill="white" />
            </svg>
          </div>
        </section>

        {/* BOOKING CALENDAR */}
        <section ref={bookingSection.ref} id="rezervacija" className="relative py-32 overflow-hidden bg-white">
          <div className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-blue-100 to-transparent rounded-full blur-3xl transition-all duration-1000 ${bookingSection.isVisible ? 'opacity-100' : 'opacity-0'}`} />
          <div className={`absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-teal-100 to-transparent rounded-full blur-3xl transition-all duration-1000 delay-500 ${bookingSection.isVisible ? 'opacity-100' : 'opacity-0'}`} />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div className={`transition-all duration-1000 ${bookingSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
                <div className={`inline-flex items-center gap-2 bg-gradient-to-r from-teal-100 to-cyan-100 px-5 py-2.5 rounded-full mb-8 border border-teal-200 transition-all duration-500 ${bookingSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
                  style={{ transitionDelay: '100ms' }}
                >
                  <CalendarDays size={16} className="text-teal-600" />
                  <span className="text-teal-700 font-semibold text-sm tracking-wide">ONLINE REZERVACIJA</span>
                </div>
                <h2 className={`text-4xl md:text-5xl font-black text-slate-800 mb-6 transition-all duration-700 ${bookingSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: '200ms' }}
                >
                  Rezervirajte svoj{' '}
                  <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent">termin online</span>
                </h2>
                <p className={`text-xl text-slate-600 mb-10 leading-relaxed transition-all duration-700 ${bookingSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: '300ms' }}
                >
                  Odaberite datum i vrijeme koje vam najbolje odgovara. Potvrdu rezervacije dobit ćete putem email-a ili SMS-a.
                </p>

                <div className="space-y-5">
                  <div className={`flex items-center gap-5 bg-gradient-to-r from-slate-50 to-blue-50 rounded-2xl p-5 border border-slate-100 transition-all duration-700 ${bookingSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}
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

                  <div className={`flex items-center gap-5 bg-gradient-to-r from-teal-50 to-emerald-50 rounded-2xl p-5 border border-teal-100 transition-all duration-700 ${bookingSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}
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

                  <div className={`flex items-center gap-5 bg-gradient-to-r from-slate-50 to-teal-50 rounded-2xl p-5 border border-slate-100 transition-all duration-700 ${bookingSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}
                    style={{ transitionDelay: '600ms' }}
                  >
                    <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                      <Phone size={26} className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-lg">Imate pitanja?</h4>
                      <p className="text-slate-500">Nazovite nas na <a href="tel:+385923817208" className="text-blue-600 font-semibold hover:underline">092 3817 208</a></p>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`transition-all duration-1000 ${bookingSection.isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95'}`}
                style={{ transitionDelay: '300ms' }}
              >
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/10 via-cyan-500/10 to-teal-500/10 rounded-3xl blur-xl" />
                  <div className="relative">
                    <BookingCalendar serviceType="masaza-leda" serviceName="Masaža leđa" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-slate-50" />
        </section>

        {/* WHAT TO EXPECT - CYAN THEME WITH GRAPHICS */}
        <section ref={expectSection.ref} className="relative overflow-hidden">
          {/* Top Wave Divider */}
          <div className="relative h-20 bg-white">
            <svg viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none" className="absolute bottom-0 w-full h-20">
              <path d="M0,80 C480,80 480,0 720,0 C960,0 960,80 1440,80 L1440,80 L0,80 Z" fill="#0e7490" />
            </svg>
          </div>

          {/* Main Section */}
          <div className="relative bg-cyan-700 py-24">
            {/* Background Graphics */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-600/60 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-sky-600/50 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
              <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-teal-600/40 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />

              {/* Decorative circles */}
              <div className="absolute top-20 right-[15%] w-32 h-32 border border-white/10 rounded-full" />
              <div className="absolute top-32 right-[12%] w-20 h-20 border border-white/5 rounded-full" />
              <div className="absolute bottom-24 left-[10%] w-40 h-40 border border-white/10 rounded-full" />
              <div className="absolute bottom-40 left-[15%] w-16 h-16 border border-white/5 rounded-full" />

              {/* Dot pattern */}
              <div className="absolute inset-0 opacity-[0.04]" style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                backgroundSize: '32px 32px'
              }} />
            </div>

            <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Main Content - Split Layout */}
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                {/* Left - Typography */}
                <div className={`transition-all duration-1000 ${expectSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
                  <div className={`inline-flex items-center gap-2 mb-6 transition-all duration-500 ${expectSection.isVisible ? 'opacity-100' : 'opacity-0'}`}>
                    <div className="h-px w-8 bg-cyan-200" />
                    <span className="text-cyan-100 font-semibold text-sm tracking-widest uppercase">Rezultati</span>
                  </div>

                  <h2 className={`text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-[1.1] transition-all duration-700 ${expectSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                    style={{ transitionDelay: '100ms' }}
                  >
                    Osjeti tijelo koje napokon{' '}
                    <span className="bg-gradient-to-r from-cyan-200 to-sky-200 bg-clip-text text-transparent">surađuje s tobom</span>
                  </h2>

                  <p className={`text-lg text-cyan-50/90 leading-relaxed mb-8 transition-all duration-700 ${expectSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                    style={{ transitionDelay: '200ms' }}
                  >
                    Običan odmor nije dovoljan kada te leđa bole tjednima. Naši tretmani osmišljeni su za osobe koje svakodnevno balansiraju između poslovnih obaveza i privatnog života.
                  </p>

                  <div className={`border-l-4 border-cyan-300 pl-6 transition-all duration-700 ${expectSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                    style={{ transitionDelay: '300ms' }}
                  >
                    <p className="text-xl text-white font-medium leading-relaxed">
                      "Tretman je ugodan, a rezultat <span className="text-cyan-200 font-bold">moćan</span>."
                    </p>
                    <p className="text-cyan-200 mt-2">Kao da si svojim leđima dala novu priliku.</p>
                  </div>
                </div>

                {/* Right - Benefits List */}
                <div className={`transition-all duration-1000 ${expectSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}
                  style={{ transitionDelay: '200ms' }}
                >
                  <div className="space-y-7">
                    {[
                      { icon: Activity, text: 'Lakše ustajanje, manje težine u ramenima i vratu', color: 'text-cyan-100' },
                      { icon: Zap, text: 'Više energije i koncentracije već nakon prvog dolaska', color: 'text-sky-200' },
                      { icon: Heart, text: 'Bolja pokretljivost bez straha od pogoršanja', color: 'text-teal-200' },
                      { icon: Smile, text: 'Pravi odmor - makar na sat vremena', color: 'text-emerald-200' }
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

          {/* Bottom Wave Divider */}
          <div className="relative h-20 bg-white">
            <svg viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none" className="absolute top-0 w-full h-20">
              <path d="M0,0 C480,0 480,80 720,80 C960,80 960,0 1440,0 L1440,0 L0,0 Z" fill="#0e7490" />
            </svg>
          </div>
        </section>

        {/* WHY US - EXCITING REDESIGN */}
        <section ref={whyUsSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-50 via-cyan-50 to-teal-50">
          {/* Background Elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-cyan-200/40 to-transparent rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-teal-200/40 to-transparent rounded-full blur-3xl" />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Header - Left aligned with big number */}
            <div className="grid lg:grid-cols-12 gap-12 items-start mb-16">
              <div className={`lg:col-span-5 transition-all duration-700 ${whyUsSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
                <div className="inline-flex items-center gap-2 mb-4">
                  <div className="w-8 h-1 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full" />
                  <span className="text-cyan-700 font-bold text-sm tracking-widest uppercase">Zašto mi</span>
                </div>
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

            {/* Feature Cards with Images */}
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Target,
                  title: 'Specijalizirani za tvoje probleme',
                  description: 'Za probleme uzrokovane dugotrajnim sjedenjem i stresom',
                  titleColor: 'text-cyan-600',
                  accent: 'bg-cyan-500',
                  image: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=600',
                  number: '01'
                },
                {
                  icon: Users,
                  title: 'Profesionalni terapeuti',
                  description: 'Koji slušaju, prilagođavaju se i daju rezultate',
                  titleColor: 'text-teal-600',
                  accent: 'bg-teal-500',
                  image: 'https://images.pexels.com/photos/5793687/pexels-photo-5793687.jpeg?auto=compress&cs=tinysrgb&w=600',
                  number: '02'
                },
                {
                  icon: Heart,
                  title: 'Sigurna atmosfera',
                  description: 'Gdje se osjećaš poštovano i shvaćeno',
                  titleColor: 'text-emerald-600',
                  accent: 'bg-emerald-500',
                  image: '/prostor.webp',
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

            {/* Bottom Quote with Emphasis */}
            <div className={`mt-16 text-center transition-all duration-700 ${whyUsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: '800ms' }}
            >
              <div className="inline-block bg-gradient-to-r from-cyan-500 via-teal-500 to-emerald-500 rounded-2xl p-1">
                <div className="bg-white rounded-xl px-8 py-6">
                  <p className="text-xl md:text-2xl font-bold text-slate-800">
                    <span className="text-2xl md:text-3xl font-black bg-gradient-to-r from-cyan-600 to-teal-600 bg-clip-text text-transparent">Ovo nije wellness masaža.</span>
                    <br className="md:hidden" />
                    <span className="md:ml-2">Ovo je mjesto gdje se napokon brineš za sebe na način koji djeluje.</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* URGENCY BUILDER - EMOTIONAL & PAINFUL */}
        <section ref={urgencySection.ref} className="relative py-32 overflow-hidden bg-gradient-to-b from-white via-amber-50/30 to-rose-50/30">
          <div className={`absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-amber-200/60 to-transparent rounded-full blur-3xl transition-all duration-1000 ${urgencySection.isVisible ? 'opacity-100' : 'opacity-0'}`} />
          <div className={`absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-rose-200/60 to-transparent rounded-full blur-3xl transition-all duration-1000 delay-500 ${urgencySection.isVisible ? 'opacity-100' : 'opacity-0'}`} />
          <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-orange-100/40 to-transparent rounded-full blur-3xl transition-all duration-1000 delay-300 ${urgencySection.isVisible ? 'opacity-100' : 'opacity-0'}`} />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Dramatic Header */}
            <div className="text-center mb-16">
              <div className={`inline-flex items-center gap-3 bg-gradient-to-r from-amber-500 to-rose-500 px-6 py-3 rounded-full mb-8 shadow-lg transition-all duration-700 ${urgencySection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
                <AlertTriangle size={20} className="text-white animate-pulse" />
                <span className="text-white font-bold text-sm tracking-widest uppercase">Vrijeme ne čeka</span>
                <AlertTriangle size={20} className="text-white animate-pulse" />
              </div>

              <h2 className={`text-4xl md:text-5xl lg:text-6xl font-black text-slate-800 mb-6 transition-all duration-700 ${urgencySection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                style={{ transitionDelay: '150ms' }}
              >
                Što ako još malo{' '}
                <span className="relative">
                  <span className="bg-gradient-to-r from-amber-600 via-orange-500 to-rose-600 bg-clip-text text-transparent">pričekaš?</span>
                  <span className="absolute -bottom-2 left-0 right-0 h-2 bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 rounded-full opacity-60" />
                </span>
              </h2>

              <p className={`text-xl md:text-2xl text-slate-600 max-w-2xl mx-auto transition-all duration-700 ${urgencySection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '250ms' }}
              >
                Svaki dan odgađanja je dan koji tvoje tijelo <span className="font-bold text-rose-600">pamti</span>.
              </p>
            </div>

            {/* The Excuses - Dramatic Cards */}
            <div className={`mb-16 transition-all duration-700 ${urgencySection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: '350ms' }}
            >
              <p className="text-center text-lg text-slate-500 mb-6 font-medium">Zvuči poznato?</p>
              <div className="flex flex-wrap justify-center gap-4">
                {[
                  '"Nemam sad vremena..."',
                  '"Možda će samo proći..."',
                  '"Nije još toliko strašno..."',
                  '"Krenut ću sljedeći tjedan..."'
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

            {/* The Pain Journey - Timeline */}
<div
  className={`relative mb-16 transition-all duration-700 ${
    urgencySection.isVisible ? "opacity-100" : "opacity-0"
  }`}
  style={{ transitionDelay: "500ms" }}
>
  {/* center vertical line (desktop only) */}
  <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-amber-300 via-orange-400 to-rose-500 rounded-full hidden md:block" />

  <div className="space-y-8 md:space-y-0 md:grid md:grid-cols-3 md:gap-8">
    {[
      {
        time: "Danas",
        title: "Mala neugodnost",
        description: '"Ma nije to ništa, proći će samo od sebe..."',
        image: "https://cdn.pixabay.com/photo/2024/07/28/11/31/ai-generated-8927202_1280.png?auto=compress&cs=tinysrgb&w=600",
        color: "from-amber-400 to-amber-500",
        borderColor: "border-amber-400",
        bgColor: "bg-amber-50",
      },
      {
        time: "Za mjesec dana",
        title: "Svakodnevna bol",
        description:
          "Budiš se ukočen. Svaki pokret podsjeća da nešto nije u redu. Posao trpi, raspoloženje pada.",
        image: "https://images.pexels.com/photos/6542688/pexels-photo-6542688.jpeg?auto=compress&cs=tinysrgb&w=600",
        color: "from-orange-400 to-orange-500",
        borderColor: "border-orange-400",
        bgColor: "bg-orange-50",
      },
      {
        time: "Za 6 mjeseci",
        title: "Kronični problem",
        description:
          "Fizikalna terapija. Injekcije. Možda operacija. Tisuće eura. Mjeseci oporavka. Je li vrijedno čekanja?",
        image: "/injekcija.webp",
        color: "from-rose-400 to-rose-500",
        borderColor: "border-rose-400",
        bgColor: "bg-rose-50",
      },
    ].map((stage, index) => (
      <div
        key={index}
        className={`relative transition-all duration-700 ${
          urgencySection.isVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-16"
        }`}
        style={{ transitionDelay: `${600 + index * 200}ms` }}
      >
        <div
          className={`${stage.bgColor} rounded-3xl p-8 border-2 ${stage.borderColor} shadow-xl h-full`}
        >
          {/* IMAGE (replaces emoji icon) */}
          <div className="flex justify-center mb-4">
            <div className="relative h-64 w-64 rounded-2xl overflow-hidden ring-1 ring-black/10 shadow-md">
              <img
                src={stage.image}
                alt={stage.title}
                className="h-full w-full object-cover"
                loading="lazy"
                onError={(e) => {
                  // optional: helps you quickly notice broken paths
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
          </div>

          <div
            className={`inline-block bg-gradient-to-r ${stage.color} text-white text-sm font-bold px-4 py-1.5 rounded-full mb-4`}
          >
            {stage.time}
          </div>

          <h3 className="text-2xl font-black text-slate-800 mb-3">
            {stage.title}
          </h3>
          <p className="text-slate-600 text-lg leading-relaxed">
            {stage.description}
          </p>
        </div>

        {/* arrow between cards (desktop only) */}
        {index < 2 && (
          <div className="hidden md:flex absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
            <ArrowRight size={32} className="text-orange-400" />
          </div>
        )}
      </div>
    ))}
  </div>
</div>


            {/* The Breaking Point */}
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
                      Ne spavaš dobro
                    </span>
                    <span className="flex items-center gap-2">
                      <X size={20} className="text-rose-500" />
                      Nisi prisutan/na s obitelji
                    </span>
                    <span className="flex items-center gap-2">
                      <X size={20} className="text-rose-500" />
                      Propuštaš život
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* The Hope - CTA */}
            <div className={`max-w-3xl mx-auto transition-all duration-700 ${urgencySection.isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95'}`}
              style={{ transitionDelay: '1000ms' }}
            >
              <div className="relative bg-gradient-to-br from-teal-500 via-emerald-500 to-cyan-500 rounded-3xl p-1 shadow-2xl">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white px-6 py-2 rounded-full shadow-lg border-2 border-teal-200">
                  <p className="text-teal-700 font-black text-sm uppercase tracking-wider">Ali ne mora biti tako</p>
                </div>
                <div className="bg-gradient-to-br from-teal-500 via-emerald-500 to-cyan-500 rounded-[22px] px-8 py-10 md:px-12 text-center text-white">
                  <h3 className="text-3xl md:text-4xl font-black mb-4">
                    Danas možeš napraviti prvi korak
                  </h3>
                  <p className="text-xl text-white/90 mb-8 max-w-xl mx-auto">
                    Za 30-60 minuta možeš osjetiti olakšanje koje čekaš mjesecima. Zašto čekati da bude gore?
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                      <a
                        href="#rezervacija"
                        className={`group inline-flex items-center justify-center gap-3 bg-white text-cyan-800 font-bold py-4 px-8 rounded-xl transition-all duration-300 shadow-lg shadow-black/20 hover:shadow-black/30 hover:scale-105 ${
                          expectSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                        }`}
                        style={{ transitionDelay: '750ms' }}
                      >
                        <CalendarDays size={20} />
                        <span>Rezerviraj termin</span>
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                      </a>

                      <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-6 py-4 rounded-xl">
                        <Sparkles size={20} className="text-yellow-300" />
                        <span className="font-bold text-white">+ BESPLATNA limfna drenaža</span>
                      </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-slate-50" />
        </section>

        {/* TESTIMONIALS */}
        
        
                <section className="relative py-20 overflow-hidden bg-white">
                  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <GoogleReviews />
                  </div>
                </section>

        {/* CTA - UPUTE DO NAS */}
        <ReviewsAndMap/>

        {/* OTHER SERVICES */}
        <section ref={otherServicesSection.ref} className="relative pt-32 pb-24 overflow-hidden bg-white">
          <div className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-teal-100/50 to-transparent rounded-full blur-3xl transition-all duration-1000 ${otherServicesSection.isVisible ? 'opacity-100' : 'opacity-0'}`} />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`text-center mb-12 transition-all duration-700 ${otherServicesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-12'}`}>
              <h2 className={`text-3xl md:text-4xl font-black text-slate-800 mb-4 transition-all duration-700 ${otherServicesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                Ne tražite masažu leđa?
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

            <div
  className={`mt-12 text-center transition-all duration-700 ${
    otherServicesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
  }`}
  style={{ transitionDelay: '600ms' }}
>
  <Link
    to="/masaza"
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
