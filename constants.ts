import { Question } from './types';

export const QUESTIONS: Question[] = [
  // --- Dados Básicos ---
  {
    id: 'age',
    category: 'Dados Pessoais',
    question: 'Qual a sua idade?',
    type: 'number',
    placeholder: 'Ex: 30',
    min: 14,
    max: 100,
    suffix: 'anos'
  },
  {
    id: 'gender',
    category: 'Dados Pessoais',
    question: 'Qual seu sexo biológico?',
    type: 'radio',
    options: [
      { label: 'Masculino', value: 'male' },
      { label: 'Feminino', value: 'female' }
    ]
  },
  {
    id: 'height',
    category: 'Dados Pessoais',
    question: 'Qual a sua altura?',
    type: 'number',
    placeholder: 'Ex: 175',
    min: 100,
    max: 250,
    suffix: 'cm'
  },
  {
    id: 'weight',
    category: 'Dados Pessoais',
    question: 'Qual o seu peso atual?',
    type: 'number',
    placeholder: 'Ex: 70',
    min: 30,
    max: 300,
    suffix: 'kg'
  },
  // --- Objetivo ---
  {
    id: 'goal',
    category: 'Objetivo',
    question: 'Qual é o seu principal objetivo hoje?',
    type: 'radio',
    options: [
      { label: 'Emagrecer e perder gordura', value: 'lose_weight' },
      { label: 'Manter o peso e saúde', value: 'maintain_weight' },
      { label: 'Ganhar massa muscular (Hipertrofia)', value: 'gain_muscle' }
    ]
  },
  // --- Rotina ---
  {
    id: 'activity_freq',
    category: 'Atividade Física',
    question: 'Quantas vezes você treina por semana?',
    type: 'select',
    options: [
      { label: 'Sedentário (0 vezes)', value: 0 },
      { label: 'Leve (1-2 vezes)', value: 2 },
      { label: 'Moderado (3-4 vezes)', value: 4 },
      { label: 'Intenso (5-6 vezes)', value: 6 },
      { label: 'Atleta (Todos os dias/Bideep)', value: 7 }
    ]
  },
  {
    id: 'training_type',
    category: 'Atividade Física',
    question: 'Qual o tipo de treino predominante?',
    type: 'select',
    options: [
      { label: 'Nenhum', value: 'none' },
      { label: 'Musculação / Crossfit', value: 'resistance' },
      { label: 'Cardio (Corrida, Natação, Bike)', value: 'cardio' },
      { label: 'Misto (Musculação + Cardio)', value: 'mixed' },
      { label: 'Esportes Coletivos (Futebol, Vôlei)', value: 'sports' }
    ]
  },
  {
    id: 'daily_activity',
    category: 'Rotina Diária',
    question: 'Como é o seu nível de atividade no trabalho/escola?',
    type: 'radio',
    options: [
      { label: 'Sentado a maior parte do tempo', value: 'sedentary' },
      { label: 'Em pé/Caminhando moderadamente', value: 'light' },
      { label: 'Trabalho físico pesado', value: 'active' }
    ]
  },
  {
    id: 'sleep',
    category: 'Recuperação',
    question: 'Quantas horas você dorme por noite, em média?',
    type: 'select',
    options: [
      { label: 'Menos de 5 horas', value: 4 },
      { label: '5 a 6 horas', value: 6 },
      { label: '7 a 8 horas (Recomendado)', value: 8 },
      { label: 'Mais de 9 horas', value: 9 }
    ]
  },
  // --- Hábitos Alimentares ---
  {
    id: 'diet_type',
    category: 'Preferência Alimentar',
    question: 'Qual seu estilo de alimentação atual?',
    type: 'radio',
    options: [
      { label: 'Onívoro (Como de tudo)', value: 'omnivore' },
      { label: 'Vegetariano (Ovos e Leite)', value: 'vegetarian' },
      { label: 'Vegano (Sem origem animal)', value: 'vegan' }
    ]
  },
  {
    id: 'meals_count',
    category: 'Alimentação',
    question: 'Quantas refeições você faz por dia?',
    type: 'select',
    options: [
      { label: '1 a 2 refeições', value: 2 },
      { label: '3 refeições (Café, Almoço, Jantar)', value: 3 },
      { label: '4 a 5 refeições', value: 4 },
      { label: '6 ou mais refeições', value: 6 }
    ]
  },
  {
    id: 'water_intake',
    category: 'Hidratação',
    question: 'Quanto de água você bebe por dia?',
    type: 'select',
    options: [
      { label: 'Menos de 1 litro', value: 0.5 },
      { label: 'Entre 1 e 2 litros', value: 1.5 },
      { label: 'Entre 2 e 3 litros', value: 2.5 },
      { label: 'Mais de 3 litros', value: 3.5 }
    ]
  },
  {
    id: 'veggies_freq',
    category: 'Qualidade Alimentar',
    question: 'Com que frequência consome frutas e vegetais?',
    type: 'select',
    options: [
      { label: 'Raramente ou nunca', value: 'low' },
      { label: 'Algumas vezes na semana', value: 'medium' },
      { label: 'Diariamente', value: 'high' }
    ]
  },
  {
    id: 'processed_food',
    category: 'Qualidade Alimentar',
    question: 'Com que frequência consome ultraprocessados (fast food, salgadinhos)?',
    type: 'select',
    options: [
      { label: 'Diariamente', value: 'high' },
      { label: '3-4 vezes na semana', value: 'medium' },
      { label: '1 vez na semana ou menos', value: 'low' }
    ]
  },
  {
    id: 'sugar_freq',
    category: 'Qualidade Alimentar',
    question: 'Com que frequência consome doces e açúcar refinado?',
    type: 'select',
    options: [
      { label: 'Todo dia, preciso de um doce', value: 'high' },
      { label: 'Socialmente / Fim de semana', value: 'medium' },
      { label: 'Raramente', value: 'low' }
    ]
  },
  {
    id: 'eating_schedule',
    category: 'Comportamento',
    question: 'Seus horários de comer são regulares?',
    type: 'radio',
    options: [
      { label: 'Sim, como sempre nos mesmos horários', value: 'regular' },
      { label: 'Não, meus horários são caóticos', value: 'irregular' }
    ]
  },
  // --- Saúde Geral e Comportamento ---
  {
    id: 'diet_history',
    category: 'Histórico',
    question: 'Já tentou seguir uma dieta antes?',
    type: 'radio',
    options: [
      { label: 'Sim, várias vezes', value: 'yes_multiple' },
      { label: 'Sim, uma ou duas vezes', value: 'yes_few' },
      { label: 'Não, é a primeira vez', value: 'no' }
    ]
  },
  {
    id: 'main_difficulty',
    category: 'Desafios',
    question: 'Qual sua maior dificuldade em manter uma alimentação saudável?',
    type: 'select',
    options: [
      { label: 'Sinto muita fome', value: 'hunger' },
      { label: 'Ansiedade / Vontade de comer', value: 'anxiety' },
      { label: 'Falta de tempo para preparar', value: 'time' },
      { label: 'Falta de constância / Disciplina', value: 'discipline' },
      { label: 'Não sei o que comer', value: 'knowledge' }
    ]
  },
  {
    id: 'alcohol',
    category: 'Estilo de Vida',
    question: 'Consome bebidas alcoólicas?',
    type: 'select',
    options: [
      { label: 'Frequentemente (3+ vezes/semana)', value: 'high' },
      { label: 'Socialmente (Fim de semana)', value: 'medium' },
      { label: 'Raramente ou Nunca', value: 'low' }
    ]
  },
  {
    id: 'stress_level',
    category: 'Estilo de Vida',
    question: 'Como você classifica seu nível de estresse diário?',
    type: 'radio',
    options: [
      { label: 'Baixo / Controlado', value: 'low' },
      { label: 'Moderado', value: 'medium' },
      { label: 'Alto / Estressante', value: 'high' }
    ]
  }
];