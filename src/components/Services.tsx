import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Dumbbell, Heart, Sparkles, Footprints, Droplets, Gift, Phone } from 'lucide-react';

function useScrollAnimation(threshold = 0.15) {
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

export default function Services() {
  const headerSection = useScrollAnimation(0.2);
  const gridSection = useScrollAnimation(0.1);
  const ctaSection = useScrollAnimation(0.2);

  const services = [
    {
      title: 'Programi vježbanja',
      description: 'Individualni treninzi prilagođeni vašim ciljevima - od rehabilitacije do oblikovanja tijela',
      benefits: ['Korektivne vježbe', 'Snaga i mobilnost', 'Oblikovanje tijela'],
      image: 'https://www.estefit.eu/wp-content/uploads/2025/04/couple-in-sportswear-training-with-dumbbells-in-gy-2024-11-19-11-55-42-utc-2-1024x683.jpg',
      link: '/programi-vjezbanja',
      icon: Dumbbell,
      color: 'from-emerald-500 to-teal-600'
    },
    {
      title: 'Masaža',
      description: 'Stručne medicinske i opuštajuće masaže za otklanjanje bolova i napetosti',
      benefits: ['Medicinska masaža', 'Sportska masaža', 'Opuštajuća masaža'],
      image: 'https://www.estefit.eu/wp-content/uploads/2025/04/masaza-1024x683.jpg',
      link: '/masaza',
      icon: Heart,
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Lice i tijelo',
      description: 'Estetski tretmani za njegu lica i tijela s profesionalnom kozmetikom',
      benefits: ['Njega lica', 'Anticelulitni tretmani', 'Lifting i zatezanje'],
      image: 'https://www.estefit.eu/wp-content/uploads/2025/04/lice-3-1024x683.jpg',
      link: '/lice-i-tijelo',
      icon: Sparkles,
      color: 'from-rose-400 to-pink-500'
    },
    {
      title: 'Nordijsko hodanje',
      description: 'Grupne aktivnosti na svježem zraku za poboljšanje kondicije i zdravlja',
      benefits: ['Poboljšana kondicija', 'Jačanje cijelog tijela', 'Druženje u prirodi'],
      image: 'https://www.estefit.eu/wp-content/uploads/2025/04/nordijskohodanje-1-1024x681.jpg',
      link: '/nordijsko-hodanje',
      icon: Footprints,
      color: 'from-green-500 to-emerald-600'
    },
    {
      title: 'Limfna drenaža',
      description: 'Specijalizirana tehnika za detoksikaciju i smanjenje oteklina',
      benefits: ['Detoksikacija tijela', 'Smanjenje oteklina', 'Poboljšana cirkulacija'],
      image: 'https://www.estefit.eu/wp-content/uploads/2025/04/BTL-6000_Lymphastim_PIC_application-trousers-24-800x532-1.jpg',
      link: '/limfna-drenaza',
      icon: Droplets,
      color: 'from-cyan-500 to-blue-500'
    },
    {
      title: 'Poklon bonovi',
      description: 'Poklonite zdravlje i dobrobit svojim najdražima',
      benefits: ['Personalizirani iznos', 'Svi tretmani', 'Elegantno pakiranje'],
      image: 'https://www.estefit.eu/wp-content/uploads/2025/02/gift-box-design-150x150.jpg',
      link: '/poklon-bonovi',
      icon: Gift,
      color: 'from-amber-400 to-orange-500'
    }
  ];

  return (
    <section id="usluge" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headerSection.ref} className={`text-center mb-16 transition-all duration-700 ${headerSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-12'}`}>
          <h2 className={`text-3xl sm:text-4xl font-bold text-slate-900 mb-4 transition-all duration-700 ${headerSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: '100ms' }}
          >
            Sve što trebate za zdravlje i ljepotu
          </h2>
          <p className={`text-lg text-slate-600 max-w-2xl mx-auto transition-all duration-700 ${headerSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: '200ms' }}
          >
            Od programa vježbanja do terapeutskih tretmana - kompletna ponuda rehabilitacijskih i estetskih usluga na jednom mjestu
          </p>
        </div>

        <div ref={gridSection.ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Link
                key={index}
                to={service.link}
                className={`group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 block border border-slate-100 ${gridSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}
                style={{
                  transitionDelay: `${index * 80 + 100}ms`,
                  transition: 'all 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent" />
                  <div className={`absolute top-4 left-4 w-12 h-12 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center shadow-lg`}>
                    <Icon className="text-white" size={24} />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-teal-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="space-y-2 mb-5">
                    {service.benefits.map((benefit, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-teal-500 rounded-full" />
                        <span className="text-slate-700 text-sm">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 text-teal-600 font-semibold text-sm group-hover:gap-3 transition-all duration-200">
                    <span>Saznaj više</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 to-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </Link>
            );
          })}
        </div>

        <div ref={ctaSection.ref} className={`mt-16 text-center transition-all duration-700 ${ctaSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <p className={`text-slate-600 mb-6 transition-all duration-700 ${ctaSection.isVisible ? 'opacity-100' : 'opacity-0'}`}
            style={{ transitionDelay: '100ms' }}
          >
            Niste sigurni sto vam treba? Javite nam se za besplatne savjete.
          </p>
          <div className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-700 ${ctaSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: '200ms' }}
          >
            <Link
              to="/kontakt"
              className="group inline-flex items-center justify-center gap-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 hover:scale-105"
            >
              <span>Kontaktirajte nas</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="tel:+385923817208"
              className="inline-flex items-center justify-center gap-2 text-slate-700 hover:text-teal-600 font-semibold py-4 px-6 rounded-xl border border-slate-200 hover:border-teal-300 transition-all bg-white"
            >
              <Phone size={18} />
              <span>092 3817 208</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
