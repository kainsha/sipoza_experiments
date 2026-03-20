export type Style = 'classic' | 'minimal' | 'casual' | 'formal';

export interface Product {
  row_id: number;
  name: string;
  brand: string;
  price: number;
  colour: string;
  Occasion: string;
  style: Style;
  prob_classic: number;
  prob_minimal: number;
  prob_casual: number;
  prob_formal: number;
  confidence: number;
}
