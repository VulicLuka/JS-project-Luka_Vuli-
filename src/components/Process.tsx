import { MessageCircle, Settings, Sparkles, CheckCircle } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      icon: MessageCircle,
      title: 'Konzultacija',
      description: 'Razgovaramo o tvojim potrebama i ciljevima'
    },
    {
      icon: Settings,
      title: 'Odabir tehnike',
      description: 'Biramo pristup koji najbolje odgovara tebi'
    },
    {
      icon: Sparkles,
      title: 'Tretman',
      description: 'Uživaj u personaliziranoj masaži'
    },
    {
      icon: CheckCircle,
      title: 'Savjeti nakon tretmana',
      description: 'Dajemo ti preporuke za kod kuće'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 mb-4">
            Tvoj put do boljeg osjećaja
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Jednostavan proces u četiri koraka
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 relative">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="bg-blue-600 w-20 h-20 rounded-full flex items-center justify-center mb-4 shadow-lg relative z-10">
                    <Icon className="text-white" size={32} />
                  </div>
                  {index < steps.length - 1 && (
                    <div className="absolute top-10 left-1/2 w-full h-0.5 bg-blue-200 hidden md:block" />
                  )}
                  <h3 className="text-lg font-bold text-blue-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 text-sm">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
