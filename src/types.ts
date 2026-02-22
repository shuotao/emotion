export enum LoveStyle {
  DEVOTED = 'DEVOTED',
  POSSESSIVE = 'POSSESSIVE',
  PESSIMISTIC = 'PESSIMISTIC',
  GENUINE = 'GENUINE',
  GAME_PLAYING = 'GAME_PLAYING',
  SENSUAL = 'SENSUAL',
  PRAGMATIC = 'PRAGMATIC',
  ROMANTIC = 'ROMANTIC',
}

export interface Question {
  id: number;
  text: string;
  style: LoveStyle;
}

export interface StyleDetail {
  name: string;
  summary: string;
  description: string;
  pros: string[];
  cons: string[];
  advice: string;
  future: {
    title: string;
    items: string[];
  };
  color: string;
  icon: string;
}

export type Page = 'landing' | 'quiz' | 'loading' | 'result';
