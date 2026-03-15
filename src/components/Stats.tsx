import { Users, Calendar, Award, ThumbsUp } from 'lucide-react';

export default function Stats() {
  const stats = [
    {
      icon: Calendar,
      value: '25+',
      label: 'godina iskustva',
      description: 'u terapiji i rehabilitaciji'
    },
    {
      icon: Users,
      value: '3000+',
      label: 'zadovoljnih klijenata',
      description: 'koji nam se vraćaju'
    },
    {
      icon: Award,
      value: '15+',
      label: 'certifikata',
      description: 'stručnih edukacija'
    },
    {
      icon: ThumbsUp,
      value: '4.9',
      label: 'Google ocjena',
      description: 'na temelju recenzija'
    }
  ];

  return (
    <section className="py-16 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-teal-50/50 via-transparent to-cyan-50/50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="text-center group"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl mb-4 group-hover:scale-110 transition-all duration-300 border border-teal-100/50">
                  <Icon className="text-teal-600" size={28} />
                </div>
                <div className="space-y-1">
                  <p className="text-4xl lg:text-5xl font-bold text-slate-900">{stat.value}</p>
                  <p className="text-lg font-semibold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">{stat.label}</p>
                  <p className="text-sm text-slate-500">{stat.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
