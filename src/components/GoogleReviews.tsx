import { useState, useRef, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const TRUNCATE_LENGTH = 150;

const reviews = [
  {
    name: 'Ana Butara',
    timeAgo: '4 years ago',
    text: 'U EsteFit dolazim na osobne treninge od samog otvorenja. Motiv je bila prvenstveno rehabilitacija, a po oporavku, nastavili smo sa programom redukcije suvišne težine. Nakon značajnog gubitka kilograma i postizanja forme života, mogu samo dati svoju iskrenu preporuku za EsteFit. Očekuje vas personaliziran pristup, stručnost i posvećenost, a samim time i - rezultat!',
    initial: 'A',
    color: 'bg-gray-500',
  },
  {
    name: 'Goran Bozic',
    timeAgo: '4 years ago',
    text: 'Iako u EsteFitu vježbam tek nešto više od pola godine, vrlo sam zadovoljan postignutim napretkom, i fizički i mentalno. Raspored termina je vrlo fleksibilan, a moguće je kombinirati i vježbanje online te uživo u dobro opremljenom i ugodnom prostoru. Svaki trening je uvijek izveden na istoj visokoj razini standarda. Svakako preporučam!',
    initial: 'G',
    color: 'bg-orange-500',
  },
  {
    name: 'Meli ŠP',
    timeAgo: '6 years ago',
    text: 'Njegu lica i tijela sam prepustila stručnom timu EsteFit. Individualan i profesionalan pristup garantiraju rezultate i njegovan izgled, a za opuštanje i bolna leđa najbolja je masaža. Moj njegovan izgled lica je najbolja preporuka mojim prijateljicama koje su se također priključile zadovoljnim klijentima. Svaka žena voli čuti pohvale za svoj njegovan izgled, a EsteFit tim nam to i omogućuje!',
    initial: 'M',
    color: 'bg-green-700',
  },
  {
    name: 'Kristina Purma',
    timeAgo: '6 years ago',
    text: 'Prezadovoljna sam uslugama i pristupom u EsteFit-u. Od kada koristim njihove usluge moji problemi s kralježnicom značajno su se smanjili. Često imam i druge povrede uslijed bavljenja sportom, a vježbe u EsteFit-u mi uvijek ubrzaju i olakšaju oporavak. Pristup je profesionalan i prilagođen pojedincu. Odlično je što na jednom mjestu mogu odraditi trening/vježbe, masažu, a isto tako i neki od ponuđenih tretmana za njegu lica i tijela.',
    initial: 'K',
    color: 'bg-teal-600',
  },
  {
    name: 'Djurdja Esih',
    timeAgo: '4 years ago',
    text: 'Pred nešto više od dvije godine počela sam redovito dolaziti u Estefit na treninge i masaže te anti-age tretmane. Jako sam zadovoljna, pristup svakom pojedincu je personaliziran, ovisno o tegobama i potrebama... A upravo je ta kombinacija dobitna za održavanje kondicije, sprečavanje bolova kralježnice i postizanje dobrog raspoloženja, očuvanja zdravog duha u zdravom tijelu...Zadnja nam je godina svima bila izazovna i puna stresova, a rad od kuće uz sve dobre strane donio nažalost i fizičku pasivnost. EsteFit tim je i tim novim okolnostima ponudio rješenje: redovne on-line treninge putem skypea! A uz to još jedan novitet: nordijsko hodanje u Maksimiru, uživanje u kretanju na zraku, u prirodi! Osim toga, ugodne masaže i tretmani i dalje su mogući, uz poštivanje svih potrebnih zdravstvenih mjera...tako da i njih i dalje koristim, to mi je najugodniji način opuštanja nakon stresnog radnog tjedna provednog za računalom. Velike i najiskrenije preporuke EsteFit timu!',
    initial: 'D',
    color: 'bg-blue-600',
  },
  {
    name: 'mihaela perkov',
    timeAgo: '6 years ago',
    text: 'Između raznih isprobanih terapija i treninga, izvrsno pogođena stvar za bolnu kralježnicu! Sviđa mi se individualiziran pristup, motiviranost i to što se vježbe prilagode na način da ih svatko može izvesti i od njih imati koristi, a da pritom nema straha od ozljeda uslijed pogrešnog izvođenja. Za svaku pohvalu!',
    initial: 'M',
    color: 'bg-rose-500',
  },
  {
    name: 'Ljubo Pekic',
    timeAgo: '6 years ago',
    text: 'Zbog bolova u lumbarnom dijelu koji se je protekao do pete, na preporuku otisao sam u Estefit. Nakon nekoliko puta madicinske masaze vise ne osjećam bolove. Osoblje je prikazano i profesionalno. Za svaku pohvalu i preporuku. Supruga ima problema sa malim zglobovima sake te je i ona otišla u Estefit. Nakon pili ga, masaže i parafina, sada može stisnuti šake. Hvala osoblju.',
    initial: 'L',
    color: 'bg-amber-600',
  },
  {
    name: 'Duda Pekic',
    timeAgo: '6 years ago',
    text: 'Već duže vrijeme kod njih dolazim iz istočnog dijela Zagreba. Zašto ? Bila sam u jednom grču a nakon tjedne medicincke masaže sada sam kao nova. Preporučam .',
    initial: 'D',
    color: 'bg-orange-600',
  },
  {
    name: 'Gordana Habuš',
    timeAgo: '6 years ago',
    text: 'Redovito vjezbanje pod strucnim nadzorom u bitnome je umanjilo moje tegobe sa isjasom i vratnom kraljeznicom. Osjecam se razgibano, elasticno i mladjahno. Toplo preporucam svima koji imaju zdravstvenih tegoba .',
    initial: 'G',
    color: 'bg-sky-600',
  },
  {
    name: 'Šime Ivković',
    timeAgo: '4 years ago',
    text: 'Odličan usluge za nekog tko ima problema s leđima. Već dvije godine idem na treninge i masaže i jako sam zadovoljan.',
    initial: 'Š',
    color: 'bg-green-600',
  },
  {
    name: 'Rafaela Plentaj',
    timeAgo: '4 years ago',
    text: 'Profesionalno i ugodno okruzenje s fleksibilnim terminima. Preporuke!',
    initial: 'R',
    color: 'bg-teal-500',
  },
  {
    name: 'Ozren Erceg',
    timeAgo: '4 years ago',
    text: 'Super zadovoljan, jako profesionalno i strucno, iskrena preporuka',
    initial: 'O',
    color: 'bg-cyan-600',
  },
  {
    name: 'Marijana Erceg',
    timeAgo: '4 years ago',
    text: 'Odlicno, za svaku preporuku!',
    initial: 'M',
    color: 'bg-pink-500',
  },
];

function GoogleIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}

function StarRating({ count = 5, size = 18 }: { count?: number; size?: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(count)].map((_, i) => (
        <Star key={i} size={size} className="text-amber-400 fill-amber-400" />
      ))}
    </div>
  );
}

const AUTO_SCROLL_INTERVAL = 4000;
const CARD_WIDTH_DESKTOP = 260;
const CARD_GAP = 16;

export default function GoogleReviews() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [expandedReviews, setExpandedReviews] = useState<Set<number>>(new Set());
  const [activeDot, setActiveDot] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const autoScrollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const getCardWidth = useCallback(() => {
    if (!scrollRef.current) return CARD_WIDTH_DESKTOP + CARD_GAP;
    return scrollRef.current.clientWidth < 640
      ? scrollRef.current.clientWidth - 32 + CARD_GAP
      : CARD_WIDTH_DESKTOP + CARD_GAP;
  }, []);

  const updateScrollState = useCallback(() => {
    if (!scrollRef.current) return;
    const el = scrollRef.current;
    const maxScroll = el.scrollWidth - el.clientWidth;

    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < maxScroll - 10);

    if (maxScroll <= 0) {
      setActiveDot(0);
      return;
    }

    const scrollRatio = el.scrollLeft / maxScroll;
    setActiveDot(Math.min(Math.round(scrollRatio * 8), 8));
  }, [getCardWidth]);

  const scroll = useCallback((direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const cardStep = getCardWidth();
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -cardStep : cardStep,
      behavior: 'smooth',
    });
  }, [getCardWidth]);

  const scrollNext = useCallback(() => {
    if (!scrollRef.current) return;
    const el = scrollRef.current;
    const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 10;
    if (atEnd) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      el.scrollBy({ left: getCardWidth(), behavior: 'smooth' });
    }
  }, [getCardWidth]);

  const startAutoScroll = useCallback(() => {
    if (autoScrollRef.current) clearInterval(autoScrollRef.current);
    autoScrollRef.current = setInterval(scrollNext, AUTO_SCROLL_INTERVAL);
  }, [scrollNext]);

  const stopAutoScroll = useCallback(() => {
    if (autoScrollRef.current) {
      clearInterval(autoScrollRef.current);
      autoScrollRef.current = null;
    }
  }, []);

  const handleArrowClick = useCallback((direction: 'left' | 'right') => {
    stopAutoScroll();
    scroll(direction);
    startAutoScroll();
  }, [scroll, stopAutoScroll, startAutoScroll]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateScrollState, { passive: true });
    updateScrollState();
    startAutoScroll();

    const onResize = () => updateScrollState();
    window.addEventListener('resize', onResize);

    return () => {
      el.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', onResize);
      stopAutoScroll();
    };
  }, [updateScrollState, startAutoScroll, stopAutoScroll]);

  return (
    <div
      className="max-w-6xl mx-auto"
      onMouseEnter={stopAutoScroll}
      onMouseLeave={startAutoScroll}
    >
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <span className="text-5xl md:text-6xl font-black text-slate-800">4.9</span>
          <div>
            <StarRating size={20} />
            <p className="text-slate-500 text-sm mt-1">
              <span className="font-semibold text-slate-700">
                G<span className="text-red-500">o</span>
                <span className="text-amber-500">o</span>
                <span className="text-blue-500">g</span>
                <span className="text-green-500">l</span>
                <span className="text-red-500">e</span>
              </span>
            </p>
          </div>
        </div>
        <a
          href="https://search.google.com/local/writereview?placeid=ChIJl41G8vvXZUcRig65mQ5rKq8"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm py-2.5 px-5 rounded-full transition-colors"
        >
          Review us on Google
        </a>
      </div>

      <div className="relative">
        {canScrollLeft && (
          <button
            onClick={() => handleArrowClick('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 z-10 w-10 h-10 bg-white rounded-full shadow-lg border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors"
          >
            <ChevronLeft size={20} className="text-slate-600" />
          </button>
        )}

        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scroll-smooth pb-4 select-none"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <style>{`[data-reviews-scroll]::-webkit-scrollbar { display: none; }`}</style>
          {reviews.map((review, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-[calc(100vw-4rem)] sm:w-[260px] bg-white rounded-xl border border-slate-200 p-5"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="relative">
                  <div className={`w-10 h-10 ${review.color} rounded-full flex items-center justify-center text-white font-bold text-sm`}>
                    {review.initial}
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-white rounded-full flex items-center justify-center">
                    <GoogleIcon size={12} />
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1">
                    <p className="text-slate-800 font-semibold text-sm truncate">{review.name}</p>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="#4285F4">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                  </div>
                  <p className="text-slate-400 text-xs">{review.timeAgo}</p>
                </div>
              </div>
              <StarRating size={16} />
              <p className="text-slate-600 text-sm leading-relaxed mt-3">
                {review.text.length > TRUNCATE_LENGTH && !expandedReviews.has(index)
                  ? review.text.slice(0, TRUNCATE_LENGTH) + '...'
                  : review.text}
              </p>
              {review.text.length > TRUNCATE_LENGTH && (
                <button
                  onClick={() => {
                    setExpandedReviews(prev => {
                      const next = new Set(prev);
                      if (next.has(index)) {
                        next.delete(index);
                      } else {
                        next.add(index);
                      }
                      return next;
                    });
                  }}
                  className="text-blue-600 text-sm font-medium mt-2 inline-block hover:text-blue-800 transition-colors cursor-pointer"
                >
                  {expandedReviews.has(index) ? 'Show less' : 'Read more'}
                </button>
              )}
            </div>
          ))}
        </div>

        {canScrollRight && (
          <button
            onClick={() => handleArrowClick('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 z-10 w-10 h-10 bg-white rounded-full shadow-lg border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors"
          >
            <ChevronRight size={20} className="text-slate-600" />
          </button>
        )}
      </div>

      <div className="flex justify-center gap-1.5 mt-6">
        {[...Array(9)].map((_, dot) => (
          <div
            key={dot}
            className={`w-1.5 h-1.5 rounded-full transition-colors ${
              dot === activeDot ? 'bg-blue-600' : 'bg-slate-300'
            }`}
          />
        ))}
      </div>

      <div className="sm:hidden mt-6 text-center">
        <a
          href="https://g.page/r/CYoOuZkOq6ovEBM/review"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm py-2.5 px-5 rounded-full transition-colors"
        >
          Review us on Google
        </a>
      </div>
    </div>
  );
}
