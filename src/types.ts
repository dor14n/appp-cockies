export interface Ingredient {
  id: string;
  name: string;
  category: 'base-seca' | 'base-cremosa' | 'chocolate-decoracion';
  baseQty: number; // For 6 cookies
  unit: string;
}

export interface CookingStep {
  id: number;
  title: string;
  shortDesc: string;
  description: string;
  timerDurationSec?: number;
  timerLabel?: string;
  proTip?: string;
  imagePlaceholder?: string;
}

export interface RecipeData {
  name: string;
  title: string;
  description: string;
  prepTime: string;
  bakeTime: string;
  totalTime: string;
  difficulty: 'Fácil' | 'Media' | 'Avanzada' | 'Experto';
  rating: number;
  ratingCount: number;
  caloriesPerCookie: number;
  weightPerCookieG: number;
  baseServings: number;
  ingredients: Ingredient[];
  steps: CookingStep[];
}
