import { GraduationCap, Award, BookOpen, Shield } from 'lucide-react';

export default function TeamExpertise() {
  const certifications = [
    {
      icon: GraduationCap,
      title: 'Stručna edukacija',
      items: [
        'Kineziologija i fizioterapija',
        'Medicinska masaža',
        'Estetska kozmetika',
        'Limfna drenaža'
      ]
    },
    {
      icon: Award,
      title: 'Certifikati',
      items: [
        'BTL Lymphastim certifikat',
        'Sportska masaža',
        'Korektivne vježbe',
        'Nordijsko hodanje instruktor'
      ]
    },
    {
      icon: BookOpen,
      title: 'Kontinuirana edukacija',
      items: [
        'Redovita stručna usavršavanja',
        'Praćenje najnovijih metoda',
        'Međunarodne konferencije',
        'Specijalizirana radionica'
      ]
    },
    {
      icon: Shield,
      title: 'Profesionalni standardi',
      items: [
        'Higijenski protokoli',
        'Individualni pristup',
        'Evidencija napretka',
        'Povjerljivost podataka'
      ]
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Stručnost u koju možete vjerovati
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            Naš tim čine certificirani stručnjaci s dugogodišnjim iskustvom u terapeutskim i rehabilitacijskim uslugama
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, index) => {
            const Icon = cert.icon;
            return (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-blue-400/30 transition-all duration-300 hover:bg-white/10"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-5 shadow-lg shadow-blue-500/25">
                  <Icon className="text-white" size={28} />
                </div>
                <h3 className="text-lg font-bold text-white mb-4">{cert.title}</h3>
                <ul className="space-y-2.5">
                  {cert.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-slate-300 text-sm">
                      <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 bg-blue-500/20 backdrop-blur-sm rounded-full px-8 py-4 border border-blue-400/20">
            <div className="flex -space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full border-2 border-slate-900 flex items-center justify-center">
                <span className="text-white font-bold text-sm">25+</span>
              </div>
            </div>
            <p className="text-white">
              <span className="font-semibold">Više od 25 godina</span>
              <span className="text-slate-300 ml-1">zajedničkog iskustva u timu</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
