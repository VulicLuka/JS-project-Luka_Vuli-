import { Menu, X, Phone, ChevronDown, Sparkles, Dumbbell, Heart, Smile, Footprints, Waves } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ConsultationModal from './ConsultationModal';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const serviceItems = [
    { label: 'Programi vježbanja', path: '/programi-vjezbanja', icon: Dumbbell },
    { label: 'Masaža', path: '/masaza', icon: Heart },
    { label: 'Lice i tijelo', path: '/lice-i-tijelo', icon: Smile },
    { label: 'Nordijsko hodanje', path: '/nordijsko-hodanje', icon: Footprints },
    { label: 'Limfna drenaža', path: '/limfna-drenaza', icon: Waves }
  ];

  return (
    <>
      <ConsultationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <nav className={`fixed w-full top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-slate-100'
          : 'bg-gradient-to-b from-white via-white/95 to-white/90'
      }`}>
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-18 relative">
            <div className="flex-shrink-0">
              <Link
                to="/"
                className="flex items-center gap-0.5 group transition-transform duration-300 hover:scale-105 hover:-translate-y-0.5 origin-center"
              >
                <img
                  src="/estefit_logo.svg"
                  alt="EsteFit Logo"
                  className="h-20 w-auto object-contain"
                />
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-950 to-blue-900 bg-clip-text text-transparent transition-all duration-300 group-hover:from-blue-900 group-hover:to-blue-800">
                  EsteFit
                </h1>
              </Link>
            </div>

            <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center justify-center gap-8">
              <Link
                to="/"
                className="relative py-2 text-blue-950 text-lg font-semibold tracking-wide transition-colors duration-200 hover:text-slate-900 group"
              >
                Naslovnica
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-950 transition-all duration-300 group-hover:w-full" />
              </Link>

              <div
                className="relative"
                onMouseEnter={() => setIsServicesOpen(true)}
                onMouseLeave={() => setIsServicesOpen(false)}
              >
                <button className="flex items-center gap-1.5 py-2 text-blue-950 text-lg font-semibold tracking-wide transition-colors duration-200 hover:text-slate-900 group">
                  Usluge
                  <ChevronDown size={18} className={`transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`} />
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-950 transition-all duration-300 group-hover:w-full" />
                </button>

                <div className={`absolute top-full left-1/2 -translate-x-1/2 pt-4 z-50 transition-all duration-300 ${isServicesOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'}`}>
                  <div className="w-80 bg-gradient-to-br from-white to-blue-50/30 rounded-2xl shadow-2xl border-2 border-blue-200 py-3 overflow-hidden backdrop-blur-sm">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-900 via-blue-950 to-blue-900" />
                    {serviceItems.map((item, index) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.path}
                          to={item.path}
                          className="relative flex items-center gap-4 px-6 py-4 text-slate-700 hover:text-blue-950 transition-all duration-300 text-base font-semibold group/item"
                        >
                          <span className="absolute inset-x-2 inset-y-1 bg-gradient-to-r from-blue-100 to-blue-50 rounded-xl opacity-0 group-hover/item:opacity-100 transition-all duration-300 scale-95 group-hover/item:scale-100" />
                          <span className="relative flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-800 to-blue-950 rounded-xl group-hover/item:from-blue-900 group-hover/item:to-slate-900 shadow-md group-hover/item:shadow-lg group-hover/item:scale-110 transition-all duration-300">
                            <Icon className="text-white" size={20} />
                          </span>
                          <span className="relative group-hover/item:translate-x-1 transition-transform duration-300">{item.label}</span>
                          <ChevronDown className="relative ml-auto opacity-0 group-hover/item:opacity-100 -rotate-90 transition-all duration-300" size={16} />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>

              <Link
                to="/blog"
                className="relative py-2 text-blue-950 text-lg font-semibold tracking-wide transition-colors duration-200 hover:text-slate-900 group"
              >
                Blog
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-950 transition-all duration-300 group-hover:w-full" />
              </Link>

              <Link
                to="/kontakt"
                className="relative py-2 text-blue-950 text-lg font-semibold tracking-wide transition-colors duration-200 hover:text-slate-900 group"
              >
                Kontakt
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-950 transition-all duration-300 group-hover:w-full" />
              </Link>
            </div>

            <div className="hidden lg:flex items-center gap-4 flex-shrink-0 ml-auto">
              <a
                href="tel:+385923817208"
                className="flex items-center gap-2 text-blue-950 hover:text-slate-900 transition-all duration-300 font-semibold group"
              >
                <span className="p-2.5 bg-blue-100 rounded-full group-hover:bg-blue-200 group-hover:scale-110 transition-all duration-300">
                  <Phone size={18} />
                </span>
                <span className="group-hover:tracking-wide transition-all duration-300">092 3817 208</span>
              </a>
              <button
                onClick={() => setIsModalOpen(true)}
                className="relative flex items-center gap-2 bg-gradient-to-r from-blue-800 to-blue-950 text-white px-6 py-3 rounded-full hover:from-blue-900 hover:to-slate-900 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-blue-700/25 hover:scale-105 font-semibold tracking-wide overflow-hidden group"
              >
                <Sparkles size={18} className="transition-transform duration-300 group-hover:rotate-12" />
                <span className="relative z-10">REZERVIRAJ</span>
              </button>
            </div>

            <div className="lg:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 text-slate-600 hover:text-blue-950 hover:bg-blue-100 rounded-xl transition-all duration-200"
              >
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t shadow-xl">
          <div className="px-4 pt-4 pb-6 space-y-2">
            <Link
              to="/"
              className="block py-3 px-4 text-slate-700 hover:text-blue-950 hover:bg-blue-100 rounded-xl transition-all duration-200 font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Naslovnica
            </Link>

            <div>
              <button
                onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                className="flex items-center justify-between w-full py-3 px-4 text-slate-700 hover:text-blue-950 hover:bg-blue-100 rounded-xl transition-all duration-200 font-medium"
              >
                Usluge
                <ChevronDown size={18} className={`transition-transform duration-300 ${isMobileServicesOpen ? 'rotate-180' : ''}`} />
              </button>

              {isMobileServicesOpen && (
                <div className="ml-4 mt-2 space-y-1 border-l-2 border-blue-200 pl-4">
                  {serviceItems.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="block py-2.5 px-3 text-slate-600 hover:text-blue-950 hover:bg-blue-100 rounded-lg transition-all duration-200 text-sm font-medium"
                      onClick={() => {
                        setIsMenuOpen(false);
                        setIsMobileServicesOpen(false);
                      }}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/blog"
              className="block py-3 px-4 text-slate-700 hover:text-blue-950 hover:bg-blue-100 rounded-xl transition-all duration-200 font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Blog
            </Link>

            <Link
              to="/kontakt"
              className="block py-3 px-4 text-slate-700 hover:text-blue-950 hover:bg-blue-100 rounded-xl transition-all duration-200 font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Kontakt
            </Link>

            <div className="pt-4 mt-4 border-t border-slate-100">
              <a
                href="tel:+385923817208"
                className="flex items-center gap-3 py-3 px-4 text-blue-950 hover:bg-blue-100 rounded-xl transition-all duration-200 font-semibold"
              >
                <Phone size={20} />
                <span>092 3817 208</span>
              </a>
              <button
                onClick={() => {
                  setIsModalOpen(true);
                  setIsMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-800 to-blue-950 text-white px-6 py-3.5 rounded-xl hover:from-blue-900 hover:to-slate-900 transition-all duration-300 shadow-lg hover:shadow-xl font-semibold mt-3"
              >
                <Sparkles size={18} />
                REZERVIRAJ
              </button>
            </div>
          </div>
        </div>
      )}
      </nav>
    </>
  );
}
