export type Priority = 'low' | 'medium' | 'high';

export type Category = 'All' | 'Work' | 'Personal' | 'Shopping' | 'Health' | 'Study';

export interface TodoItem {
  id: string;
  title: string;
  description?: string;
  isCompleted: boolean;
  priority: Priority;
  category: Exclude<Category, 'All'>;
  createdAt: number;
  completedAt?: number;
  isSpecial?: boolean;
}

export type FilterStatus = 'all' | 'active' | 'completed';

export interface CategoryInfo {
  id: Category;
  label: string;
  icon: string;
}

export const CATEGORIES: CategoryInfo[] = [
  { id: 'All', label: 'Tümü', icon: 'grid-outline' },
  { id: 'Work', label: 'İş', icon: 'briefcase-outline' },
  { id: 'Personal', label: 'Kişisel', icon: 'person-outline' },
  { id: 'Shopping', label: 'Alışveriş', icon: 'cart-outline' },
  { id: 'Health', label: 'Sağlık', icon: 'heart-outline' },
  { id: 'Study', label: 'Eğitim', icon: 'book-outline' },
];

export const PRIORITIES: { id: Priority; label: string; color: string; bgColor: string }[] = [
  { id: 'low', label: 'Düşük', color: '#10B981', bgColor: '#D1FAE5' },
  { id: 'medium', label: 'Orta', color: '#F59E0B', bgColor: '#FEF3C7' },
  { id: 'high', label: 'Yüksek', color: '#EF4444', bgColor: '#FEE2E2' },
];
