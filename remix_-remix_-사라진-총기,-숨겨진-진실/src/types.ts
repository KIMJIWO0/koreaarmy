export interface Clue {
  id: string;
  title: string;
  room: string;
  text: string;
  details?: string;
  dateCollected?: string;
  evidenceImage?: string; // The dynamically generated base64 PNG or SVG markup
  imageType?: "svg" | "png";
  discoveryTime?: string; // Saved discovery timestamp
}

export interface Room {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  unlocked: boolean;
  time: string;
  description: string;
  required: string | null;
}

export interface InvestigationPoint {
  id: string;
  name: string;
  x: string; // Tailwind percentage position, e.g., '12%'
  y: string; // Tailwind percentage position, e.g., '28%'
  clueId: string;
  hint: string;
  description: string;
}

export type PageType = 
  | 'home' 
  | 'roomSelect' 
  | 'barracks' 
  | 'hallway' 
  | 'duty' 
  | 'warehouse' 
  | 'deduction' 
  | 'devNote' 
  | 'settings' 
  | 'menu' 
  | 'accusation' 
  | 'ending';

