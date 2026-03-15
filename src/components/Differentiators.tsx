import { Link } from 'react-router-dom';
import { MessageSquare, Settings, TrendingUp, ArrowRight } from 'lucide-react';

export default function Differentiators() {
  const steps = [
    {
      number: '1',
      icon: MessageSquare,
      title: 'Razgovor i procjena',
      description: 'Slušamo vaše potrebe i ciljeve. Bez pritiska, bez obveze - samo iskrena procjena kako vam možemo pomoći.'
    },
    {
      number: '2',
      icon: Settings,
      title: 'Personalizirani plan',
      description: 'Na temelju procjene kreiramo program prilagođen upravo vama - bilo da se radi o tretmanu, vježbanju ili kombinaciji.'
    },
    {
      number: '3',
      icon: TrendingUp,
      title: 'Praćenje napretka',
      description: 'Redovito pratimo vaš napredak i prilagođavamo pristup. Vaši rezultati su naš prioritet.'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Kako radimo s vama
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Jednostavan proces koji stavlja vaše potrebe na prvo mjesto
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="relative">
            <div className="hidden md:block absolute top-24 left-[16.67%] right-[16.67%] h-0.5 bg-gradient-to-r from-teal-200 via-cyan-300 to-teal-200" />

            <div className="grid md:grid-cols-3 gap-10">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div
                    key={index}
                    className="flex flex-col items-center text-center relative"
                  >
                    <div className="relative mb-8">
                      <div className="absolute inset-0 bg-teal-100 rounded-full blur-xl opacity-50" />
                      <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center shadow-xl shadow-teal-500/25">
                        <Icon className="text-white" size={40} />
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-teal-500">
                        <span className="text-teal-600 font-bold text-sm">{step.number}</span>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 mb-3">
                      {step.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-16 text-center">
            <Link
              to="/kontakt"
              className="group inline-flex items-center justify-center gap-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-bold py-5 px-10 rounded-2xl transition-all duration-300 shadow-xl shadow-teal-500/25 hover:shadow-teal-500/40 hover:scale-105"
            >
              <span>Zapocnite danas</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
