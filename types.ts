export interface Game {
  id: number;
  title: string;
  imageUrl: string;
  story: string;
  platforms: string[];
  category?: 'windows' | 'android';
}

export type Section = 'games' | 'about' | 'contact' | 'team';

export type Language = 'en' | 'fa';

export type Theme = 'light' | 'dark';