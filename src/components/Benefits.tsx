import { User, Heart, Award } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      icon: User,
      title: 'Prilagođeno tvom tijelu',
      description: 'Svako tijelo je drugačije. Prilagođavamo tretmane tvojim specifičnim napetostima i navikama.'
    },
    {
      icon: Heart,
      title: 'Dugotrajnije olakšanje',
      description: 'Fokusiramo se na uzrok boli, a ne samo na simptome.'
    },
    {
      icon: Award,
      title: 'Stručne tehnike',
      description: 'Naši terapeuti koriste moderne tehnike uz 25+ godina iskustva.'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 mb-4">
            Zašto odabrati personaliziranu masažu?
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Svaki tretman je jedinstveno iskustvo prilagođeno tvojim potrebama
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="bg-slate-50 rounded-2xl p-8"
              >
                <div className="bg-blue-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                  <Icon className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
