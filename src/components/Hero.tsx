import { Phone, Dumbbell, Sparkles, Heart, Footprints, Droplets } from 'lucide-react';
import { useState } from 'react';
import ConsultationModal from './ConsultationModal';

export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const serviceHighlights = [
    { icon: Dumbbell, label: 'Vježbanje' },
    { icon: Heart, label: 'Masaža' },
    { icon: Sparkles, label: 'Estetika' },
    { icon: Footprints, label: 'Nordijsko hodanje' },
    { icon: Droplets, label: 'Limfna drenaža' }
  ];

  return (
    <>
      <ConsultationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <section className="pt-32 pb-20 bg-gradient-to-br from-slate-50 via-white to-teal-50 relative overflow-hidden">
        <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-gradient-to-br from-teal-100/40 to-cyan-100/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-blue-50/50 to-transparent rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 bg-teal-50 border border-teal-100 px-4 py-2 rounded-full">
                <span className="w-2 h-2 bg-teal-500 rounded-full animate-pulse" />
                <span className="text-teal-700 font-medium text-sm">25+ godina stručnosti u Zagrebu</span>
              </div>

              <div className="space-y-6">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
                  ESTEFIT
                  <span className="block bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent mt-2">tvoja dnevna doza zdravlja i ljepote</span>
                </h1>
                <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-xl">
                  Od individualnih programa vježbanja do stručnih medicinskih masaža i terapeutskih tretmana
                  - sve na jednom mjestu, s personaliziranim pristupom za svakoga.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {serviceHighlights.map((service, index) => {
                  const Icon = service.icon;
                  return (
                    <div
                      key={index}
                      className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-xl shadow-sm border border-slate-100 hover:border-teal-200 hover:shadow-md transition-all duration-200"
                    >
                      <Icon size={18} className="text-teal-600" />
                      <span className="text-slate-700 font-medium text-sm">{service.label}</span>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-8 py-4 rounded-xl hover:shadow-xl hover:shadow-teal-500/30 hover:scale-[1.02] transition-all duration-300 shadow-lg shadow-teal-500/25 font-semibold text-lg"
                  >
                    Besplatna konzultacija
                  </button>
                  <a
                    href="tel:+385923817208"
                    className="border-2 border-slate-200 text-slate-700 px-8 py-4 rounded-xl hover:border-teal-300 hover:bg-teal-50 transition-all duration-200 shadow-sm hover:shadow-md font-semibold text-lg flex items-center justify-center gap-2"
                  >
                    <Phone size={20} />
                    092 3817 208
                  </a>
                </div>

                <div className="bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-100 rounded-xl p-4">
                  <p className="text-teal-900 font-semibold text-base mb-1">
                    Prvi dolazak uključuje GRATIS 30-min limfnu drenažu
                  </p>
                  <p className="text-teal-700/80 text-sm">
                    Bez obveze. Bez paketa. Samo prvi korak prema boljem zdravlju.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative lg:pl-8">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl shadow-slate-900/10 relative">
                <img
                  src="/hero2.png"
                  alt="EsteFit centar - profesionalni terapeutski i rehabilitacijski tretmani"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-900/20 via-transparent to-transparent" />
              </div>

              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-xl border border-slate-100 max-w-[200px]">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-full flex items-center justify-center">
                    <Heart className="text-white" size={20} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-900">3000+</p>
                  </div>
                </div>
                <p className="text-slate-600 text-sm">zadovoljnih klijenata</p>
              </div>

              <div className="absolute -top-4 -right-4 bg-white rounded-2xl p-4 shadow-xl border border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-lg">★</span>
                    ))}
                  </div>
                  <span className="text-slate-900 font-bold">4.9</span>
                </div>
                <p className="text-slate-600 text-xs mt-1">Google recenzije</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
