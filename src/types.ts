export interface AppLink {
  id: string;
  name: string;
  url: string;
  description: string;
  category: string;
  icon?: string;
}

export interface TechGiant {
  id: string;
  name: string;
  logo: string;
  color: string;
  country: string;
  history: string;
  apps: AppLink[];
}
