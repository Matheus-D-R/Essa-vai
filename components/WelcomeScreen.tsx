import React from 'react';
import { ArrowRight, Activity, Apple, Brain } from 'lucide-react';

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-4 max-w-4xl mx-auto py-12">
      <div className="mb-8 p-4 bg-petrol-800/50 rounded-full border border-petrol-700 shadow-xl shadow-primary-900/20 animate-pulse">
        <Activity className="w-12 h-12 text-primary-500" />
      </div>
      
      <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
        Descubra o plano nutricional <br/>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">
          ideal para você
        </span>
      </h1>
      
      <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed">
        Uma avaliação completa baseada em sua rotina, biotipo e objetivos. 
        Receba orientações personalizadas sem complicação.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 w-full text-left">
        <div className="bg-petrol-800/40 p-6 rounded-2xl border border-petrol-700 hover:border-primary-500/50 transition-colors">
          <Brain className="w-8 h-8 text-accent-400 mb-4" />
          <h3 className="text-white font-semibold mb-2">Análise Comportamental</h3>
          <p className="text-slate-400 text-sm">Entendemos seus hábitos e dificuldades, não apenas números.</p>
        </div>
        <div className="bg-petrol-800/40 p-6 rounded-2xl border border-petrol-700 hover:border-primary-500/50 transition-colors">
          <Activity className="w-8 h-8 text-primary-500 mb-4" />
          <h3 className="text-white font-semibold mb-2">Fisiologia Individual</h3>
          <p className="text-slate-400 text-sm">Cálculos precisos baseados em sua taxa metabólica e nível de atividade.</p>
        </div>
        <div className="bg-petrol-800/40 p-6 rounded-2xl border border-petrol-700 hover:border-primary-500/50 transition-colors">
          <Apple className="w-8 h-8 text-green-400 mb-4" />
          <h3 className="text-white font-semibold mb-2">Sem dietas malucas</h3>
          <p className="text-slate-400 text-sm">Foco em reeducação alimentar e resultados sustentáveis.</p>
        </div>
      </div>

      <button
        onClick={onStart}
        className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-primary-600 rounded-full hover:bg-primary-500 hover:shadow-lg hover:shadow-primary-500/30 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 focus:ring-offset-petrol-900"
      >
        <span>Iniciar Avaliação Nutricional</span>
        <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
      </button>

      <p className="mt-8 text-sm text-slate-500">
        ⚠️ Este quiz não substitui a avaliação de um médico ou nutricionista.
      </p>
    </div>
  );
};

export default WelcomeScreen;