export interface Plant {
  id: number;
  name: string;
  scientific: string;
  description: string;
  difficulty: string;
  light: string;
  water: string;
  rarity: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: {
    name: string;
  };
}