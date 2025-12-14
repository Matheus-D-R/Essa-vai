export type QuestionType = 'text' | 'number' | 'select' | 'radio';

export interface Option {
  label: string;
  value: string | number;
}

export interface Question {
  id: string;
  category: string;
  question: string;
  type: QuestionType;
  options?: Option[];
  placeholder?: string;
  min?: number;
  max?: number;
  suffix?: string;
}

export interface UserData {
  [key: string]: string | number;
}

export interface QuizState {
  currentStep: number;
  answers: UserData;
  isCompleted: boolean;
}

export type GoalType = 'lose_weight' | 'maintain_weight' | 'gain_muscle';
export type DietType = 'omnivore' | 'vegetarian' | 'vegan';

export interface Meal {
  name: string;
  time: string;
  suggestion: string;
  foods: string[];
}

export interface CalculatedResult {
  bmi: number;
  bmiClassification: string;
  bmr: number; // Basal Metabolic Rate
  tdee: number; // Total Daily Energy Expenditure
  targetCalories: number;
  protein: number;
  carbs: number;
  fats: number;
  waterIntake: number;
  goalLabel: string;
  scoreProfile: {
    activityScore: string;
    dietScore: string;
    lifestyleScore: string;
  };
  recommendations: string[];
  focusPoints: string[];
  mealPlan: Meal[];
}