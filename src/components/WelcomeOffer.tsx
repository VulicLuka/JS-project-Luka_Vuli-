import { Shield, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import ConsultationModal from './ConsultationModal';

export default function WelcomeOffer() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <ConsultationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    <section className="py-20 bg-gradient-to-br from-teal-600 via-cyan-700 to-blue-700 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center gap-2 bg-teal-500 bg-opacity-50 px-4 py-2 rounded-full mb-6">
          <Shield className="text-white" size={20} />
          <span className="text-white font-medium">Bez rizika</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-bold text-white mb-6">
          Siguran prvi korak, bez pritiska
        </h2>
        <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto leading-relaxed">
          Prvi dolazak uključuje i besplatnu 30-minutnu limfnu drenažu.
          <br />
          Bez obveze, bez paketa, bez nagovaranja.
        </p>

        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-white text-teal-700 px-10 py-4 rounded-lg hover:bg-slate-50 transition-all duration-200 shadow-xl hover:shadow-2xl hover:scale-105 font-bold text-lg inline-flex items-center gap-2 group"
        >
          Rezerviraj besplatnu konzultaciju
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </section>
    </>
  );
}
