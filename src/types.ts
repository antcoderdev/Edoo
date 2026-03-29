export interface AppLink {
  id: string;
  name: string;
  url: string;
  description: string;
  category: string;
  icon?: string;
}

export interface CategoryItem {
  id: string;
  name: string;
  logo: string;
  color: string;
  country: string;
  history: string;
  apps: AppLink[];
}

export type DomainType = "tech" | "countries" | "sports" | "people";

export interface Domain {
  id: DomainType;
  label: string;
  icon: string;
  description: string;
}
