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

export default function PolitikaOKolacicimaPage() {
  const [heroVisible, setHeroVisible] = useState(false);
  const contentAnimation = useScrollAnimation(0.1);

  useEffect(() => {
    setHeroVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 overflow-hidden">
      <Navigation />

      <section className="relative py-32 overflow-hidden">
        <img src="https://images.pexels.com/photos/5749155/pexels-photo-5749155.jpeg?auto=compress&cs=tinysrgb&w=1920" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-800/80 via-blue-900/70 to-slate-800/80" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl" />
        <div className={`relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center transition-all duration-1000 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">Politika o kolačićima</h1>
          <p className="text-slate-400">Ažurirano: listopad 29, 2025</p>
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
            <p className="text-slate-600 leading-relaxed mb-6">
              Ova Politika kolačića posljednji je put ažurirana listopad 29, 2025 i primjenjuje se na građane i stalne rezidente Europskog gospodarskog prostora i Švicarske.
            </p>

            <h2 className="text-2xl font-black text-slate-800 mb-4 mt-8">1. Uvod</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Naše web mjesto https://www.estefit.eu (u daljnjem tekstu: "web mjesto") koristi kolačiće i druge srodne tehnologije (radi praktičnosti sve tehnologije nazivaju se "kolačići"). Kolačiće postavljaju i treće strane sa kojima surađujemo. U donjem dokumentu obavještavamo vas o upotrebi kolačića na našoj web stranici.
            </p>

            <h2 className="text-2xl font-black text-slate-800 mb-4 mt-8">2. Što su kolačići?</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Kolačić je mala jednostavna datoteka koja se šalje zajedno sa stranicama ove web-stranice i koju vaš preglednik sprema na tvrdi disk vašeg računala ili drugog uređaja. Informacije pohranjene u njima mogu se vratiti na naše poslužitelje ili na poslužitelje relevantnih trećih strana tijekom sljedećeg posjeta.
            </p>

            <h2 className="text-2xl font-black text-slate-800 mb-4 mt-8">3. Što su skripte?</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Skripta je dio programskog koda koji se koristi za pravilno i interaktivno funkcioniranje naše web-stranice. Ovaj kod se izvršava na našem poslužitelju ili na vašem uređaju.
            </p>

            <h2 className="text-2xl font-black text-slate-800 mb-4 mt-8">4. Što je web beacon?</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Web beacon (ili pixel tag) je mali, nevidljivi dio teksta ili slike na web stranici koji se koristi za praćenje prometa na web-stranici. Da biste to učinili, razni podaci o vama pohranjuju se pomoću web-pratilica.
            </p>

            <h2 className="text-2xl font-black text-slate-800 mb-4 mt-8">5. Kolačići</h2>

            <h3 className="text-xl font-bold text-slate-800 mb-3 mt-6">5.1 Tehnički ili funkcionalni kolačići</h3>
            <p className="text-slate-600 leading-relaxed mb-6">
              Neki kolačići osiguravaju da određeni dijelovi web-stranice rade ispravno i da vaše korisničke postavke ostaju poznate. Postavljanjem funkcionalnih kolačića olakšavamo vam posjet našoj web-stranici. Na taj način ne morate više puta unositi iste podatke prilikom posjete našoj web-stranici i, na primjer, artikli ostaju u vašoj košarici dok ne platite. Ove kolačiće možemo postaviti bez vašeg pristanka.
            </p>

            <h3 className="text-xl font-bold text-slate-800 mb-3 mt-6">5.2 Statistički kolačići</h3>
            <p className="text-slate-600 leading-relaxed mb-6">
              Statističke kolačiće koristimo za optimiziranje iskustva web stranice za naše korisnike. Ovim statističkim kolačićima dobivamo uvid u upotrebu naše web stranice. Tražimo vaše dopuštenje za postavljanje statističkih kolačića.
            </p>

            <h3 className="text-xl font-bold text-slate-800 mb-3 mt-6">5.3 Kolačići za marketing/praćenje</h3>
            <p className="text-slate-600 leading-relaxed mb-6">
              Marketinški/kolačići za praćenje su kolačići ili bilo koji drugi oblik lokalne pohrane, koji se koriste za stvaranje korisničkih profila za prikaz oglašavanja ili za praćenje korisnika na ovoj web-stranici ili na nekoliko web-stranica u slične marketinške svrhe.
            </p>

            <h2 className="text-2xl font-black text-slate-800 mb-4 mt-8">6. Postavljeni kolačići</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              <strong>Razno</strong><br />
              Svrha u tijeku istrage<br />
              Consent to service razno
            </p>

            <h2 className="text-2xl font-black text-slate-800 mb-4 mt-8">7. Pristanak</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Kada prvi put posjetite našu web-stranicu, prikazat ćemo vam skočni prozor s objašnjenjem o kolačićima. Čim kliknete na "Spremi preference", pristajete na korištenje kategorija kolačića i dodataka koje ste odabrali u skočnom prozoru, kao što je opisano u ovim Pravilima o kolačićima. Možete onemogućiti korištenje kolačića putem svog preglednika, ali imajte na umu da naša web-stranica možda više neće raditi ispravno.
            </p>

            <h3 className="text-xl font-bold text-slate-800 mb-3 mt-6">7.1 Upravljajte postavkama pristanka</h3>
            <ul className="list-disc list-inside text-slate-600 mb-6 ml-4">
              <li>Funkcionalni - Uvijek aktivni</li>
              <li>Postavke</li>
              <li>Statistika</li>
              <li>Marketing</li>
            </ul>

            <h2 className="text-2xl font-black text-slate-800 mb-4 mt-8">8. Omogućavanje/onemogućavanje i brisanje kolačića</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Svoj internetski preglednik možete koristiti za automatsko ili ručno brisanje kolačića. Također možete odrediti da se određeni kolačići ne smiju postavljati. Druga je mogućnost promijeniti postavke internetskog preglednika tako da primate poruku svaki put kad se stavi kolačić. Dodatne informacije o ovim opcijama potražite u uputama u odjeljku za pomoć vašeg preglednika.
            </p>
            <p className="text-slate-600 leading-relaxed mb-6">
              Imajte na umu da naša web stranica možda neće ispravno raditi ako su svi kolačići onemogućeni. Ako izbrišete kolačiće u svom pregledniku, oni će se ponovno postaviti nakon vašeg pristanka kada ponovno posjetite našu web stranicu.
            </p>

            <h2 className="text-2xl font-black text-slate-800 mb-4 mt-8">9. Vaša prava u pogledu osobnih podataka</h2>
            <p className="text-slate-600 leading-relaxed mb-4">Imate sljedeća prava u pogledu svojih osobnih podataka:</p>
            <ul className="list-disc list-inside text-slate-600 mb-6 ml-4 space-y-2">
              <li>Pravo na korištenje osobnih podataka: Imate pravo znati zašto su vaši osobni podaci potrebni, što će se s njima dogoditi i koliko dugo će se čuvati.</li>
              <li>Pravo pristupa: Imate pravo pristupa svojim osobnim podacima koji su nam poznati.</li>
              <li>Pravo na ispravak: imate pravo dopuniti, ispraviti, izbrisati ili blokirati svoje osobne podatke kad god želite.</li>
              <li>Ako nam date svoju suglasnost za obradu vaših podataka, imate pravo opozvati tu privolu i izbrisati svoje osobne podatke.</li>
              <li>Pravo prijenosa podataka: imate pravo zatražiti sve svoje osobne podatke od kontrolora i prenijeti ih u cijelosti drugom kontroloru.</li>
              <li>Pravo na prigovor: možete prigovoriti obradi svojih podataka. U skladu smo s tim, osim ako ne postoje opravdani razlozi za obradu.</li>
            </ul>
            <p className="text-slate-600 leading-relaxed mb-6">
              Da biste iskoristili ta prava, obratite nam se. Pogledajte podatke za kontakt na dnu politike kolačića. Ako imate pritužbu o tome kako postupamo s vašim podacima, željeli bismo to čuti od vas, ali imate pravo podnijeti pritužbu i nadzornom tijelu (Tijelu za zaštitu podataka).
            </p>

            <h2 className="text-2xl font-black text-slate-800 mb-4 mt-8">10. Kontakt podaci</h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              Za pitanja i/ili komentare o našoj Politici kolačića i ovoj izjavi, molimo da nas kontaktirate koristeći sljedeće kontakt podatke:
            </p>
            <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl p-6 border border-teal-100 mb-6">
              <p className="text-slate-800 font-semibold">Estefit</p>
              <p className="text-slate-600">Radnička cesta 20 A/ 6. kat, Zagreb</p>
              <p className="text-slate-600">Hrvatska</p>
              <p className="text-slate-600">Web-stranica: https://www.estefit.eu</p>
              <p className="text-slate-600">E-mail: info@estefit.eu</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
