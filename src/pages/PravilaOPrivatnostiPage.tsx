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

export default function PravilaOPrivatnostiPage() {
  const [heroVisible, setHeroVisible] = useState(false);
  const contentAnimation = useScrollAnimation(0.1);

  useEffect(() => {
    setHeroVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 overflow-hidden">
      <Navigation />

      <section className="relative py-32 overflow-hidden">
        <img src="https://images.pexels.com/photos/5356694/pexels-photo-5356694.jpeg?auto=compress&cs=tinysrgb&w=1920" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-800/80 via-blue-900/70 to-slate-800/80" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl" />
        <div className={`relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center transition-all duration-1000 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">Pravila o privatnosti</h1>
          <p className="text-slate-400">Zadnje ažuriranje: 2.7.2025.</p>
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
              <h2 className="text-2xl font-black text-slate-800 mb-2">POLITIKA PRIVATNOSTI</h2>
              <p className="text-slate-600 leading-relaxed">
                Zaštita osobnih podataka naših korisnika i posjetitelja web stranice nam je izuzetno važna. U ovoj Politici privatnosti objašnjavamo koje podatke prikupljamo, kako ih koristimo, u koje svrhe te koja su vaša prava, u skladu s Uredbom (EU) 2016/679 (Opća uredba o zaštiti podataka – GDPR) i Zakonom o provedbi Opće uredbe o zaštiti podataka.
              </p>
            </div>

            <h2 className="text-2xl font-black text-slate-800 mb-4 mt-8">1. Voditelj obrade</h2>
            <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl p-6 border border-teal-100 mb-6">
              <p className="text-slate-800 font-semibold mb-2">MotivEfekt d.o.o. za usluge i trgovinu</p>
              <p className="text-slate-600">Ozaljska ulica 93, 10000 Zagreb, Hrvatska</p>
              <p className="text-slate-600">OIB: 26105614390</p>
              <p className="text-slate-600">MBS: 081206470, Trgovački sud u Zagrebu</p>
              <p className="text-slate-600">Član uprave: Gabrijela Andrijević</p>
              <p className="text-slate-600">Email: info@estefit.eu</p>
            </div>

            <h2 className="text-2xl font-black text-slate-800 mb-4 mt-8">2. Koje osobne podatke prikupljamo?</h2>
            <p className="text-slate-600 leading-relaxed mb-4">Putem web stranice možemo prikupljati sljedeće kategorije podataka:</p>
            <ul className="list-disc list-inside text-slate-600 mb-6 ml-4 space-y-2">
              <li>Ime i prezime (ako ga unesete u kontakt formu)</li>
              <li>E-mail adresa</li>
              <li>Broj telefona (ako ga unesete)</li>
              <li>IP adresa</li>
              <li>Podaci o uređaju i pregledniku</li>
              <li>Aktivnosti na web stranici (kroz kolačiće i alate trećih strana)</li>
            </ul>

            <h2 className="text-2xl font-black text-slate-800 mb-4 mt-8">3. Način prikupljanja podataka</h2>
            <p className="text-slate-600 leading-relaxed mb-4">Osobne podatke prikupljamo putem:</p>
            <ul className="list-disc list-inside text-slate-600 mb-6 ml-4 space-y-2">
              <li>Kontakt forme</li>
              <li>Alata za analizu (Google Analytics)</li>
              <li>Marketinških alata (Facebook Pixel)</li>
            </ul>

            <h2 className="text-2xl font-black text-slate-800 mb-4 mt-8">4. Svrha obrade</h2>
            <p className="text-slate-600 leading-relaxed mb-4">Vaše osobne podatke koristimo u sljedeće svrhe:</p>
            <ul className="list-disc list-inside text-slate-600 mb-6 ml-4 space-y-2">
              <li>Odgovaranje na upite poslane putem kontakt forme</li>
              <li>Slanje informacija na vaš zahtjev</li>
              <li>Analiza posjećenosti i poboljšanje funkcionalnosti web stranice (Google Analytics)</li>
              <li>Prikaz relevantnih oglasa putem Facebook oglašavanja (Facebook Pixel)</li>
              <li>Osiguranje tehničke sigurnosti web stranice</li>
              <li>Ispunjavanje zakonskih obveza</li>
            </ul>

            <h2 className="text-2xl font-black text-slate-800 mb-4 mt-8">5. Pravna osnova za obradu</h2>
            <p className="text-slate-600 leading-relaxed mb-4">Obradu osobnih podataka temeljimo na sljedećim pravnim osnovama:</p>
            <ul className="list-disc list-inside text-slate-600 mb-6 ml-4 space-y-2">
              <li>Privola korisnika (čl. 6. st. 1. točka a GDPR) – npr. prihvaćanje kolačića</li>
              <li>Izvršavanje predugovornih radnji (čl. 6. st. 1. točka b)</li>
              <li>Zakonske obveze (čl. 6. st. 1. točka c)</li>
              <li>Legitimni interes (čl. 6. st. 1. točka f) – npr. sigurnost sustava</li>
            </ul>

            <h2 className="text-2xl font-black text-slate-800 mb-4 mt-8">6. Dijeljenje podataka s trećim stranama</h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              Vaše podatke možemo podijeliti s pouzdanim partnerima koji nam pomažu u održavanju i optimizaciji web stranice, i to samo u mjeri nužnoj za izvršenje usluge:
            </p>
            <ul className="list-disc list-inside text-slate-600 mb-6 ml-4 space-y-2">
              <li>Web hosting partner</li>
              <li>Google LLC (Google Analytics)</li>
              <li>Meta Platforms Inc. (Facebook Pixel)</li>
              <li>Tehnički partneri za održavanje web stranice</li>
            </ul>
            <p className="text-slate-600 leading-relaxed mb-6">
              Svi pružatelji usluga su ugovorno obvezni čuvati povjerljivost podataka i pridržavati se GDPR-a.
            </p>

            <h2 className="text-2xl font-black text-slate-800 mb-4 mt-8">7. Prijenos podataka izvan EU</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              U određenim slučajevima (npr. kod korištenja Google Analytics i Facebook Pixela), osobni podaci mogu biti preneseni u treće zemlje, uključujući SAD. Takav prijenos provodi se temeljem standardnih ugovornih klauzula i dodatnih sigurnosnih mjera u skladu s GDPR-om.
            </p>

            <h2 className="text-2xl font-black text-slate-800 mb-4 mt-8">8. Razdoblje pohrane podataka</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Podatke prikupljene putem kontakt forme čuvamo onoliko dugo koliko je potrebno za komunikaciju i evidenciju. Podaci iz kolačića i analitike čuvaju se sukladno postavkama tih alata (npr. do 14 mjeseci za Google Analytics).
            </p>

            <h2 className="text-2xl font-black text-slate-800 mb-4 mt-8">9. Vaša prava</h2>
            <p className="text-slate-600 leading-relaxed mb-4">Imate sljedeća prava:</p>
            <ul className="list-disc list-inside text-slate-600 mb-6 ml-4 space-y-2">
              <li>Pravo na pristup – uvid u svoje osobne podatke</li>
              <li>Pravo na ispravak – ispravak netočnih ili nepotpunih podataka</li>
              <li>Pravo na brisanje – kada podaci više nisu potrebni</li>
              <li>Pravo na ograničenje obrade</li>
              <li>Pravo na prijenos podataka</li>
              <li>Pravo na prigovor</li>
              <li>Pravo na povlačenje privole – ako se obrada temelji na privoli</li>
            </ul>
            <p className="text-slate-600 leading-relaxed mb-6">
              Za ostvarenje svojih prava kontaktirajte nas putem emaila: info@estefit.eu
            </p>
            <p className="text-slate-600 leading-relaxed mb-6">
              Također, imate pravo podnijeti pritužbu Agenciji za zaštitu osobnih podataka (AZOP): www.azop.hr
            </p>

            <h2 className="text-2xl font-black text-slate-800 mb-4 mt-8">10. Sigurnost podataka</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Poduzimamo sve odgovarajuće tehničke i organizacijske mjere za zaštitu vaših osobnih podataka od neovlaštenog pristupa, zlouporabe, gubitka ili uništenja.
            </p>

            <h2 className="text-2xl font-black text-slate-800 mb-4 mt-8">11. Promjene Politike privatnosti</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Ova politika može se povremeno mijenjati radi usklađivanja s pravnim izmjenama ili promjenama u načinu poslovanja. Nova verzija bit će objavljena na web stranici s datumom ažuriranja.
            </p>
            <p className="text-slate-600 leading-relaxed mb-6">
              <strong>Zadnje ažuriranje: 2.7.2025.</strong>
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
