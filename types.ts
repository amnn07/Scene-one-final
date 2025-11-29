export enum ResumeCategory {
  ENTRY_LEVEL = "Fresh Graduate / Entry-Level",
  MID_LEVEL = "Mid-Level Professional",
  SENIOR = "Senior / Lead",
  LEADERSHIP = "Manager / Leadership",
  TECHNICAL = "Technical / Developer",
  CREATIVE = "Creative / Portfolio-Oriented"
}

export interface Template {
  id: string;
  name: string;
  description: string;
  category: ResumeCategory;
  htmlContent: string; // The raw HTML with {{placeholders}}
  thumbnailColor: string;
  // Metadata for gallery and selection
  layoutStyle?: string;
  designKeywords?: string[];
  typographyStyle?: string;
}

export enum PlaceholderType {
  SHORT_TEXT = "short_text",
  LONG_TEXT = "long_text",
  LIST = "list",
  DATE = "date"
}

export interface Placeholder {
  key: string;
  label: string;
  type: PlaceholderType;
  required?: boolean;
  helper_text?: string;
  item_structure?: Record<string, PlaceholderType>; // For lists
}

export interface ResumeSchema {
  placeholders: Placeholder[];
}

export interface UserFormData {
  [key: string]: any;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: number;
}

export type AppStep = 'CATEGORY' | 'TEMPLATE' | 'FORM' | 'PREVIEW';