import { UserData, CalculatedResult, GoalType, DietType, Meal } from '../types';

const generateMealPlan = (diet: DietType, goal: GoalType): Meal[] => {
  const isGain = goal === 'gain_muscle';
  const portionDesc = isGain ? 'Porção reforçada de' : 'Porção moderada de';
  const carbDesc = isGain ? 'com carboidrato extra' : '';

  // Omnivore Options
  const omnivoreMeals: Meal[] = [
    {
      name: 'Café da Manhã',
      time: '07:00 - 09:00',
      suggestion: 'Rico em proteínas e fibras',
      foods: [
        'Ovos mexidos ou cozidos (2-3 unidades)',
        'Pão integral ou tapioca com sementes',
        'Fruta média (Mamão ou Banana)',
        'Café ou chá sem açúcar'
      ]
    },
    {
      name: 'Almoço',
      time: '12:00 - 13:30',
      suggestion: 'Prato equilibrado e colorido',
      foods: [
        `${portionDesc} peito de frango, peixe ou carne magra`,
        'Arroz integral, batata doce ou macarrão integral',
        'Feijão ou lentilha (1 concha)',
        'Salada de folhas verdes à vontade (azeite moderado)'
      ]
    },
    {
      name: 'Lanche da Tarde',
      time: '16:00 - 17:00',
      suggestion: 'Energia para o final do dia',
      foods: [
        'Iogurte natural ou Whey Protein',
        'Mix de castanhas ou pasta de amendoim',
        'Fruta de baixo índice glicêmico (Morango, Maçã)'
      ]
    },
    {
      name: 'Jantar',
      time: '19:30 - 21:00',
      suggestion: 'Leve e de fácil digestão',
      foods: [
        'Filé de tilápia ou frango grelhado',
        'Mix de legumes no vapor (Brócolis, Cenoura)',
        'Salada variada',
        goal === 'lose_weight' ? 'Pouco ou nenhum carboidrato complexo' : 'Porção pequena de carboidrato'
      ]
    }
  ];

  // Vegetarian Options (Ovo-lacto)
  const vegetarianMeals: Meal[] = [
    {
      name: 'Café da Manhã',
      time: '07:00 - 09:00',
      suggestion: 'Proteico e Vegetariano',
      foods: [
        'Ovos mexidos com queijo cottage ou minas',
        'Torrada integral ou panqueca de aveia',
        'Suco verde ou Fruta fresca',
        'Café com leite desnatado/vegetal'
      ]
    },
    {
      name: 'Almoço',
      time: '12:00 - 13:30',
      suggestion: 'Combinação completa de aminoácidos',
      foods: [
        'Omelete de forno ou Hambúrguer de Grão de Bico',
        'Arroz integral com sementes (girassol/abóbora)',
        'Feijão, Lentilha ou Grão de Bico (essencial)',
        'Vegetais verde-escuros (Espinafre, Couve)'
      ]
    },
    {
      name: 'Lanche da Tarde',
      time: '16:00 - 17:00',
      suggestion: 'Lanche prático',
      foods: [
        'Iogurte grego natural com chia',
        'Sanduíche de queijo branco com orégano',
        'Banana com aveia e canela'
      ]
    },
    {
      name: 'Jantar',
      time: '19:30 - 21:00',
      suggestion: 'Conforto sem carne',
      foods: [
        'Sopa de lentilha ou Creme de abóbora com gengibre',
        'Tofu grelhado ou Queijo coalho assado',
        'Salada de tomate, pepino e folhas',
        'Azeite de oliva extra virgem'
      ]
    }
  ];

  // Vegan Options
  const veganMeals: Meal[] = [
    {
      name: 'Café da Manhã',
      time: '07:00 - 09:00',
      suggestion: 'Vegano Energético',
      foods: [
        'Tofu mexido com cúrcuma e ervas (Scrambled Tofu)',
        'Pão integral ou Tapioca com pasta de Húmus',
        'Fruta cítrica (Laranja ou Kiwi) para absorção de ferro',
        'Leite vegetal fortificado'
      ]
    },
    {
      name: 'Almoço',
      time: '12:00 - 13:30',
      suggestion: 'Prato rico em proteínas vegetais',
      foods: [
        `${portionDesc} Leguminosas (Feijão, Lentilha, Grão de Bico)`,
        'Cereal integral (Arroz integral, Quinoa ou Milho)',
        'Hambúrguer de soja/ervilha ou Falafel assado',
        'Brócolis ou Couve (Cálcio vegetal) + Salada crua'
      ]
    },
    {
      name: 'Lanche da Tarde',
      time: '16:00 - 17:00',
      suggestion: 'Gorduras boas e fibras',
      foods: [
        'Smoothie de proteína vegetal com frutas vermelhas',
        'Aveia adormecida (Overnight Oats) com leite de coco',
        'Mix de nozes e castanhas'
      ]
    },
    {
      name: 'Jantar',
      time: '19:30 - 21:00',
      suggestion: 'Leve e Nutritivo',
      foods: [
        'Tempeh ou Tofu marinado grelhado',
        'Legumes assados (Abobrinha, Berinjela, Pimentão)',
        'Quinoa ou Cuscuz marroquino',
        'Salada de folhas com sementes de gergelim'
      ]
    }
  ];

  if (diet === 'vegan') return veganMeals;
  if (diet === 'vegetarian') return vegetarianMeals;
  return omnivoreMeals;
};

export const calculateResults = (data: UserData): CalculatedResult => {
  // Extract values with defaults
  const weight = Number(data.weight);
  const height = Number(data.height);
  const age = Number(data.age);
  const gender = String(data.gender);
  const goal = String(data.goal) as GoalType;
  const dietType = (String(data.diet_type) || 'omnivore') as DietType;
  const activityFreq = Number(data.activity_freq);
  const dailyActivity = String(data.daily_activity);
  
  // 1. BMI Calculation
  const heightInMeters = height / 100;
  const bmi = weight / (heightInMeters * heightInMeters);
  let bmiClassification = '';
  if (bmi < 18.5) bmiClassification = 'Abaixo do peso';
  else if (bmi < 24.9) bmiClassification = 'Peso normal';
  else if (bmi < 29.9) bmiClassification = 'Sobrepeso';
  else bmiClassification = 'Obesidade';

  // 2. BMR (Mifflin-St Jeor)
  let bmr = 0;
  if (gender === 'male') {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  // 3. Activity Multiplier
  let activityFactor = 1.2; // Sedentary base
  
  // Adjust based on workout frequency
  if (activityFreq >= 1 && activityFreq <= 2) activityFactor += 0.175;
  else if (activityFreq >= 3 && activityFreq <= 4) activityFactor += 0.35;
  else if (activityFreq >= 5 && activityFreq <= 6) activityFactor += 0.525;
  else if (activityFreq >= 7) activityFactor += 0.7;

  // Adjust based on daily job activity
  if (dailyActivity === 'light') activityFactor += 0.1;
  if (dailyActivity === 'active') activityFactor += 0.2;

  const tdee = Math.round(bmr * activityFactor);

  // 4. Target Calories & Macros
  let targetCalories = tdee;
  let proteinRatio = 0.25;
  let fatRatio = 0.25;
  let carbRatio = 0.5;

  let goalLabel = '';
  const focusPoints: string[] = [];
  const recommendations: string[] = [];

  switch (goal) {
    case 'lose_weight':
      targetCalories = tdee - 500; // Deficit
      goalLabel = 'Emagrecimento Saudável';
      proteinRatio = 0.35; // Higher protein for satiety and muscle retention
      fatRatio = 0.30;
      carbRatio = 0.35;
      recommendations.push(
        'Priorize o déficit calórico, mas sem passar fome.',
        'Aumente a ingestão de fibras (saladas e vegetais) para saciedade.',
        'Evite beber calorias (refrigerantes, sucos açucarados).'
      );
      break;
    case 'gain_muscle':
      targetCalories = tdee + 300; // Surplus
      goalLabel = 'Hipertrofia Muscular';
      proteinRatio = 0.30;
      fatRatio = 0.25;
      carbRatio = 0.45; // Carbs for energy
      recommendations.push(
        'Garanta superávit calórico controlado.',
        'Concentre carboidratos perto do horário do treino.',
        'Não pule refeições; a consistência é chave para o anabolismo.'
      );
      break;
    case 'maintain_weight':
    default:
      targetCalories = tdee;
      goalLabel = 'Manutenção e Vitalidade';
      proteinRatio = 0.25;
      fatRatio = 0.30;
      carbRatio = 0.45;
      recommendations.push(
        'Foque na qualidade dos alimentos (micro-nutrientes).',
        'Mantenha a regularidade nos horários das refeições.',
        'Ajuste a ingestão conforme seu nível de fome no dia.'
      );
      break;
  }

  // Minimum safety thresholds
  if (targetCalories < 1200 && gender === 'female') targetCalories = 1200;
  if (targetCalories < 1500 && gender === 'male') targetCalories = 1500;

  // Macro calculations (grams)
  // 1g Protein = 4kcal, 1g Carb = 4kcal, 1g Fat = 9kcal
  const protein = Math.round((targetCalories * proteinRatio) / 4);
  const fats = Math.round((targetCalories * fatRatio) / 9);
  const carbs = Math.round((targetCalories * carbRatio) / 4);

  // 5. Water Intake (35ml - 45ml per kg)
  const waterIntake = Math.round(weight * 0.040 * 10) / 10; // Liters

  // 6. Qualitative Analysis
  
  // Activity Analysis
  let activityScore = 'Baixo';
  if (activityFactor > 1.375 && activityFactor <= 1.55) activityScore = 'Moderado';
  if (activityFactor > 1.55) activityScore = 'Alto';

  // Specific advice based on quiz answers
  if (Number(data.sleep) < 7) {
    focusPoints.push('Sono inadequado pode prejudicar seus resultados hormonais.');
  }
  if (Number(data.water_intake) < 2) {
    focusPoints.push('Sua hidratação está abaixo do ideal. Aumente o consumo de água.');
  }
  if (String(data.processed_food) === 'high') {
    focusPoints.push('Reduza gradualmente alimentos ultraprocessados para diminuir a inflamação.');
  }
  if (String(data.main_difficulty) === 'anxiety') {
    recommendations.push('Para ansiedade: inclua chás calmantes e evite restrições severas.');
  }
  if (String(data.training_type) === 'none' && goal === 'gain_muscle') {
    focusPoints.push('Para ganhar massa, o estímulo do treino de força é obrigatório.');
  }

  // Generate Meal Plan
  const mealPlan = generateMealPlan(dietType, goal);

  return {
    bmi: Math.round(bmi * 10) / 10,
    bmiClassification,
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    targetCalories: Math.round(targetCalories),
    protein,
    carbs,
    fats,
    waterIntake,
    goalLabel,
    scoreProfile: {
      activityScore,
      dietScore: String(data.veggies_freq) === 'high' ? 'Bom' : 'Precisa Melhorar',
      lifestyleScore: String(data.stress_level) === 'low' ? 'Equilibrado' : 'Atenção ao Estresse'
    },
    recommendations,
    focusPoints,
    mealPlan
  };
};