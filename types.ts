export interface ElementData {
  atomicNumber: number;
  symbol: string;
  name: string;
  atomicMass: number;
  period: number;
  group: number;
  block: 's' | 'p' | 'd' | 'f';
  category: ElementCategory;
  stateAtSTP: 'solid' | 'liquid' | 'gas' | 'unknown';
  metallicity: 'metal' | 'nonmetal' | 'metalloid';
  electronegativity: number | null;
  oxidationStates: number[];
  electronConfiguration: string;
  density?: number;
  meltingPointK?: number;
  boilingPointK?: number;
  atomicRadius?: number; // pm
  ionizationEnergy?: number; // eV
  discovered: {
    year: string;
    discoverer: string;
    etymology?: string;
  };
  natural: boolean;
  commonIsotopes: string[];
  uses: string[];
  mnemonic: string;
  imageUrl?: string;
  summary?: string; // For AI generated summaries
}

export type ElementCategory = 
  | 'Alkali Metal'
  | 'Alkaline Earth Metal'
  | 'Transition Metal'
  | 'Post-transition Metal'
  | 'Metalloid'
  | 'Reactive Nonmetal'
  | 'Halogen'
  | 'Noble Gas'
  | 'Lanthanide'
  | 'Actinide'
  | 'Unknown';

export enum AppMode {
  Table = 'TABLE',
  Flashcard = 'FLASHCARD',
  Quiz = 'QUIZ',
}

export interface QuizQuestion {
  id: string;
  type: 'nameToSymbol' | 'symbolToGroup' | 'stateToElement';
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface ImageGenerationConfig {
  size: '1K' | '2K' | '4K';
}