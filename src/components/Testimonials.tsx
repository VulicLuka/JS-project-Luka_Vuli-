import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Ana Butara',
      text: 'U EsteFit dolazim od samog otvaranja, prvenstveno zbog rehabilitacije. Nakon oporavka nastavili smo s programom redukcije viška kilograma. Nakon značajnog gubitka težine i postignute forme, mogu dati iskrenu preporuku.',
      rating: 5,
      initials: 'AB',
      services: ['Rehabilitacija', 'Vježbanje']
    },
    {
      name: 'Meli S.',
      text: 'Prepustila sam njegu lica i tijela profesionalnom EsteFit timu. Individualan i stručan pristup jamči rezultate, a masaže su odlične za opuštanje i bolove u leđima. Preporučujem svima.',
      rating: 5,
      initials: 'MS',
      services: ['Njega lica', 'Masaža']
    },
    {
      name: 'Kristina P.',
      text: 'Vrlo sam zadovoljna uslugama i pristupom u EsteFitu. Problemi s kralježnicom su se značajno smanjili, a kombinacija treninga, masaže i tretmana njege lica i tijela na jednom mjestu mi jako odgovara.',
      rating: 5,
      initials: 'KP',
      services: ['Vježbanje', 'Masaža', 'Estetika']
    },
    {
      name: 'Ljubo P.',
      text: 'Zbog bolova u donjem dijelu leđa došao sam u EsteFit po preporuci. Nakon nekoliko medicinskih masaža bolovi su nestali. Osoblje je stručno i profesionalno. Svaka preporuka.',
      rating: 5,
      initials: 'LP',
      services: ['Medicinska masaža']
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-teal-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Što klijenti kažu o nama
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Stotine zadovoljnih klijenata koji koriste naše raznolike usluge
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-lg hover:border-teal-100 transition-all duration-300 relative"
            >
              <Quote className="absolute top-6 right-6 text-teal-100" size={48} />

              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-full flex items-center justify-center shadow-lg shadow-teal-500/25">
                  <span className="text-white font-bold text-lg">
                    {testimonial.initials}
                  </span>
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-lg">
                    {testimonial.name}
                  </p>
                  <div className="flex items-center gap-0.5">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="text-yellow-400 fill-yellow-400" size={16} />
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-slate-600 leading-relaxed mb-5 relative z-10">
                "{testimonial.text}"
              </p>

              <div className="flex flex-wrap gap-2">
                {testimonial.services.map((service, i) => (
                  <span
                    key={i}
                    className="inline-block bg-teal-50 text-teal-700 text-xs font-medium px-3 py-1.5 rounded-full"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="https://www.google.com/search?q=estefit+zagreb+recenzije"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-slate-600 hover:text-teal-600 transition-colors"
          >
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="text-yellow-400 fill-yellow-400" size={20} />
              ))}
            </div>
            <span className="font-medium">4.9 na Google recenzijama</span>
          </a>
        </div>
      </div>
    </section>
  );
}
