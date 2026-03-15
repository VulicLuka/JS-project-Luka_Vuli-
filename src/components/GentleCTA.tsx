import { Phone, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import ConsultationModal from './ConsultationModal';

export default function GentleCTA() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <ConsultationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    <section className="py-20 bg-gradient-to-br from-slate-50 to-teal-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
          Još nisi sigurna je li ovo za tebe?
        </h2>
        <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto">
          Zato razgovaramo prije svega.
          <br />
          Kratka konzultacija pomaže nam oboje – da razumijemo tvoj problem i da ti pokažemo iskreno možemo li pomoći.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-10 py-4 rounded-lg hover:shadow-xl hover:shadow-teal-500/30 hover:scale-105 transition-all duration-300 shadow-lg shadow-teal-500/25 font-medium text-lg inline-flex items-center justify-center gap-2 group"
          >
            Besplatna konzultacija
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <a
            href="tel:+385923817208"
            className="border-2 border-teal-500 text-teal-600 px-10 py-4 rounded-lg hover:bg-teal-50 transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105 font-medium text-lg flex items-center justify-center gap-2"
          >
            <Phone size={20} />
            Nazovi nas
          </a>
        </div>
      </div>
    </section>
    </>
  );
}
