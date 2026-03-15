import { useState, useEffect, useRef } from 'react';
import { MapPin, Phone, Mail, ArrowRight } from 'lucide-react';

function useScrollAnimation(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}

export default function ReviewsAndMap() {
  const mapSection = useScrollAnimation(0.15);

  return (
    <>
      <section
        ref={mapSection.ref}
        className="relative py-32 overflow-hidden bg-gradient-to-b from-sky-400 via-sky-600 to-cyan-700"
      >
        {/* Top wave to blend with previous section */}
        <svg
          className="absolute top-0 left-0 w-full"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          style={{ transform: 'translateY(-99%)' }}
        >
          <path
            d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z"
            fill="currentColor"
            className="text-sky-400"
          />
        </svg>

        {/* Color sheen overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(37,99,235,0.16)_0%,rgba(14,165,233,0.16)_50%,rgba(6,182,212,0.14)_100%)]" />

        {/* Decorative shapes */}
        <div
          className={`absolute top-20 left-10 w-32 h-32 border-2 border-blue-400/30 rounded-full transition-all duration-[1500ms] ${
            mapSection.isVisible ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-45'
          }`}
        />
        <div
          className={`absolute bottom-32 right-16 w-24 h-24 border-2 border-sky-400/30 rounded-full transition-all duration-[1500ms] delay-200 ${
            mapSection.isVisible ? 'opacity-100 rotate-0' : 'opacity-0 rotate-45'
          }`}
        />

        <div
          className={`absolute top-16 right-20 w-3 h-3 bg-blue-400/60 rounded-full transition-all duration-1000 ${
            mapSection.isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div
          className={`absolute bottom-40 left-24 w-4 h-4 bg-sky-400/50 rounded-full transition-all duration-1000 delay-200 ${
            mapSection.isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2
            className={`text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 leading-tight transition-all duration-1000 ${
              mapSection.isVisible
                ? 'opacity-100 translate-y-0 scale-100'
                : 'opacity-0 translate-y-12 scale-95'
            }`}
          >
            Upute do nas
          </h2>

          <p
            className={`text-2xl md:text-3xl text-slate-200/90 mb-12 transition-all duration-700 ${
              mapSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '150ms' }}
          >
            Pogledaj kartu i kako doći do nas
          </p>

          <div
            className={`flex flex-col md:flex-row items-center justify-center gap-4 mb-12 transition-all duration-700 ${
              mapSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <a
              href="tel:+385923817208"
              className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 border border-white/20 hover:bg-white/15"
            >
              <Phone size={20} className="text-blue-200" />
              <span className="font-semibold text-white">092 3817 208</span>
            </a>

            <a
              href="mailto:info@estefit.eu"
              className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 border border-white/20 hover:bg-white/15"
            >
              <Mail size={20} className="text-cyan-200" />
              <span className="font-semibold text-white">info@estefit.eu</span>
            </a>

            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl shadow-md border border-white/20">
              <MapPin size={20} className="text-sky-200" />
              <span className="font-semibold text-white">Radnička cesta 20A, 6. kat, Zagreb</span>
            </div>
          </div>

          <div
            className={`max-w-4xl mx-auto mb-12 transition-all duration-700 ${
              mapSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/20">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2781.3597167339985!2d15.99396637673312!3d45.80405381069829!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4765d7fbf2468d97%3A0xaf2a6b0e99b90e8a!2sEsteFit%20Zagreb!5e0!3m2!1sen!2shr!4v1765652948384!5m2!1sen!2shr"
                width="100%"
                height="380"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="mt-8 text-center">
              <a
                href="https://www.google.com/maps/dir//EsteFit+Zagreb"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl hover:from-blue-400 hover:to-cyan-400 hover:-translate-y-0.5 transition-all duration-300"
              >
                <MapPin size={20} />
                Otvori Google Maps navigaciju
                <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM BRIDGE INTO FOOTER */}
        {/* This creates a smooth fade into the Footer's blue-900 start, plus subtle wave highlights */}
        {/* BOTTOM BRIDGE INTO FOOTER (LIGHTER SHADES, NO WHITE WASH) */}
{/* BOTTOM BRIDGE (LIGHTER) */}
<div className="pointer-events-none absolute inset-x-0 bottom-0 h-56">
  {/* brighter midpoint + brighter end */}
  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-sky-600/25 to-blue-700" />

  {/* extra lift near the very bottom */}
  <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-cyan-700/35" />

  {/* subtle wave highlights (tinted, not white) */}
  <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
    <path
      d="M0,100 Q360,50 720,100 T1440,100 L1440,200 L0,200 Z"
      fill="rgba(56,189,248,0.14)"  // sky tint
    />
    <path
      d="M0,130 Q360,80 720,130 T1440,130 L1440,200 L0,200 Z"
      fill="rgba(34,211,238,0.12)"  // cyan tint
    />
  </svg>
</div>


      </section>
    </>
  );
}
