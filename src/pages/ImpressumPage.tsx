import { useRef, useState, useEffect } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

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

export default function ImpressumPage() {
  const [heroVisible, setHeroVisible] = useState(false);
  const contentAnimation = useScrollAnimation(0.1);

  useEffect(() => {
    setHeroVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 overflow-hidden">
      <Navigation />

      <section className="relative py-32 overflow-hidden">
        <img src="https://images.pexels.com/photos/5921570/pexels-photo-5921570.jpeg?auto=compress&cs=tinysrgb&w=1920" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-800/80 via-blue-900/70 to-slate-800/80" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl" />
        <div className={`relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center transition-all duration-1000 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">Impressum</h1>
          <p className="text-slate-400">Zakonski podaci o tvrtki</p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 60L1440 60L1440 0C1440 0 1080 60 720 60C360 60 0 0 0 0L0 60Z" fill="white" />
          </svg>
        </div>
      </section>

      <section className="relative py-20 bg-white">
        <div
          ref={contentAnimation.ref}
          className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${contentAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="prose prose-slate max-w-none">
            <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl p-6 border border-teal-100 mb-8">
              <p className="text-slate-600 font-medium">
                Ova web stranica je u vlasništvu i pod upravljanjem tvrtke:
              </p>
            </div>

            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-3">Naziv tvrtke:</h3>
                <p className="text-slate-600 leading-relaxed">MotivEfekt d.o.o. za usluge i trgovinu</p>
              </div>

              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-3">Sjedište:</h3>
                <p className="text-slate-600 leading-relaxed">Ozaljska ulica 93, 10000 Zagreb, Hrvatska</p>
              </div>

              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-3">OIB:</h3>
                <p className="text-slate-600 leading-relaxed">26105614390</p>
              </div>

              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-3">MBS:</h3>
                <p className="text-slate-600 leading-relaxed">081206470 – upisano pri Trgovačkom sudu u Zagrebu</p>
              </div>

              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-3">Temeljni kapital:</h3>
                <p className="text-slate-600 leading-relaxed">20.000,00 HRK / 2.654,46 EUR, uplaćen u cijelosti</p>
              </div>

              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-3">Član uprave:</h3>
                <p className="text-slate-600 leading-relaxed">Gabrijela Andrijević</p>
              </div>

              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-3">Kontakt e-mail:</h3>
                <p className="text-slate-600 leading-relaxed">
                  <a href="mailto:info@estefit.eu" className="text-teal-600 hover:text-teal-800">
                    info@estefit.eu
                  </a>
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-3">IBAN:</h3>
                <p className="text-slate-600 leading-relaxed">HR5524020061100898404 (Erste & Steiermärkische Bank d.d.)</p>
              </div>

              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-3">Tehnička realizacija i održavanje web stranice:</h3>
                <p className="text-slate-600 leading-relaxed">Ground Zero, obrt</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl p-6 border border-teal-100 mt-8">
              <p className="text-slate-600 text-sm">
                <strong>Napomena:</strong> Ova stranica isključivo služi informiranju korisnika u skladu sa Zakonom o elektroničkoj trgovini i Općom uredbom o zaštiti podataka (GDPR).
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
