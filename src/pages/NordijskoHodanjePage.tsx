import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import ReviewsAndMap from '../components/ReviewsAndMap';
import GoogleReviews from '../components/GoogleReviews';
import { TreePine, Zap, Users, Heart, Smile, TrendingUp, Award, Target, Phone, Mail } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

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

export default function NordijskoHodanjePage() {
  const [formData, setFormData] = useState({
    ime_prezime: '',
    email: '',
    broj_telefona: '',
    visina: '',
    dob: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  const formSection = useScrollAnimation(0.1);
  const benefitsSection = useScrollAnimation(0.15);
  const whySection = useScrollAnimation(0.15);
  const tecajSection = useScrollAnimation(0.15);
  const trainingSection = useScrollAnimation(0.15);
  const expertiseSection = useScrollAnimation(0.15);
  const featuresSection = useScrollAnimation(0.15);
  const sessionsSection = useScrollAnimation(0.15);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.ime_prezime || !formData.email) {
      setError('Ime i e-mail su obavezni.');
      return;
    }

    setLoading(true);
    setError('');

    await new Promise(resolve => setTimeout(resolve, 1000));

    setLoading(false);
    setSubmitted(true);
    setFormData({
      ime_prezime: '',
      email: '',
      broj_telefona: '',
      visina: '',
      dob: ''
    });

    setTimeout(() => setSubmitted(false), 5000);
  };

  const benefits = [
    'Aktivira cijelo tijelo kroz ritmično i prirodno kretanje',
    'Pogodno za različite razine kondicije',
    'Potiče uspravno držanje i kontroliran pokret',
    'Omogućuje ugodno i dinamično kretanje na otvorenom',
    'Doprinosi osjećaju vitalnosti i opuštenosti'
  ];

  const features = [
    {
      icon: Zap,
      title: 'Stručno vodstvo',
      description: 'Iskusni instruktori koji će vas voditi kroz tehniku nordijskog hodanja i pratiti vaš napredak'
    },
    {
      icon: Users,
      title: 'Grupna motivacija',
      description: 'Vježbajte u poticajnom grupnom okruženju i gradite nova poznanstva s osobama sličnih ciljeva'
    },
    {
      icon: Heart,
      title: 'Sigurna aktivnost',
      description: 'Aktivnost prilagođena različitim razinama kondicije i životnoj dobi'
    },
    {
      icon: Smile,
      title: 'Prirodna okruženja',
      description: 'Uživajte u šetnjama kroz Park Maksimir i druge lijepe prirodne lokacije'
    },
    {
      icon: TrendingUp,
      title: 'Vidljivi rezultati',
      description: 'Osjećajte poboljšanu energiju i izdržljivost već nakon prvih treninga, s trajnijim rezultatima tijekom vremena'
    }
  ];

  const sessions = [
    {
      duration: '2 × 2 sata',
      location: 'Lokacija: Park Maksimir',
      description: 'Početni tečaj nordijskog hodanja',
      details: 'Naučite osnove pravilne tehnike nordijskog hodanja kroz strukturirani početni tečaj uz stručno vodstvo certificiranih instruktora. Program je namijenjen početnicima i svima koji žele usvojiti ispravnu tehniku kretanja.'
    },
    {
      location: 'Lokacija: Park maksimir ili po dogovoru',
      description: 'Individualni tečaj nordijskog hodanja',
      details: 'Individualni tečaj provodi se kroz dva termina u trajanju od 90 do 120 minuta, uz potpuno personaliziran pristup i stručno vodstvo certificiranog instruktora. Tečaj je prilagođen vašem tempu i razini iskustva, a posudba štapova i certifikat o završenom tečaju nordijskog hodanja uključeni su u cijenu.'
    }
  ];

const programs = [
  {
    title: 'Početni tečaj',
    price: '€50',
    includes: 'U cijenu je uključena posudba štapova, stručno vođenje i certifikat o završenom tečaju.'
  },
  {
    title: 'Individualni trening nordijskog hodanja',
    price: 'Po dogovoru',
    duration: '60 minuta',
    location: 'Park Maksimir ili po dogovoru',
    description:
      'Individualni trening osmišljen je za one koji žele personalizirani pristup, prilagodbu intenziteta i precizno usavršavanje tehnike u skladu s osobnim ciljevima.',
    bulletsTitle: 'Trening uključuje:',
    bullets: [
      'uvodno zagrijavanje',
      'vođeno nordijsko hodanje uz korekciju tehnike',
      'završno istezanje'
    ]
  }
];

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
              backgroundImage: `url('/setnja5.webp')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'brightness(1.07) saturate(1.06) grayscale(60%)',
            }}
          />

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-3xl" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
              <div
                className={`flex items-center gap-4 mb-4 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '250ms' }}
              >
                <div className="bg-gradient-to-br from-teal-500 to-cyan-500 p-3 rounded-xl shadow-lg">
                  <TreePine className="text-white" size={32} />
                </div>
              </div>

              <h1
                className={`text-5xl md:text-6xl lg:text-7xl font-black mb-8 leading-[1.05] transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '300ms' }}
              >
                <span className="text-white">Nordijsko hodanje – </span>
                <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">aktivnost koja pokreće cijelo tijelo</span>
              </h1>

              <p
                className={`text-xl md:text-2xl text-slate-300 leading-relaxed mb-4 max-w-3xl transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '400ms' }}
              >
                Nordijsko hodanje nije obično hodanje – zahvaljujući posebno dizajniranim štapovima, aktivira cijelo tijelo, povećava potrošnju kalorija i smanjuje opterećenje na zglobove. Uz to, poboljšava ravnotežu, držanje tijela, kondiciju i raspoloženje, što ga čini savršenim izborom za sve dobne skupine.
              </p>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none" className="w-full h-20">
              <path d="M0,100 L0,50 C480,100 960,0 1440,50 L1440,100 Z" fill="#f8fafc" />
            </svg>
          </div>
        </section>

        <section className="relative py-28 bg-gradient-to-br from-slate-50 via-white to-teal-50/30 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-20 right-20 w-[600px] h-[600px] bg-gradient-to-bl from-teal-200/40 via-cyan-100/30 to-transparent rounded-full blur-3xl" />
            <div
              className="absolute top-0 left-0 w-full h-full opacity-[0.03]"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)`,
                backgroundSize: '40px 40px'
              }}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm border-l-4 border-l-teal-500">
              <h2 className="text-3xl font-black text-slate-800 mb-6">
                Nordijsko hodanje{' '}
                <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
                  s EsteFitom
                </span>
              </h2>

              <div className="md:flex md:gap-8 md:items-start">
                <div className="md:w-2/5 mb-6 md:mb-0 flex-shrink-0">
                  <div className="w-full aspect-[4/3] overflow-hidden rounded-xl shadow-md">
                    <img
                      src="/setnja4.webp"
                      alt="Grupa nordijskog hodanja u parku Maksimir"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <p className="text-lg text-slate-700 leading-relaxed md:w-3/5">
                  Trenirati možete sami, ali uz nas dobivate više – stručno vođenje, motivaciju i podršku zajednice. Naši treninzi stvaraju jedinstvenu kombinaciju rekreacije, zabave i druženja.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section ref={formSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '4s' }} />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '5s', animationDelay: '1s' }} />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`mb-16 text-center transition-all duration-700 ${formSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h2 className="text-3xl font-black text-white mb-6">
                <span className="bg-gradient-to-r from-blue-300 via-cyan-300 to-teal-300 bg-clip-text text-transparent">
                  Pridružite se i napravite prvi korak!
                </span>
              </h2>
              <p className="text-lg text-slate-300 leading-relaxed mb-4">
                Rezervirajte svoje mjesto na našem tečaju ili treningu i krenite s nama u aktivnu, zdravu i zabavnu avanturu!
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className={`text-white transition-all duration-700 ${formSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
                <h3 className="text-2xl lg:text-3xl font-black mb-6 text-white">
                  PRIJAVE ZA TEČAJ NORDIJSKOG HODANJA
                </h3>
                <p className="text-lg mb-6 leading-relaxed text-slate-300">
                  Naši tečajevi nordijskog hodanja redovito se održavaju u manjim grupama, u parku Maksimir, najčešće vikendima. Tečaj traje 2×2 sata (subota i nedjelja).
                </p>
                <p className="text-lg font-semibold mb-4 text-white">
                  Želite sudjelovati na sljedećem tečaju?
                </p>
                <p className="mb-6 leading-relaxed text-slate-300">
                  Ostavite kontakt – javit ćemo vam se kad otvorimo prijave.
                </p>

                <p className="text-lg font-semibold mb-2 text-white">
                  Prijaviti se možete pozivom na
                </p>

                <p className="text-lg mb-2 text-white flex items-center gap-2">
                  <a
                    href="tel:+385923817208"
                    className="group inline-flex items-center gap-2
                              text-teal-400 text-3xl font-bold
                              transition-all duration-300
                              hover:text-teal-100 hover:scale-[1.01]
                              active:scale-[0.98]"
                  >
                    <Phone
                      size={20}
                      className="text-teal-300 transition-all duration-300
                                group-hover:text-teal-200 group-hover:scale-110 group-hover:translate-x-0.5"
                    />
                    <span className="tracking-wide">092 3817 208</span>
                  </a>
                </p>

                <p className="text-lg mb-4 text-white flex items-center gap-2">
                  <a
                    href="mailto:info@estefit.eu"
                    className="group inline-flex items-center gap-2
                              text-teal-400 text-xl font-semibold
                              underline underline-offset-4
                              transition-all duration-300
                              hover:text-teal-100 hover:scale-[1.01]
                              active:scale-[0.98]"
                  >
                    <Mail
                      size={18}
                      className="text-teal-300 transition-all duration-300
                                group-hover:text-teal-200 group-hover:scale-110 group-hover:translate-x-0.5"
                    />
                    <span className="tracking-wide">info@estefit.eu</span>
                  </a>
                </p>

                <p className="text-lg font-semibold mb-2 text-white">
                  ili ispunjavanjem obrasca.
                </p>

                <div className="mt-8 pt-8 border-t border-white/20">
                  <p className="text-lg font-semibold mb-2 text-white">
                    Cijena tečaja: 50 €
                  </p>
                  <p className="text-base leading-relaxed text-slate-300">
                    Posudba štapova uključena je u cijenu tečaja.
                    Tečaj se provodi prema standardima INWA – Međunarodnog saveza
                    nordijskog hodanja, a po završetku polaznici dobivaju Certifikat o
                    završenom tečaju nordijskog hodanja.
                  </p>
                </div>
              </div>

              <div
                className={`transition-all duration-700 ${formSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}
                style={{ transitionDelay: '200ms' }}
              >
                <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-lg">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Ime i prezime <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="ime_prezime"
                        value={formData.ime_prezime}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
                        placeholder="Unesite ime i prezime"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
                        placeholder="Unesite e-mail"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Broj telefona
                      </label>
                      <input
                        type="tel"
                        name="broj_telefona"
                        value={formData.broj_telefona}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
                        placeholder="Unesite broj telefona"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Vaša visina
                      </label>
                      <input
                        type="text"
                        name="visina"
                        value={formData.visina}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
                        placeholder="Unesite visinu (npr. 180 cm)"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Vaša dob
                      </label>
                      <input
                        type="text"
                        name="dob"
                        value={formData.dob}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
                        placeholder="Unesite dob"
                      />
                    </div>

                    {error && (
                      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                        {error}
                      </div>
                    )}

                    {submitted && (
                      <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl text-sm">
                        Hvala na registraciji! Uskoro ćemo vam se javiti.
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:scale-105 hover:shadow-teal-500/40 transition-all"
                    >
                      {loading ? 'Slanje...' : 'Pošalji'}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section ref={benefitsSection.ref} className="relative py-28 bg-gradient-to-br from-slate-50 via-white to-teal-50/30 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className={`absolute top-20 right-20 w-[600px] h-[600px] bg-gradient-to-bl from-teal-200/40 via-cyan-100/30 to-transparent rounded-full blur-3xl transition-all duration-1500 ${benefitsSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
            <div
              className="absolute top-0 left-0 w-full h-full opacity-[0.03]"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)`,
                backgroundSize: '40px 40px'
              }}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-100 rounded-2xl p-8 shadow-sm mb-12 transition-all duration-700 ${benefitsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
              <h2 className="text-3xl font-black text-slate-800 mb-8">
                Glavne prednosti{' '}
                <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
                  nordijskog hodanja
                </span>
              </h2>

              <ul className="space-y-3">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full mt-2 flex-shrink-0" />
                    <span className="text-slate-700">{benefit}</span>
                  </li>
                ))}
              </ul>

              <p className="text-lg text-slate-700 mt-8 leading-relaxed">
                Bilo da vam je cilj bolja kondicija, oblikovanje tijela, gubitak kilograma ili jednostavno više vremena u prirodi – nordijsko hodanje pruža učinkovit način da to postignete.
              </p>
            </div>
          </div>
        </section>

        <section ref={whySection.ref} className="relative py-28 bg-gradient-to-br from-slate-50 via-white to-teal-50/30 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute top-0 left-0 w-full h-full opacity-[0.03]"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)`,
                backgroundSize: '40px 40px'
              }}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`bg-white rounded-2xl p-8 border border-slate-100 shadow-sm border-l-4 border-l-teal-500 mb-12 transition-all duration-700 ${whySection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
              <h2 className="text-3xl font-black text-slate-800 mb-8">
                Zašto trenirati{' '}
                <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
                  s nama?
                </span>
              </h2>

              <div className="md:flex md:gap-8 md:items-start">
                <ul className="space-y-5 text-lg text-slate-700 md:w-3/5">
                  <li className="flex items-start gap-3">
                    <span className="font-bold text-teal-600 flex-shrink-0">Stručno vođenje –</span>
                    <span>tečajevi i treninzi provode se uz certificirane instruktore nordijskog hodanja.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-bold text-teal-600 flex-shrink-0">Motivacija i podrška –</span>
                    <span>u grupi je lakše ostati dosljedan i napredovati.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-bold text-teal-600 flex-shrink-0">Druženje i socijalizacija –</span>
                    <span>upoznajte nove ljude, dijelite iskustva i uživajte u prirodi.</span>
                  </li>
                </ul>

                <div className="md:w-2/5 mt-6 md:mt-0 flex-shrink-0">
                  <div className="w-full aspect-[4/3] overflow-hidden rounded-xl shadow-md">
                    <img
                      src="/setnja1.webp"
                      alt="Nordijsko hodanje uz jezero"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section ref={featuresSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '4s' }} />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '5s', animationDelay: '1s' }} />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`mb-12 text-center transition-all duration-700 ${featuresSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h2 className="text-3xl font-black text-white mb-4">
                <span className="bg-gradient-to-r from-blue-300 via-cyan-300 to-teal-300 bg-clip-text text-transparent">
                  Zašto odabrati naše programe?
                </span>
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`bg-white/5 backdrop-blur-sm rounded-2xl p-7 border border-white/10 transition-all duration-700 ${featuresSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                  style={{ transitionDelay: `${200 + index * 100}ms` }}
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg mb-6">
                    <feature.icon size={28} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-slate-300 leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section ref={tecajSection.ref} className="relative py-28 bg-gradient-to-br from-slate-50 via-white to-teal-50/30 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className={`absolute -bottom-20 -left-20 w-[500px] h-[500px] bg-gradient-to-tr from-blue-200/30 via-cyan-100/20 to-transparent rounded-full blur-3xl transition-all duration-1500 ${tecajSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
            <div
              className="absolute top-0 left-0 w-full h-full opacity-[0.03]"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)`,
                backgroundSize: '40px 40px'
              }}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-100 rounded-2xl p-8 shadow-sm mb-12 transition-all duration-700 ${tecajSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
              <h2 className="text-3xl font-black text-slate-800 mb-6">
                Tečaj nordijskog hodanja –{' '}
                <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
                  nauči pravilnu tehniku
                </span>
              </h2>

              <div className="md:flex md:gap-8 md:items-start mb-6">
                <div className="md:w-2/5 mb-6 md:mb-0 flex-shrink-0">
                  <div className="w-full aspect-[4/3] overflow-hidden rounded-xl shadow-md">
                    <img
                      src="/setnja2.webp"
                      alt="Nordijsko hodanje kroz šumu"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="md:w-3/5">
                  <p className="text-slate-700 mb-6 leading-relaxed">
                    Ako tek počinjete, tečaj nordijskog hodanja je savršen za vas. Traje dva puta po 1,5 – 2 sata, ovisno o veličini grupe. Nakon završetka dobivate Certifikat o završenom tečaju.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Nakon tečaja možete se priključiti redovitim treninzima.
                  </p>
                </div>
              </div>

              <h3 className="text-2xl font-black text-slate-800 mb-6">Ciljevi tečaja</h3>
              <ul className="space-y-5">
                <li className="flex items-start gap-4">
                  <div className="w-2.5 h-2.5 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-lg text-slate-600 leading-relaxed">
                    Potaknuti pojedince i obitelji na aktivno i kvalitetno provođenje slobodnog vremena
                  </span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-2.5 h-2.5 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-lg text-slate-600 leading-relaxed">
                    Usaditi naviku redovite rekreacije i zdravog životnog stila
                  </span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-2.5 h-2.5 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-lg text-slate-600 leading-relaxed">
                    Razviti nove motoričke vještine i unaprijediti kondiciju
                  </span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-2.5 h-2.5 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-lg text-slate-600 leading-relaxed">
                    Približiti nordijsko hodanje kao jednostavnu i financijski dostupnu aktivnost
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section ref={trainingSection.ref} className="relative py-28 bg-gradient-to-br from-slate-50 via-white to-teal-50/30 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute top-0 left-0 w-full h-full opacity-[0.03]"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)`,
                backgroundSize: '40px 40px'
              }}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`bg-white rounded-2xl p-8 border border-slate-100 shadow-sm transition-all duration-700 ${trainingSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
              <h2 className="text-3xl font-black text-slate-800 mb-12 text-center">
                Kako izgleda trening{' '}
                <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
                  nordijskog hodanja?
                </span>
              </h2>

              <p className="text-lg text-slate-700 mb-8 text-center leading-relaxed">
                Treninzi traju 1 sat i sastoje se od:
              </p>

              <div className="grid md:grid-cols-3 gap-8 mb-8">
                {[
                  { num: '1', title: 'Laganog zagrijavanja' },
                  { num: '2', title: 'Nordijskog hodanja uz stručno vođenje' },
                  { num: '3', title: 'Istezanja na kraju' }
                ].map((item, index) => (
                  <div
                    key={index}
                    className={`bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-100 rounded-2xl p-8 transition-all duration-700 ${trainingSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                    style={{ transitionDelay: `${200 + index * 150}ms` }}
                  >
                    <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl font-bold mb-6 text-lg shadow-lg">
                      {item.num}
                    </div>
                    <h3 className="text-xl font-black text-slate-800 mb-3">{item.title}</h3>
                  </div>
                ))}
              </div>

              <div className="md:flex md:gap-8 md:items-center mt-8">
                <div className="md:w-3/5">
                  <p className="text-lg text-slate-700 leading-relaxed">
                    Instruktori pružaju individualne savjete i korekcije kako bi svatko mogao izvući maksimum iz vježbanja i usavršiti svoju tehniku.
                  </p>
                </div>

                <div className="md:w-2/5 mt-6 md:mt-0 flex-shrink-0">
                  <img
                    src="/setnja3.webp"
                    alt="Nordijsko hodanje u parku"
                    className="w-full h-auto rounded-xl shadow-md object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section ref={sessionsSection.ref} className="relative py-28 bg-gradient-to-br from-slate-50 via-white to-teal-50/30 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute top-0 left-0 w-full h-full opacity-[0.03]"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)`,
                backgroundSize: '40px 40px'
              }}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`mb-12 transition-all duration-700 ${sessionsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h2 className="text-3xl font-black text-slate-800">
                Naši programi{' '}
                <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
                  nordijskog hodanja
                </span>
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-16">
              {sessions.map((session, index) => (
                <div
                  key={index}
                  className={`bg-white rounded-2xl p-8 border border-slate-100 shadow-sm transition-all duration-700 ${sessionsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                  style={{ transitionDelay: `${200 + index * 150}ms` }}
                >
                  <div className="text-2xl font-black text-slate-800 mb-2">{session.duration}</div>
                  <div className="text-teal-600 font-semibold mb-3">{session.location}</div>
                  <h3 className="text-xl font-bold text-slate-800 mb-3">{session.description}</h3>
                  <p className="text-slate-600 leading-relaxed">{session.details}</p>
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-8">
  {programs.map((program, index) => (
    <div
      key={index}
      className={`bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-100 rounded-2xl p-8 transition-all duration-700 ${
        sessionsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: `${500 + index * 150}ms` }}
    >
      <h3 className="text-xl font-bold text-slate-800 mb-3">{program.title}</h3>

      <div className="text-3xl font-black bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent mb-4">
        {program.price}
      </div>

      {/* Ako je "jednostavan" program (Početni tečaj) */}
      {'includes' in program && program.includes ? (
        <p className="text-slate-600 leading-relaxed">{program.includes}</p>
      ) : (
        <>
          {/* Trajanje + Lokacija (kao na slici) */}
          <div className="space-y-1 text-slate-700 font-semibold">
            {program.duration && (
              <div>
                <span className="text-slate-800">Trajanje:</span>{' '}
                <span className="text-slate-700">{program.duration}</span>
              </div>
            )}
            {program.location && (
              <div>
                <span className="text-slate-800">Lokacija:</span>{' '}
                <span className="text-slate-700">{program.location}</span>
              </div>
            )}
          </div>

          {/* Opis */}
          {program.description && (
            <p className="text-slate-600 leading-relaxed mt-4">
              {program.description}
            </p>
          )}

          {/* Naslov liste + bulleti */}
          {program.bulletsTitle && (
            <p className="mt-6 font-bold text-slate-800">
              {program.bulletsTitle}
            </p>
          )}

          {program.bullets?.length ? (
            <ul className="mt-3 space-y-2 pl-6 list-disc text-slate-700 font-semibold">
              {program.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          ) : null}
        </>
      )}
    </div>
  ))}
</div>
          </div>
        </section>

        <section ref={expertiseSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950">
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-slate-900/60" />
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
              backgroundSize: '32px 32px'
            }}
          />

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
                    <div
                      className={`text-4xl font-black bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent mb-4 transition-all duration-700 ${expertiseSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}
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
      </main>
      <Footer />
    </div>
  );
}