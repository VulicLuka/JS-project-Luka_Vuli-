import { useState, useEffect, useRef } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { Heart, Award, Target, Sparkles, ArrowRight,Phone, CalendarDays, Clock as ClockIcon, Gift } from 'lucide-react';
import GoogleReviews from '../components/GoogleReviews';
import BookingCalendar from '../components/BookingCalendar';
import ReviewsAndMap from '../components/ReviewsAndMap';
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

export default function TretmaniLicaPage() {
  const [isVisible, setIsVisible] = useState(false);
  const gridSection = useScrollAnimation(0.1);
  const expertiseSection = useScrollAnimation(0.1);
  const bookingSection = useScrollAnimation(0.15);
  const otherServicesSection = useScrollAnimation(0.15);
  useEffect(() => {
    setIsVisible(true);
  }, []);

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
              backgroundImage: `url('https://images.pexels.com/photos/9335961/pexels-photo-9335961.jpeg?auto=compress&cs=tinysrgb&w=1920')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              
              filter: 'brightness(1.07) saturate(1.06) grayscale(60%)',
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-slate-800/45" />

          <div className={`absolute top-20 left-[8%] w-16 h-16 rounded-2xl border-2 border-blue-300/30 -rotate-12 transition-all duration-[1500ms] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'}`} />
          <div className={`absolute bottom-28 right-[12%] w-5 h-5 bg-blue-400/40 rounded-full transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`} />
          <div className={`absolute top-[35%] left-[3%] w-4 h-4 bg-cyan-300/30 rounded-full transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`} />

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
                  <span className="bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent">lica</span>
                </h1>

                <h2 className={`text-2xl md:text-3xl font-bold text-blue-100 mb-5 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: '600ms' }}
                >
                  Osvježite i obnovite vašu kožu
                </h2>

                <p className={`text-lg text-blue-200 leading-relaxed max-w-xl mb-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: '700ms' }}
                >
                  Profesionalni tretmani lica koji će vašu kožu učiniti blistavom, zdravom i mladolikom. Naši stručnjaci pažljivo biraju tretmane prema vašim potrebama, pružajući sigurnost i vidljive rezultate.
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
                  Vrhunska njega lica za zdravu i blistavu kožu
                </div>
              </div>

              <div className={`relative transition-all duration-[1200ms] ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}
                style={{ transitionDelay: '500ms' }}
              >
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-br from-teal-200/40 to-cyan-200/40 rounded-[2rem] blur-2xl" />
                  <div className="relative rounded-[1.5rem] overflow-hidden shadow-2xl shadow-teal-900/15 border-2 border-white/60">
                    <img
                      src="https://images.pexels.com/photos/3997993/pexels-photo-3997993.jpeg?auto=compress&cs=tinysrgb&w=1920"
                      alt=""
                      className="w-full h-[420px] object-cover"
                    />
                  </div>

                  <div className={`absolute -top-5 -right-5 w-28 h-28 rounded-2xl overflow-hidden shadow-xl border-4 border-white transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0 rotate-0' : 'opacity-0 -translate-y-4 rotate-6'}`}
                    style={{ transitionDelay: '900ms' }}
                  >
                    <img
                      src="https://images.pexels.com/photos/5659014/pexels-photo-5659014.jpeg?auto=compress&cs=tinysrgb&w=400"
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className={`absolute -bottom-4 -left-4 w-32 h-32 rounded-2xl overflow-hidden shadow-xl border-4 border-white transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0 rotate-0' : 'opacity-0 translate-y-4 -rotate-6'}`}
                    style={{ transitionDelay: '1000ms' }}
                  >
                    <img
                      src="https://images.pexels.com/photos/5659015/pexels-photo-5659015.jpeg?auto=compress&cs=tinysrgb&w=400"
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className={`absolute bottom-8 right-4 lg:-right-8 bg-white/95 backdrop-blur-md rounded-2xl px-5 py-3 shadow-xl border border-teal-100 flex items-center gap-3 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                    style={{ transitionDelay: '1100ms' }}
                  >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center">
                      <Heart className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-lg font-black text-slate-800">100%</div>
                      <div className="text-xs text-slate-500 font-medium">Individualan pristup</div>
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

        {/* EXPERTISE STATS */}
        <section ref={expertiseSection.ref} className="relative py-24 overflow-hidden bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: Heart, title: 'Specijalizirani smo za profesionalne tretmane lica', desc: 'Svaki pristup prilagođen je potrebama kože, s naglaskom na dugoročne rezultate', num: '6000+ klijenata' },
                { icon: Award, title: 'godina iskustva', desc: 'Iz područja masaža, sporta i estetike s dokazanim rezultatima', num: '25+' },
                { icon: Target, title: 'Individualan pristup', desc: 'Za svakog klijenta prema željama i potrebama, s motivacijom i podrškom za ostvarenje postavljenih ciljeva', num: '100%' },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={i}
                    className={`relative bg-white rounded-[1.5rem] p-8 shadow-lg shadow-slate-900/5 border border-slate-100/80 text-center transition-all duration-500 ${expertiseSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                    style={{ transitionDelay: `${i * 150}ms` }}
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-500 mb-6 shadow-lg shadow-teal-500/25">
                      <Icon size={28} className="text-white" />
                    </div>
                    <div className={`text-4xl md:text-5xl font-black bg-gradient-to-r from-teal-600 to-cyan-500 bg-clip-text text-transparent mb-4 transition-all duration-700 ${expertiseSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}
                      style={{ transitionDelay: `${i * 150 + 200}ms` }}
                    >
                      {item.num}
                    </div>
                    <h3 className="text-lg font-bold text-slate-800 mb-3">{item.title}</h3>
                    <p className="text-slate-500 leading-relaxed text-sm">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        

        {/* TREATMENTS INFORMATION */}
        <section
  ref={gridSection.ref}
  className="relative py-28 bg-gradient-to-b from-white via-slate-50/30 to-white overflow-hidden"
>
  <div className="absolute inset-0 pointer-events-none">
    <div
      className={`absolute top-20 left-10 w-[500px] h-[500px] bg-gradient-to-br from-cyan-100/20 to-blue-100/30 rounded-full blur-3xl transition-all duration-[1500ms] ${
        gridSection.isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    />
    <div
      className={`absolute bottom-20 right-10 w-[400px] h-[400px] bg-gradient-to-br from-blue-100/20 to-cyan-100/20 rounded-full blur-3xl transition-all duration-[1500ms] delay-200 ${
        gridSection.isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    />
  </div>

  <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    {/* Main Headline */}
    <div
      className={`text-center mb-16 transition-all duration-700 ${
        gridSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-800 mb-6 leading-tight">
        Tretmani{' '}
        <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
          lica
        </span>
      </h2>
      <p className="text-slate-600 text-lg md:text-xl max-w-4xl mx-auto leading-relaxed">
        Tretmani masaže lica i hidratacijskih maski pomažu usporiti proces starenja kože,
        vraćajući joj mladenački sjaj i vitalnost. Masaža lica opušta mišiće, smanjuje napetost i
        poboljšava tonus za prirodno blistav izgled. Hidratacijske i regeneracijske maske bogate
        hranjivim sastojcima dubinski njeguju i revitaliziraju kožu. Redovita njega lica masažom i
        maskama održava kožu zdravom, hidratiziranom i smanjuje znakove starenja. Tretmani
        poboljšavaju teksturu kože, vraćaju elastičnost i pružaju mladenački sjaj. U našem centru
        koristimo samo kvalitetne preparate koji osiguravaju vidljive i dugotrajne rezultate.
      </p>
    </div>

    {/* Treatment Cards Grid */}
    <div className="grid md:grid-cols-2 gap-6 mb-16">
      {[
        { title: 'Masaža lica, vrata i dekoltea', icon: '💆' },
        { title: 'Paket potpune njege i revitalizacije', icon: '✨' },
        { title: 'Maska za hidrataciju kože', icon: '💧' },
        { title: 'Maska s vitaminom C za regeneraciju kože', icon: '🍊' },
      ].map((item, i) => (
        <div
          key={i}
          className={`relative bg-gradient-to-br from-white to-cyan-50/30 rounded-[1.75rem] p-8 border border-cyan-100/60 shadow-lg shadow-slate-900/5 transition-all duration-500 ${
            gridSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
          style={{ transitionDelay: `${i * 100 + 200}ms` }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 rounded-[1.75rem] opacity-0 hover:opacity-100 transition-opacity duration-500" />
          <div className="relative flex items-start gap-4">
            <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-100 to-blue-100 flex items-center justify-center text-2xl shadow-sm">
              {item.icon}
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-slate-800 leading-snug">{item.title}</h3>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-blue-400 opacity-40 rounded-b-[1.75rem]" />
        </div>
      ))}
    </div>

    {/* Detailed Information Sections */}
    <div className="space-y-8">
      {/* 1) Masaža lica, vrata i dekoltea */}
      <div
        className={`relative bg-white rounded-[2rem] p-10 border border-slate-100 shadow-xl shadow-slate-900/5 transition-all duration-700 ${
          gridSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
        style={{ transitionDelay: '400ms' }}
      >
        <div className="absolute -top-3 -left-3 w-24 h-24 bg-gradient-to-br from-cyan-400/10 to-blue-400/10 rounded-full blur-2xl" />
        <div className="relative">
          <div className="flex items-start gap-4 mb-6">
            <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/25">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-black text-slate-800 mb-2">
                MASAŽA LICA, VRATA I DEKOLTEA
              </h3>
              <p className="text-cyan-600 font-semibold text-lg">
                Ključni tretman za pomlađivanje kože
              </p>
            </div>
          </div>
          <div className="h-px bg-gradient-to-r from-transparent via-cyan-200 to-transparent mb-6" />
          <p className="text-slate-600 leading-relaxed text-base">
            Masaža lica, vrata i dekoltea jedan je od najvažnijih tretmana u anti-age njezi kože.
            Redovitom masažom potičemo mikrocirkulaciju, poboljšavamo tonus i elastičnost kože,
            zaglađujemo fine bore te kožu činimo čvršćom i svježom. Ovaj tretman pomaže usporiti
            proces starenja kože, poboljšavajući njen izgled, kvalitetu i pružajući duboku relaksaciju.
            Nježna stimulacija akupresurnih točaka smanjuje napetost mišića i opušta cijelo lice.
            Masaža lica preporučuje se već od 25. godine, jednako za žene i muškarce koji žele
            očuvati mladolik izgled i zdravu kožu.
          </p>
        </div>
      </div>

      {/* 2) Maska za lice - HIDRATACIJA */}
      <div
        className={`relative bg-gradient-to-br from-cyan-50 to-blue-50 rounded-[2rem] p-10 border border-cyan-100 shadow-xl shadow-slate-900/5 transition-all duration-700 ${
          gridSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
        style={{ transitionDelay: '500ms' }}
      >
        <div className="absolute -top-3 -right-3 w-24 h-24 bg-gradient-to-br from-blue-400/10 to-cyan-400/10 rounded-full blur-2xl" />
        <div className="relative">
          <div className="flex items-start gap-4 mb-6">
            <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center shadow-lg shadow-blue-500/25">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-black text-slate-800 mb-2">
                MASKA ZA LICE (HIDRATACIJA)
              </h3>
              <p className="text-blue-600 font-semibold text-lg">
                Profesionalna njega za hidrataciju i mladolik izgled
              </p>
            </div>
          </div>
          <div className="h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent mb-6" />
          <p className="text-slate-600 leading-relaxed text-base mb-4">
            Kako bi naša koža ostala elastična i zategnuta, trebamo voditi računa o njezi i hidrataciji.
            Hidratacija kože je nužna svakom tipu kože, bila ona normalna, masna, mješovita ili suha.
            Naše lice je izloženo svim vanjskim utjecajima – hladnoći, toplini, suncu, vjetru i smogu,
            a ako nije njegovana, koža postaje osjetljiva i dolazi do zatezanja, peckanja, svrbeža,
            suhoće i boranja, a time i procesa starenja (kolagen i elastin padaju i gubimo dio
            hijaluronske kiseline, što dovodi do prvih bora).
          </p>
          <p className="text-slate-600 leading-relaxed text-base mb-4">
            Proces starenja ne možemo spriječiti, ali ga možemo usporiti. Pravilnom njegom lica možemo
            „izbrisati" koju godinu i dobiti efekt „mlađih". Profesionalnom njegom kože, omogućujemo
            bolji izgled kože lica. Ovisno o vrsti kože i njezinim potrebama, lice njegujemo različitim
            maskama, a jedna od najčešćih i najneophodnijih je maska za hidrataciju kože. Namijenjena
            je svim tipovima kože, a najviše isušenoj i dehidriranoj koži, te umornoj koži bez sjaja.
          </p>
          <div className="bg-white/60 rounded-2xl p-6 mb-4 border border-cyan-200/40">
            <p className="text-slate-700 leading-relaxed text-base font-medium">
              <span className="font-bold text-slate-800">Zašto profesionalna maska za lice?</span>{' '}
              Profesionalne maske su koncentriranije od ostalih, kremaste strukture sa puno aktivnih
              tvari koje ostale maske NEMAJU dovoljno. Samim time prodiru u duboke slojeve kože što je
              neophodno za suhu i dehidriranu kožu. Takvom teksturom obnavljamo stanice kože –
              hidrolipidni plašt, dovodeći je u ravnotežu, potpuno je hidratiziramo i postižemo
              antioksidacijsko djelovanje, te preventivnu zaštitu.
            </p>
          </div>
          <p className="text-slate-600 leading-relaxed text-base">
            <span className="font-bold text-cyan-700">Rezultat:</span> Osvježena, meka, sjajna, svjetlija
            i mlađa koža mladenačkog i zdravog izgleda, zaštićena od svih vanjskih stresnih čimbenika.
          </p>
        </div>
      </div>

      {/* 3) Maska s vitaminom C */}
      <div
        className={`relative bg-white rounded-[2rem] p-10 border border-slate-100 shadow-xl shadow-slate-900/5 transition-all duration-700 ${
          gridSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
        style={{ transitionDelay: '600ms' }}
      >
        <div className="absolute -top-3 -right-3 w-24 h-24 bg-gradient-to-br from-blue-400/10 to-cyan-400/10 rounded-full blur-2xl" />
        <div className="relative">
          <div className="flex items-start gap-4 mb-6">
            <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center shadow-lg shadow-blue-500/25">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-black text-slate-800 mb-2">MASKA S VITAMINOM C</h3>
              <p className="text-blue-600 font-semibold text-lg">Za regeneraciju kože i anti-age njegu</p>
            </div>
          </div>
          <div className="h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent mb-6" />
          <p className="text-slate-600 leading-relaxed text-base mb-4">
            Maske s vitaminom C predstavljaju učinkovit anti-age tretman koji usporava proces starenja
            kože i pojačava njezinu vitalizaciju. Ovaj tretman dubinski regenerira i obnavlja kožu
            hranjivim nutrijentima, pružajući joj intenzivnu hidrataciju i čvrstoću. Vitamin C stvara
            zaštitni "film" koji sprječava isušivanje kože i štiti je od vanjskih štetnih utjecaja.
            Maskom se postiže zaštita staničnog procesa oksigenacije, poboljšava se elastičnost kože,
            a proces starenja se usporava, dajući licu svjež i zdrav izgled.
          </p>
          <p className="text-slate-600 leading-relaxed text-base">
            <span className="font-bold text-slate-800">Kako maska djeluje?</span> Stimulira fizičku
            regeneraciju kože, potiče sintezu kolagena i elastina, neutralizira slobodne radikale te
            djeluje kao snažan antioksidans. Osim toga, maska ima i izbjeljujući učinak na
            hiperpigmentacijske mrlje, poboljšavajući tonus i ujednačenost kože.
          </p>
        </div>
      </div>

      {/* 4) Paket maski za lice */}
      <div
        className={`relative bg-white rounded-[2rem] p-10 border border-slate-100 shadow-xl shadow-slate-900/5 transition-all duration-700 ${
          gridSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
        style={{ transitionDelay: '700ms' }}
      >
        <div className="absolute -top-3 -left-3 w-24 h-24 bg-gradient-to-br from-cyan-400/10 to-blue-400/10 rounded-full blur-2xl" />
        <div className="relative">
          <div className="flex items-start gap-4 mb-6">
            <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/25">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-black text-slate-800 mb-2">PAKET MASKI ZA LICE</h3>
              <p className="text-cyan-600 font-semibold text-lg">
                2 hidratacijske i 1 regeneracijska maska za dugotrajne rezultate
              </p>
            </div>
          </div>
          <div className="h-px bg-gradient-to-r from-transparent via-cyan-200 to-transparent mb-6" />
          <p className="text-slate-600 leading-relaxed text-base">
            Naš paket maski za lice uključuje dvije hidratacijske i jednu regeneracijsku masku,
            posebno osmišljen za dubinsku njegu i revitalizaciju kože. Hidratacijske maske pružaju
            intenzivnu hidrataciju kože, obnavljaju vlagu i vraćaju elastičnost, dok regeneracijska
            maska djeluje na obnovu stanica i potiče prirodne procese pomlađivanja. Redovitom
            primjenom ovog paketa, koža postaje mekša, zdravija i blistavija, a rezultati njege traju
            i do nekoliko mjeseci. Namijenjen svim tipovima kože, paket pruža dubinsku njegu i
            učinkovitu regeneraciju. Profesionalna njega kože maskama pomaže u usporavanju procesa
            starenja, poboljšava tonus kože i pruža dugotrajnu zaštitu od vanjskih utjecaja.
          </p>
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
                                            <BookingCalendar serviceType="anticelulitna-masaza" serviceName="Tretman lica" />
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                
                                  <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-slate-50" />
                                </section>        
        <section className="py-20 bg-white">
          <div className="px-4 sm:px-6 lg:px-8">
            <GoogleReviews />
          </div>
        </section>

        {/* MAP SECTION */}
        <ReviewsAndMap/>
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
        Ne zanimaju vas tretmani lica?
      </h2>

      {/* FIXED: proper text color class */}
      <p
        className={`font-medium text-slate-600 transition-all duration-700 ${
          otherServicesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        Probaj tretmane tijela
      </p>
    </div>

    {/* FIXED: center single card */}
    <div className="flex justify-center">
      <div className="w-full max-w-xl">
        {[
          {
            title: 'Tretmani tijela',
            description: 'Oblikovanje, relaksacija i bolji tonus kroz ciljane tretmane',
            link: '/tretmani-tijela',
            image: 'https://images.pexels.com/photos/6629559/pexels-photo-6629559.jpeg?auto=compress&cs=tinysrgb&w=1000',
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
