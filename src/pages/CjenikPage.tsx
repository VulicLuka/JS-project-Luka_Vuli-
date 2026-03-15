import { useState, useEffect, useRef } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import ReviewsAndMap from '../components/ReviewsAndMap';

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

export default function CjenikPage() {
  const [isVisible, setIsVisible] = useState(false);
  const estetskiSection = useScrollAnimation(0.1);
  const treningSection = useScrollAnimation(0.1);
  const masazaSection = useScrollAnimation(0.1);
  const rukuSection = useScrollAnimation(0.1);
  const licaSection = useScrollAnimation(0.1);
  const zdravljeSection = useScrollAnimation(0.1);
  const limfnaSection = useScrollAnimation(0.1);
  const poklonSection = useScrollAnimation(0.1);
  const ctaSection = useScrollAnimation(0.2);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 overflow-hidden">
      <Navigation />

      <main className="pt-20">
        <section className="relative min-h-[70vh] flex items-center overflow-hidden">
          <img src="https://images.pexels.com/photos/264791/pexels-photo-264791.jpeg?auto=compress&cs=tinysrgb&w=1920" alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-800/80 via-blue-900/70 to-slate-800/80" />
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '4s' }} />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '5s', animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-3xl" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
              <h1
                className={`text-5xl md:text-6xl lg:text-7xl font-black mb-8 leading-[1.05] transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '300ms' }}
              >
                <span className="text-white">Cjenik</span>
              </h1>

              <p
                className={`text-xl md:text-2xl text-slate-300 leading-relaxed mb-4 max-w-2xl transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '400ms' }}
              >
                Pregledajte naše cijene za sve usluge i pakete
              </p>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none" className="w-full h-20">
              <path d="M0,100 L0,50 C480,100 960,0 1440,50 L1440,100 Z" fill="#f8fafc" />
            </svg>
          </div>
        </section>

        <div className="relative py-28 bg-gradient-to-br from-slate-50 via-white to-teal-50/30 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-20 right-20 w-[600px] h-[600px] bg-gradient-to-bl from-teal-200/40 via-cyan-100/30 to-transparent rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-[500px] h-[500px] bg-gradient-to-tr from-blue-200/30 via-cyan-100/20 to-transparent rounded-full blur-3xl" />
            <div
              className="absolute top-0 left-0 w-full h-full opacity-[0.03]"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgb(13, 148, 136) 1px, transparent 0)`,
                backgroundSize: '40px 40px'
              }}
            />
          </div>

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

            <section
              ref={estetskiSection.ref}
              className={`bg-white rounded-2xl p-8 border border-slate-100 shadow-sm transition-all duration-700 ${estetskiSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
            >
              <h2 className="text-3xl font-black text-center text-slate-800 mb-8">
                ESTETSKI PAKETI ZA <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">OBLIKOVANJE TIJELA</span>
              </h2>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-100 rounded-2xl p-6">
                  <h3 className="text-2xl font-black text-center text-slate-800 mb-4">MINI PAKET</h3>
                  <ul className="space-y-2 mb-6 text-slate-700">
                    <li>• Trening "Po tvojoj mjeri" 10x55 min</li>
                    <li>• Anticelulitna masaža 10x30 min</li>
                    <li>• Aparaturna limfna drenaža (presoterapija) 5x30 min</li>
                  </ul>
                  <p className="text-2xl font-black text-center text-slate-800">Cijena: 490 €</p>
                </div>

                <div className="bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-100 rounded-2xl p-6">
                  <h3 className="text-2xl font-black text-center text-slate-800 mb-4">MAXI PAKET</h3>
                  <ul className="space-y-2 mb-6 text-slate-700">
                    <li>• Trening "Po tvojoj mjeri" 20x55 min</li>
                    <li>• Anticelulitna masaža 20x30 min</li>
                    <li>• Aparaturna limfna drenaža (presoterapija) 10x30 min</li>
                  </ul>
                  <p className="text-2xl font-black text-center text-slate-800">Cijena: 960 €</p>
                </div>
              </div>
            </section>

            <section
              ref={treningSection.ref}
              className={`bg-white rounded-2xl p-8 border border-slate-100 shadow-sm transition-all duration-700 ${treningSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
            >
              <h2 className="text-3xl font-black text-center text-slate-800 mb-4">
                TRENING <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">"PO TVOJOJ MJERI"</span>
              </h2>
              <p className="text-slate-600 mb-6 text-center max-w-4xl mx-auto">
                Svi treninzi su individualno kreirani, za svakog klijenta poseban program, s time da u jednom terminu mogu biti 1-3 osobe, no sa svakom osobom se radi program kreiran za tu osobu, cijelo vrijeme pod nadzorom trenera. Postoje opcije 30 min ili 55 min, kao i provođenje u prostoru Estefit centra ili online (također max 1-3 osobe u terminu, sa svakom se radi program za tu osobu).
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="overflow-hidden rounded-2xl border border-slate-100 shadow-sm">
                  <div className="bg-gradient-to-r from-slate-800 via-blue-900 to-slate-800 text-white px-6 py-3 font-bold text-lg">55 min</div>
                  <table className="w-full">
                    <tbody className="divide-y divide-slate-100">
                      <tr>
                        <td className="px-6 py-4 text-slate-700">1 trening</td>
                        <td className="px-6 py-4 text-right font-semibold text-slate-900">25 €</td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 text-slate-700">8 treninga (2x tjedno)</td>
                        <td className="px-6 py-4 text-right font-semibold text-slate-900">140 €</td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 text-slate-700">12 treninga (3x tjedno)</td>
                        <td className="px-6 py-4 text-right font-semibold text-slate-900">190 €</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="overflow-hidden rounded-2xl border border-slate-100 shadow-sm">
                  <div className="bg-gradient-to-r from-slate-800 via-blue-900 to-slate-800 text-white px-6 py-3 font-bold text-lg">30 min</div>
                  <table className="w-full">
                    <tbody className="divide-y divide-slate-100">
                      <tr>
                        <td className="px-6 py-4 text-slate-700">1 trening</td>
                        <td className="px-6 py-4 text-right font-semibold text-slate-900">18 €</td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 text-slate-700">8 treninga (2x tjedno)</td>
                        <td className="px-6 py-4 text-right font-semibold text-slate-900">105 €</td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 text-slate-700">12 treninga (3x tjedno)</td>
                        <td className="px-6 py-4 text-right font-semibold text-slate-900">145 €</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            <section
              ref={masazaSection.ref}
              className={`bg-white rounded-2xl p-8 border border-slate-100 shadow-sm transition-all duration-700 ${masazaSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
            >
              <h2 className="text-3xl font-black text-center text-slate-800 mb-6">MASAŽA</h2>

              <div className="overflow-hidden rounded-2xl border border-slate-100 shadow-sm">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-slate-800 via-blue-900 to-slate-800 text-white">
                      <th className="px-6 py-4 text-left font-bold">USLUGA</th>
                      <th className="px-6 py-4 text-right font-bold">CIJENA</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="px-6 py-4 text-slate-700">Masaža parcijalna 15 min</td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-900">20 €</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-slate-700">Masaža na prijenosnoj stolici 15 min</td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-900">20 €</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-slate-700">Masaža na prijenosnoj stolici 5x15 min</td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-900">85 €</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-slate-700">Masaža 20 min (lice, vrat, dekolte)</td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-900">25 €</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-slate-700">Masaža 5x20 min (lice, vrat, dekolte)</td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-900">110 €</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-slate-700">Masaža 20 min (šake i ruke)</td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-900">25 €</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-slate-700">Masaža 5x20 min (šake i ruke)</td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-900">110 €</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-slate-700">Masaža parcijalna 30 min</td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-900">35 €</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-slate-700">Masaža parcijalna 5x30 min</td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-900">150 €</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-slate-700">Anticelulitna masaža 10x30 min</td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-900">230 €</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-slate-700">Masaža parcijalna 45 min</td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-900">50 €</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-slate-700">Masaža parcijalna 5x45 min</td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-900">220 €</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-slate-700">Masaža cijelo tijelo 60 min</td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-900">60 €</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-slate-700">Masaža sportska parcijalna 30 min</td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-900">50 €</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-slate-700">Masaža sportska cijelo tijelo 45 min</td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-900">70 €</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section
              ref={rukuSection.ref}
              className={`bg-white rounded-2xl p-8 border border-slate-100 shadow-sm transition-all duration-700 ${rukuSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
            >
              <h2 className="text-3xl font-black text-center text-slate-800 mb-6">
                NJEGA RUKU - <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">PARAFIN, MASAŽA</span>
              </h2>

              <div className="overflow-hidden rounded-2xl border border-slate-100 shadow-sm">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-slate-800 via-blue-900 to-slate-800 text-white">
                      <th className="px-6 py-4 text-left font-bold">USLUGA</th>
                      <th className="px-6 py-4 text-right font-bold">CIJENA</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="px-6 py-4 text-slate-700">Parafin za njegu ruku 20 min</td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-900">12 €</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-slate-700">Parafin za njegu ruku 5x20 min</td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-900">50 €</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-slate-700">Parafin za njegu ruku 40 min (piling, masaža šaka, parafin, krema)</td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-900">15 €</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-slate-700">Parafin za njegu ruku 5x40 min (piling, masaža šaka, parafin, krema)</td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-900">70 €</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-slate-700">Parafin + masaža šaka i cijelih ruku 45 min</td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-900">35 €</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-slate-700">Parafin + masaža šaka i cijelih ruku 5x45 min</td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-900">160 €</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section
              ref={licaSection.ref}
              className={`bg-white rounded-2xl p-8 border border-slate-100 shadow-sm transition-all duration-700 ${licaSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
            >
              <h2 className="text-3xl font-black text-center text-slate-800 mb-6">
                NJEGA LICA - <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">MASKE ZA HIDRATACIJU I REGENERACIJU KOŽE LICA</span>
              </h2>

              <div className="overflow-hidden rounded-2xl border border-slate-100 shadow-sm">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-slate-800 via-blue-900 to-slate-800 text-white">
                      <th className="px-6 py-4 text-left font-bold">USLUGA</th>
                      <th className="px-6 py-4 text-right font-bold">CIJENA</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="px-6 py-4 text-slate-700">Maska za lice 60 min (hidratacija kože)</td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-900">70 €</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-slate-700">Maska za lice 60 min (regeneracija - C vitamin)</td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-900">60 €</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-slate-700">Maska za lice 3x60 min (2x hidrat.. + 1x regen.)</td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-900">170 €</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section
              ref={zdravljeSection.ref}
              className={`bg-white rounded-2xl p-8 border border-slate-100 shadow-sm transition-all duration-700 ${zdravljeSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
            >
              <h2 className="text-3xl font-black text-center text-slate-800 mb-4">
                PAKETI <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">"MOJE ZDRAVLJE"</span>
              </h2>
              <p className="text-slate-600 mb-6 text-center max-w-3xl mx-auto">
                Ciljana kombinacija 30 min treninga "Po tvojoj mjeri" i 30 min masaže za poboljšanje pokretljivosti, više energije i smanjenje napetosti
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-100 rounded-2xl p-6">
                  <h3 className="text-2xl font-black text-center text-slate-800 mb-4">MINI</h3>
                  <ul className="space-y-2 mb-6 text-slate-700">
                    <li>• Trening "Po tvojoj mjeri" 5x30 min</li>
                    <li>• Masaža leđa 2 x 30 min</li>
                  </ul>
                  <p className="text-2xl font-black text-center text-slate-800">Cijena: 140 €</p>
                </div>

                <div className="bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-100 rounded-2xl p-6">
                  <h3 className="text-2xl font-black text-center text-slate-800 mb-4">MAXI</h3>
                  <ul className="space-y-2 mb-6 text-slate-700">
                    <li>• Trening "Po tvojoj mjeri" 10x30 min</li>
                    <li>• Masaža leđa 5 x 30 min</li>
                  </ul>
                  <p className="text-2xl font-black text-center text-slate-800">Cijena: 270 €</p>
                </div>
              </div>
            </section>

            <section
              ref={limfnaSection.ref}
              className={`bg-white rounded-2xl p-8 border border-slate-100 shadow-sm transition-all duration-700 ${limfnaSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
            >
              <h2 className="text-3xl font-black text-center text-slate-800 mb-4">
                APARATURNA LIMFNA DRENAŽA <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">(PRESOTERAPIJA)</span> - 30 min TRAJANJE TRETMANA
              </h2>
              <p className="text-slate-600 mb-6 text-center">
                Za poboljšanje cirkulacije, oblikovanje nogu, kod osjećaja umora u nogama, natečenosti...
              </p>

              <div className="overflow-hidden rounded-2xl border border-slate-100 shadow-sm max-w-2xl mx-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-slate-800 via-blue-900 to-slate-800 text-white">
                      <th className="px-6 py-4 text-left font-bold">TRETMAN</th>
                      <th className="px-6 py-4 text-right font-bold">CIJENA</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="px-6 py-4 text-slate-700">1 tretman</td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-900">30 €</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-slate-700">5 tretmana</td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-900">120 €</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-slate-700">10 tretmana</td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-900">220 €</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section
              ref={poklonSection.ref}
              className={`bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-100 rounded-2xl p-8 shadow-sm transition-all duration-700 ${poklonSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
            >
              <h2 className="text-3xl font-black text-center text-slate-800 mb-6">
                POKLON BON - <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">DIGITALNI I STANDARDNI</span>
              </h2>
              <div className="max-w-3xl mx-auto space-y-4 text-slate-700">
                <p>
                  Poklon bon se može kupiti za bilo koju uslugu po izboru, ali možete i kupiti poklon bon unaprijed određene vrijednosti <strong>(50 €, 100 €, 150 €)</strong>.
                </p>
                <p>
                  <strong>Digitalni</strong> vam možemo poslati na mail, a vi ga možete dalje poslati mailom ili isprintati i staviti u kuvertu te predati osobi kojoj je namijenjen.
                </p>
                <p>
                  Za <strong>standardni poklon bon</strong> je potrebno doći osobno kod nas u EsteFit centar.
                </p>
              </div>
            </section>
          </div>
        </div>
      <ReviewsAndMap/>          
       
      </main>

      <Footer />
    </div>
  );
}