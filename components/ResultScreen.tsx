import React from 'react';
import { CalculatedResult } from '../types';
import { Target, Flame, Battery, Droplets, Info, AlertTriangle, Salad, Dumbbell, Utensils, Clock, Check } from 'lucide-react';

interface ResultScreenProps {
  result: CalculatedResult;
  onRestart: () => void;
}

const ResultScreen: React.FC<ResultScreenProps> = ({ result, onRestart }) => {
  return (
    <div className="min-h-screen w-full bg-petrol-900 py-12 px-4 fade-in">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-block p-2 px-4 rounded-full bg-primary-900/30 border border-primary-500/30 mb-4">
             <span className="text-primary-400 text-sm font-semibold tracking-wider uppercase">Relatório Nutricional Completo</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-3">Seu Plano Personalizado</h2>
          <p className="text-slate-400 font-medium text-lg">{result.goalLabel}</p>
        </div>

        {/* Macro Summary Cards - Hero Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-petrol-800/40 backdrop-blur-sm p-6 rounded-2xl border border-petrol-700 flex flex-col items-center text-center hover:border-orange-500/30 transition-colors">
            <div className="p-3 bg-orange-500/10 rounded-full mb-3">
               <Flame className="w-6 h-6 text-orange-500" />
            </div>
            <span className="text-slate-400 text-xs uppercase font-semibold tracking-wider">Meta Diária</span>
            <span className="text-2xl lg:text-3xl font-bold text-white mt-1">{result.targetCalories} <span className="text-sm font-normal text-slate-500">kcal</span></span>
          </div>
          <div className="bg-petrol-800/40 backdrop-blur-sm p-6 rounded-2xl border border-petrol-700 flex flex-col items-center text-center hover:border-blue-500/30 transition-colors">
            <div className="p-3 bg-blue-500/10 rounded-full mb-3">
              <Dumbbell className="w-6 h-6 text-blue-500" />
            </div>
            <span className="text-slate-400 text-xs uppercase font-semibold tracking-wider">Proteínas</span>
            <span className="text-2xl lg:text-3xl font-bold text-white mt-1">{result.protein}g</span>
          </div>
           <div className="bg-petrol-800/40 backdrop-blur-sm p-6 rounded-2xl border border-petrol-700 flex flex-col items-center text-center hover:border-green-500/30 transition-colors">
             <div className="p-3 bg-green-500/10 rounded-full mb-3">
              <Salad className="w-6 h-6 text-green-500" />
            </div>
            <span className="text-slate-400 text-xs uppercase font-semibold tracking-wider">Carboidratos</span>
            <span className="text-2xl lg:text-3xl font-bold text-white mt-1">{result.carbs}g</span>
          </div>
           <div className="bg-petrol-800/40 backdrop-blur-sm p-6 rounded-2xl border border-petrol-700 flex flex-col items-center text-center hover:border-yellow-500/30 transition-colors">
             <div className="p-3 bg-yellow-500/10 rounded-full mb-3">
              <Droplets className="w-6 h-6 text-yellow-500" />
            </div>
            <span className="text-slate-400 text-xs uppercase font-semibold tracking-wider">Gorduras</span>
            <span className="text-2xl lg:text-3xl font-bold text-white mt-1">{result.fats}g</span>
          </div>
        </div>

        {/* Meal Plan Section (NEW) */}
        <div className="mt-12">
            <div className="flex items-center mb-6">
                <Utensils className="w-6 h-6 text-primary-400 mr-3" />
                <h3 className="text-2xl font-bold text-white">Sugestão de Cardápio do Dia</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {result.mealPlan.map((meal, index) => (
                    <div key={index} className="bg-petrol-800/30 border border-petrol-700 rounded-xl overflow-hidden hover:border-petrol-600 transition-colors">
                        <div className="bg-petrol-900/50 px-6 py-4 border-b border-petrol-700 flex justify-between items-center">
                            <div>
                                <h4 className="text-white font-bold text-lg">{meal.name}</h4>
                                <div className="flex items-center text-slate-400 text-xs mt-1">
                                    <Clock className="w-3 h-3 mr-1" />
                                    {meal.time}
                                </div>
                            </div>
                            <div className="bg-petrol-800 p-2 rounded-lg">
                                {/* Dynamic icon based on meal name could go here, generic for now */}
                                <div className="w-2 h-2 rounded-full bg-primary-500"></div>
                            </div>
                        </div>
                        <div className="p-6">
                            <p className="text-primary-300 text-sm mb-4 font-medium italic">{meal.suggestion}</p>
                            <ul className="space-y-3">
                                {meal.foods.map((food, idx) => (
                                    <li key={idx} className="flex items-start text-sm text-slate-300">
                                        <Check className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                                        <span>{food}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>
            
             <div className="mt-6 bg-petrol-800/30 border border-dashed border-petrol-600 rounded-xl p-4 text-center">
                <p className="text-slate-500 text-sm">
                    💡 <strong>Dica do Nutri:</strong> Este é um exemplo de dia ideal. Você pode variar as proteínas e carboidratos mantendo as proporções.
                </p>
            </div>
        </div>

        {/* Detailed Stats Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-8">
            
            {/* Left Column: User Profile */}
            <div className="bg-petrol-800/20 rounded-3xl p-8 border border-petrol-700/50 h-full">
                <h3 className="text-lg font-bold text-white mb-6 flex items-center">
                    <Target className="w-5 h-5 mr-2 text-accent-400" />
                    Métricas Corporais
                </h3>
                
                <div className="space-y-4 text-sm">
                    <div className="flex justify-between items-center py-3 border-b border-petrol-700/50">
                        <span className="text-slate-400">TMB (Basal)</span>
                        <span className="text-white font-medium">{result.bmr} kcal</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-petrol-700/50">
                        <span className="text-slate-400">Gasto Total</span>
                        <span className="text-white font-medium">{result.tdee} kcal</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-petrol-700/50">
                        <span className="text-slate-400">IMC</span>
                        <span className="text-white font-medium">{result.bmi} <span className="text-slate-500 text-xs">({result.bmiClassification})</span></span>
                    </div>
                     <div className="flex justify-between items-center py-3 border-b border-petrol-700/50">
                        <span className="text-slate-400">Água</span>
                        <span className="text-cyan-400 font-bold">{result.waterIntake} Litros</span>
                    </div>
                </div>

                <div className="mt-8 pt-4">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">Pontos de Atenção</h4>
                    <div className="flex flex-wrap gap-2">
                        {result.focusPoints.length > 0 ? result.focusPoints.map((point, idx) => (
                            <span key={idx} className="bg-red-500/10 text-red-200 border border-red-500/20 px-3 py-2 rounded-lg text-xs leading-relaxed">
                                {point}
                            </span>
                        )) : (
                            <span className="text-green-400 text-sm">Perfil equilibrado!</span>
                        )}
                    </div>
                </div>
            </div>

            {/* Right Column: Guidance */}
            <div className="lg:col-span-2 bg-petrol-800/20 rounded-3xl p-8 border border-petrol-700/50 h-full">
                <h3 className="text-lg font-bold text-white mb-6 flex items-center">
                    <Battery className="w-5 h-5 mr-2 text-green-400" />
                    Estratégia Nutricional
                </h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                    <ul className="space-y-4">
                        {result.recommendations.map((rec, index) => (
                            <li key={index} className="flex items-start bg-petrol-900/30 p-3 rounded-xl border border-petrol-800">
                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-900/50 flex items-center justify-center mt-0.5 border border-primary-500/30">
                                    <span className="text-primary-400 text-xs font-bold">{index + 1}</span>
                                </div>
                                <p className="ml-3 text-slate-300 text-sm leading-relaxed">{rec}</p>
                            </li>
                        ))}
                    </ul>
                    
                    <div className="flex flex-col justify-between">
                         <div className="bg-gradient-to-br from-petrol-800 to-petrol-900 p-6 rounded-2xl border border-petrol-700">
                             <h4 className="text-primary-300 font-semibold mb-3 flex items-center text-sm">
                                <Info className="w-4 h-4 mr-2" />
                                Como seguir?
                             </h4>
                             <p className="text-slate-400 text-sm leading-relaxed mb-4">
                                 Divida suas {result.targetCalories} kcal em 4 a 5 refeições.
                                 A consistência é mais importante que a perfeição. Tente manter este padrão 80% do tempo.
                             </p>
                             <div className="w-full bg-petrol-950 h-2 rounded-full overflow-hidden">
                                 <div className="w-4/5 h-full bg-primary-600 rounded-full"></div>
                             </div>
                             <p className="text-right text-xs text-slate-500 mt-1">Regra 80/20</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Disclaimer Footer */}
        <div className="border-t border-petrol-800 pt-8 mt-12 text-center opacity-60 hover:opacity-100 transition-opacity">
            <p className="text-slate-500 text-xs flex items-center justify-center mb-4">
                <AlertTriangle className="w-3 h-3 mr-2 text-yellow-600" />
                Este resultado é uma estimativa baseada em equações preditivas e não substitui consulta médica ou nutricional.
            </p>
            
            <button 
                onClick={onRestart}
                className="text-primary-400 hover:text-primary-300 text-sm font-medium transition-colors"
            >
                Iniciar nova avaliação
            </button>
        </div>

      </div>
    </div>
  );
};

export default ResultScreen;