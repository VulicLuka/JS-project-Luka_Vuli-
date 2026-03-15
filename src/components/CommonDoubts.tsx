import { Link } from 'react-router-dom';
import { Target, UserCheck, Sparkles, MessageCircle, ArrowRight } from 'lucide-react';

export default function CommonDoubts() {
  const doubts = [
    {
      icon: Target,
      title: 'Ne znam koji tretman mi treba',
      description: 'Svaki prvi susret započinje razgovorom. Razumijemo vaše potrebe i predlažemo najprikladniji tretman - bez pritiska.'
    },
    {
      icon: UserCheck,
      title: 'Želim individualni pristup',
      description: 'Nema šablonskih rješenja. Bilo da se radi o vježbanju, masaži ili estetici - svaki program prilagođavamo vama.'
    },
    {
      icon: Sparkles,
      title: 'Tražim trajnije rezultate',
      description: 'Fokusiramo se na uzrok, ne samo na simptome. Kombinacija tretmana i edukacije donosi dugotrajne promjene.'
    },
    {
      icon: MessageCircle,
      title: 'Trebam stručan savjet',
      description: 'Naš tim ima 25+ godina iskustva. Dobivate iskrene preporuke temeljene na stručnosti, a ne na prodaji.'
    }
  ];

  return (
    <section className="py-16 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Pitanja koja si postavljate
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Niste sigurni odakle početi? Evo kako pristupamo najčešćim nedoumicama.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {doubts.map((doubt, index) => {
            const Icon = doubt.icon;
            return (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-slate-50 to-teal-50/50 rounded-2xl p-6 border border-slate-100 hover:border-teal-200 transition-all duration-300 hover:shadow-lg"
              >
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm border border-slate-100 group-hover:border-teal-200 group-hover:shadow-md transition-all duration-300">
                    <Icon className="text-teal-600" size={26} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-teal-700 transition-colors">
                      {doubt.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      {doubt.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/kontakt"
            className="group inline-flex items-center justify-center gap-3 bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 hover:scale-105"
          >
            <span>Dogovorite besplatne konzultacije</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
