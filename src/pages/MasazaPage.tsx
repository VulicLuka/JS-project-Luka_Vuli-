import { useState, useEffect, useRef } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { Heart, Award, Target, ArrowRight, MapPin, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import GoogleReviews from '../components/GoogleReviews';
import ReviewsAndMap from '../components/ReviewsAndMap';

function useScrollAnimation(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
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

export default function MasazaPage() {
  const [isVisible, setIsVisible] = useState(false);
  const gridSection = useScrollAnimation(0.1);
  const expertiseSection = useScrollAnimation(0.1);
  const mapSection = useScrollAnimation(0.15);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const massageTypes = [
    {
  title: 'Masaža leđa',
  image: 'https://cdn.pixabay.com/photo/2014/12/13/18/27/woman-567021_1280.jpg?auto=compress&cs=tinysrgb&w=1000',
  link: '/masaza/masaza-leda',
  description: 'Usmjerena na opuštanje napetih mišića leđa, vrata i ramena te osjećaj veće pokretljivosti',
},
{
  title: 'Opuštajuća masaža',
  image: 'https://images.pexels.com/photos/6629555/pexels-photo-6629555.jpeg?auto=compress&cs=tinysrgb&w=1000',
  link: '/masaza/opustajuca',
  description: 'Opušta tijelo i um te pomaže smanjiti stres i napetost',
},
{
  title: 'Sportska masaža',
  image: '/sportska.webp',
  link: '/masaza/sportska',
  description: 'Pomaže oporavku mišića i smanjuje napetost nakon vježbe',
},
{
  title: 'Anticelulitna masaža',
  image: 'https://images.pexels.com/photos/5888064/pexels-photo-5888064.jpeg?auto=compress&cs=tinysrgb&w=1000',
  link: '/masaza/anticelulitna',
  description: 'Potiče cirkulaciju i poboljšava izgled kože na tretiranim područjima',
},
{
  title: 'Masaža za trudnice',
  image: '/trudnica.webp',
  link: '/masaza/trudnice',
  description: 'Prilagođen tretman za smanjenje napetosti, otečenosti tokom trudnoće',
},
{
  title: 'Masaža lica, vrata i dekoltea',
  image: '/masazalica.webp',
  link: '/masaza/lica-vrata',
  description: 'Osvježava kožu i ublažava napetost u licu i vratu',
},
{
  title: 'Masaža ruku i šaka (estetski i relaksirajući učinak)',
  image: '/hand1.webp',
  link: '/masaza/ruku-saka',
  description: 'Opušta ruke i šake te poboljšava pokretljivost i njegu kože',
},
{
  title: 'Masaža na prijenosnoj stolici',
  image: '/stolica.webp',
  link: '/masaza/prijenosna-stolica',
  description: 'Brza masaža za opuštanje vrata, ramena i leđa',
},
  ];

  return (
    <div className="min-h-screen bg-slate-50 overflow-hidden">
      <Navigation />
      <main className="pt-20">
        {/* HERO */}
        <section className="relative min-h-[80vh] flex items-center overflow-hidden">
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

          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '4s' }} />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '5s', animationDelay: '1s' }} />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
            <div className="max-w-3xl">
              <h1
                className={`text-7xl md:text-8xl lg:text-9xl font-black leading-[0.85] mb-6 transition-all duration-1000 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
                }`}
                style={{ transitionDelay: '500ms' }}
              >
                <span className="bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">Masaža</span>
              </h1>

              <div
                className={`w-24 h-1 bg-gradient-to-r from-teal-400 to-cyan-400 rounded-full mb-8 transition-all duration-700 ${
                  isVisible ? 'opacity-100 scale-x-100 origin-left' : 'opacity-0 scale-x-0 origin-left'
                }`}
                style={{ transitionDelay: '700ms' }}
              />

              <h2
                className={`text-2xl md:text-3xl font-bold text-white mb-4 transition-all duration-1000 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '800ms' }}
              >
                Ulaganje u zdravlje
              </h2>

              <p
                className={`text-lg md:text-xl text-slate-300 leading-relaxed max-w-2xl mb-10 transition-all duration-1000 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '900ms' }}
              >
                Masaža nije luksuz. U EsteFitu nudimo ciljane masaže koje poboljšavaju cirkulaciju, doprinose opuštanju mišića i smanjenju osjećaja napetosti,
                opuštaju tijelo i um, ubrzavaju oporavak te vidljivo poboljšavaju tonus kože
              </p>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none" className="w-full h-20">
              <path d="M0,100 L0,50 C480,100 960,0 1440,50 L1440,100 Z" fill="white" />
            </svg>
          </div>
        </section>

        {/* GRID */}
        <section ref={gridSection.ref} className="relative py-32 bg-gradient-to-br from-slate-50 via-white to-blue-50/20 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div
              className={`absolute top-20 left-20 w-[500px] h-[500px] bg-gradient-to-br from-blue-200/30 via-cyan-100/20 to-transparent rounded-full blur-3xl transition-all duration-[1500ms] ${
                gridSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
              }`}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`text-center mb-16 transition-all duration-700 ${gridSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h2 className="text-4xl md:text-5xl font-black text-slate-800 mb-4">Odaberite masažu prema svojim potrebama:</h2>
              <p className="text-slate-500 text-lg max-w-2xl mx-auto">
                Svaki tretman je pažljivo osmišljen kako bi vam pružio optimalne rezultate i zadovoljstvo
              </p>
            </div>

            {/* UPDATED CARDS: match Services style */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {massageTypes.map((massage, index) => (
                <Link
                  key={index}
                  to={massage.link}
                  className={`group block ${gridSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}
                  style={{
                    transitionDelay: `${index * 80 + 150}ms`,
                    transition: 'all 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <div className="relative bg-gradient-to-br from-white/85 to-blue-50/85 backdrop-blur-sm rounded-3xl overflow-hidden border border-blue-200/50 h-full transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-300/30 hover:border-cyan-300/60 hover:bg-gradient-to-br hover:from-white/95 hover:to-blue-50/95">
                    {/* IMAGE */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={massage.image}
                        alt={massage.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>

                    {/* CONTENT */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-blue-900 mb-3 group-hover:text-cyan-600 transition-colors">
                        {massage.title}
                      </h3>
                      <p className="text-blue-700 leading-relaxed mb-4">
                        {massage.description}
                      </p>

                      <div className="flex items-center gap-2 text-cyan-600 font-semibold text-sm group-hover:gap-3 transition-all">
                        <span>Saznaj više</span>
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>

                    {/* TOP BAR */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERTISE */}
        <section ref={expertiseSection.ref} className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950">
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-slate-900/60" />
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
              backgroundSize: '32px 32px',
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
                      className={`text-4xl font-black bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent mb-4 transition-all duration-700 ${
                        expertiseSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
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
          </div>

          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none" className="w-full h-20">
              <path d="M0,100 L0,0 C360,80 1080,80 1440,0 L1440,100 Z" fill="rgb(249 250 251)" />
            </svg>
          </div>
        </section>

        {/* REVIEWS */}
        <section className="py-20 bg-slate-50">
          <div className="px-4 sm:px-6 lg:px-8">
            <GoogleReviews />
          </div>
        </section>

        {/* MAP */}
        <section>
                          
          <ReviewsAndMap />
                          
        </section>
      </main>
      <Footer />
    </div>
  );
}