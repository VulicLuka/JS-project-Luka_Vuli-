import { useState, useEffect, useRef } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import ReviewsAndMap from '../components/ReviewsAndMap';
import GoogleReviews from '../components/GoogleReviews';
import { Gift, Heart, Sparkles, Star } from 'lucide-react';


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

export default function PoklonBonoviPage() {
  const [isVisible, setIsVisible] = useState(false);
  const cardsSection = useScrollAnimation(0.1);
  const packagesSection = useScrollAnimation(0.15);
  const personalizedSection = useScrollAnimation(0.15);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const giftCards = [
    {
      title: 'Poklon bon 200 kn',
      description: 'Idealan za pojedinacni tretman po izboru.',
      price: '200 kn',
      color: 'from-blue-400 to-blue-600'
    },
    {
      title: 'Poklon bon 500 kn',
      description: 'Savrseno za kombinaciju vise tretmana.',
      price: '500 kn',
      color: 'from-teal-400 to-teal-600'
    },
    {
      title: 'Poklon bon 1000 kn',
      description: 'Luksuzni poklon za posebne prilike.',
      price: '1000 kn',
      color: 'from-amber-400 to-amber-600'
    }
  ];

  const packages = [
    {
      icon: Heart,
      title: 'Romanticki paket',
      description: 'Masaza za parove s aromaterapijom',
      price: '700 kn'
    },
    {
      icon: Sparkles,
      title: 'Wellness dan',
      description: 'Kompletni dan opustanja s vise tretmana',
      price: '1200 kn'
    },
    {
      icon: Star,
      title: 'Premium paket',
      description: 'Ekskluzivni paket s premium tretmanima',
      price: '1500 kn'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 overflow-hidden">
      <Navigation />
      <main className="pt-20">
        <section className="relative min-h-[70vh] flex items-center overflow-hidden">
          <img src="https://images.pexels.com/photos/1007533/pexels-photo-1007533.jpeg?auto=compress&cs=tinysrgb&w=1920" alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-800/80 via-blue-900/70 to-slate-800/80" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-800/40 via-transparent to-slate-800/90" />

          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '4s' }} />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '5s', animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-3xl" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
              <div className={`flex items-center gap-4 mb-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '250ms' }}
              >
                <div className="bg-white/10 backdrop-blur-sm p-3 rounded-full border border-white/20">
                  <Gift className="text-teal-400" size={32} />
                </div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05]">
                  <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">Poklon bonovi</span>
                </h1>
              </div>

              <p className={`text-xl md:text-2xl text-slate-300 leading-relaxed mb-10 max-w-2xl transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '400ms' }}
              >
                Poklonite wellness iskustvo dragim osobama. Savrseni poklon za sve prilike.
              </p>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none" className="w-full h-20">
              <path d="M0,100 L0,50 C480,100 960,0 1440,50 L1440,100 Z" fill="rgb(249 250 251)" />
            </svg>
          </div>
        </section>

        <section ref={cardsSection.ref} className="relative py-28 bg-gradient-to-br from-slate-50 via-white to-teal-50/30 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className={`absolute top-20 right-20 w-[600px] h-[600px] bg-gradient-to-bl from-teal-200/40 via-cyan-100/30 to-transparent rounded-full blur-3xl transition-all duration-1500 ${cardsSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
            <div className={`absolute -bottom-20 -left-20 w-[500px] h-[500px] bg-gradient-to-tr from-blue-200/30 via-cyan-100/20 to-transparent rounded-full blur-3xl transition-all duration-1500 delay-300 ${cardsSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.03]" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }} />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`text-center mb-12 transition-all duration-700 ${cardsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h2 className="text-3xl md:text-4xl font-black text-slate-800">
                Poklon{' '}
                <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">bonovi</span>
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6 mb-16">
              {giftCards.map((card, index) => (
                <div key={index} className={`relative overflow-hidden rounded-2xl shadow-sm border border-slate-100 transition-all duration-500 ${cardsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                  style={{ transitionDelay: `${200 + index * 150}ms` }}
                >
                  <div className={`bg-gradient-to-br ${card.color} p-8 text-white`}>
                    <Gift className="mb-4 opacity-80" size={32} />
                    <h3 className="text-xl font-bold mb-2">{card.title}</h3>
                    <p className="text-white/80 text-sm mb-6">{card.description}</p>
                    <p className="text-3xl font-bold">{card.price}</p>
                  </div>
                  <div className="bg-white p-4">
                    <button className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 text-white py-3 rounded-2xl hover:scale-105 transition-all shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 font-medium">
                      Kupi poklon bon
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section ref={packagesSection.ref} className="relative py-28 bg-gradient-to-br from-slate-50 via-white to-teal-50/30 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className={`absolute top-20 left-20 w-[500px] h-[500px] bg-gradient-to-tr from-blue-200/30 via-cyan-100/20 to-transparent rounded-full blur-3xl transition-all duration-1500 ${packagesSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.03]" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }} />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`text-center mb-12 transition-all duration-700 ${packagesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h2 className="text-3xl md:text-4xl font-black text-slate-800">
                Poklon{' '}
                <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">paketi</span>
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {packages.map((pkg, index) => (
                <div key={index} className={`bg-white rounded-2xl p-8 text-center border border-slate-100 shadow-sm transition-all duration-500 ${packagesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                  style={{ transitionDelay: `${200 + index * 150}ms` }}
                >
                  <div className="bg-gradient-to-br from-teal-500 to-cyan-500 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <pkg.icon className="text-white" size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">{pkg.title}</h3>
                  <p className="text-slate-600 text-sm mb-4">{pkg.description}</p>
                  <p className="text-2xl font-bold text-teal-600 mb-6">{pkg.price}</p>
                  <button className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 text-white py-3 rounded-2xl hover:scale-105 transition-all shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 font-medium">
                    Odaberi paket
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section ref={personalizedSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950">
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-slate-900/60" />
          <div className="absolute inset-0 opacity-[0.04]" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: '32px 32px'
          }} />

          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`text-center transition-all duration-700 ${personalizedSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
              <h2 className={`text-3xl md:text-4xl font-black text-white mb-4 transition-all duration-700 ${personalizedSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '100ms' }}
              >
                Personalizirani poklon?
              </h2>
              <p className={`text-slate-300 mb-8 max-w-2xl mx-auto text-lg transition-all duration-700 ${personalizedSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '200ms' }}
              >
                Zelite personalizirani poklon bon ili paket? Kontaktirajte nas i zajedno cemo
                kreirati savrseni poklon za vasu dragu osobu.
              </p>
              <button className={`bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-8 py-4 rounded-2xl hover:scale-105 transition-all shadow-2xl shadow-teal-500/30 hover:shadow-teal-500/50 font-medium ${personalizedSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '300ms' }}
              >
                Kontaktirajte nas
              </button>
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
