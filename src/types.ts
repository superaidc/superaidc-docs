export type Lang = 'zh' | 'en';

export type PageId =
  | 'overview'
  | 'engine'
  | 'finops'
  | 'rsi'
  | 'memory'
  | 'api';

export interface BiText {
  zh: string;
  en: string;
}

export interface TocItem {
  id: string;
  label: BiText;
}

export interface SidebarNavItem {
  id: PageId;
  anchor?: string;
  label: BiText;
  badge?: string;
}

export interface SidebarGroup {
  title: BiText;
  items: SidebarNavItem[];
}

export interface SpecTabItem {
  id: string;
  label: BiText;
  filename: string;
  code: string;
}

export interface FaqItem {
  id: string;
  question: BiText;
  answer: BiText;
  links?: { label: BiText; pageId: PageId; anchor?: string }[];
}

export interface SearchEntry {
  id: string;
  pageId: PageId;
  anchor?: string;
  title: BiText;
  category: BiText;
  snippet: BiText;
  keywords: string;
}
