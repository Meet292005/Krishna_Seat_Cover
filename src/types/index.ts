export type Language = 'en' | 'gu';

export interface ServiceItem {
  id: string;
  number: string;
  titleEn: string;
  titleGu: string;
  category: 'motorcycle' | 'bag' | 'garment';
  shortDescEn: string;
  shortDescGu: string;
  fullDescEn: string;
  fullDescGu: string;
  featuresEn: string[];
  featuresGu: string[];
  turnaroundEn: string;
  turnaroundGu: string;
  iconName: string;
  image: string;
}

export interface WhyChooseItem {
  id: string;
  titleGu: string;
  titleEn: string;
  descGu: string;
  descEn: string;
  iconName: string;
}

export interface ShowcaseHotspot {
  id: string;
  x: number; // percentage
  y: number; // percentage
  titleEn: string;
  titleGu: string;
  descEn: string;
  descGu: string;
}
