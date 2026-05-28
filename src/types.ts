export type DivisionType = 'industrial' | 'turnkey' | 'agricultural';

export interface RawMaterialItem {
  id: string;
  name: string;
  category: 'Chemicals' | 'Dyes' | 'Minerals';
  description: string;
  specs: string[];
}

export interface TurnkeyPhase {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  milestones: string[];
  duration: string;
}

export interface AgroItem {
  id: string;
  name: string;
  description: string;
  regions: string[];
  features: string[];
  grade: string;
}

export interface InquiryItem {
  id: string;
  type: DivisionType;
  itemName: string;
  quantityValue: number;
  quantityUnit: string;
}

export interface InquiryFormState {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  deliveryAddress: string;
  additionalNotes: string;
  items: InquiryItem[];
}
