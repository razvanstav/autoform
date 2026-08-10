export interface RequiredDoc {
  name: string;
  description?: string;
  mandatory: boolean;
  notes?: string;
}

export interface GuideStep {
  number: number;
  title: string;
  description: string;
  tip?: string;
}

export interface CitizenGuide {
  id: string;
  slug: string;
  title: string;
  category: 'APIA' | 'Primărie' | 'Cadastru' | 'Social' | 'General';
  description: string;
  summary: string;
  requiredDocuments: RequiredDoc[];
  steps: GuideStep[];
  whereToGo: string;
  estimatedTime?: string;
  fees?: string;
  observations?: string;
  lastVerifiedAt: string;
  active: boolean;
}

export type FieldType = 'text' | 'textarea' | 'select' | 'date' | 'number';

export interface FormField {
  name: string;
  label: string;
  type: FieldType;
  required: boolean;
  placeholder?: string;
  defaultValue?: string;
  helpText?: string;
  section: 'citizen' | 'request' | 'additional';
  gridCols?: 1 | 2 | 3;
  options?: { label: string; value: string }[];
  rows?: number;
}

export interface FormTemplate {
  id: string;
  slug: string;
  title: string;
  institution: string;
  description: string;
  shortCode: string;
  badge: string;
  fields: FormField[];
  pdfTemplate: string;
  legalBasis?: string;
  active: boolean;
}

export interface StatsData {
  citizensHelped: number;
  formsGenerated: number;
  lastUpdated: string;
}

export interface OperatorSession {
  username: string;
  role: 'operator' | 'admin';
  name: string;
  location: string;
  loginTime: number;
}
