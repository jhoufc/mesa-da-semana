export interface User {
  id: string;
  name: string;
  email: string;
  familyId: string;
  role: 'family_owner' | 'family_member' | 'system_admin';
}

export interface Family {
  _id: string;
  name: string;
  city?: string;
  state?: string;
  adultsCount: number;
  children0to3: number;
  children4to10: number;
  children11to16: number;
  shoppingFrequency: 'weekly' | 'biweekly' | 'monthly';
  onboardingComplete: boolean;
}

export interface Income {
  _id: string;
  familyId: string;
  description: string;
  amount: number;
  frequency: 'weekly' | 'biweekly' | 'monthly' | 'one_time';
  receivedAt?: string;
}

export interface Expense {
  _id: string;
  familyId: string;
  name: string;
  category: string;
  amount: number;
  frequency: 'weekly' | 'biweekly' | 'monthly' | 'one_time';
  dueDay?: number;
  isEssential: boolean;
  canBePaused: boolean;
}

export interface FamilyItem {
  _id: string;
  familyId: string;
  globalItemId?: string;
  name: string;
  category: string;
  unit?: string;
  packageQuantity?: string;
  price: number | null;
  priority: 'essential' | 'important' | 'optional';
  preferredStore?: string;
  lastPriceUpdate?: string;
  isActive: boolean;
}

export interface WeeklySummary {
  weeklyIncome: number;
  weeklyExpenses: number;
  available: number;
  reserve: number;
  marketBudget: number;
  status: 'sem_renda_cadastrada' | 'critico' | 'apertado' | 'planejavel';
}

export interface ShoppingPlan {
  _id: string;
  familyId: string;
  title: string;
  budget: number;
  estimatedTotal: number;
  status: 'draft' | 'active' | 'completed' | 'archived' | 'saved';
  items: ShoppingPlanItem[];
}

export interface ShoppingPlanItem {
  familyItemId: string;
  name: string;
  quantity: number;
  estimatedPrice: number;
  estimatedTotal: number;
  isChecked: boolean;
}
