export type PageId = 'home' | 'services' | 'portfolio' | 'contact';

export type PackageId = 'resume' | 'profile' | 'custom';

export type PortfolioCategory = 'website' | 'resume';

export type PortfolioFilter = 'all' | PortfolioCategory;

export interface ServicePackage {
  id: PackageId;
  title: string;
  description: string;
  priceLabel: string;
  featured?: boolean;
  badgeText?: string;
  features: string[];
  ctaLabel: string;
  iconName: 'description' | 'web' | 'tune';
}

export interface ProcessStep {
  id: string;
  title: string;
  description: string;
  iconName: 'chat' | 'design_services' | 'rocket_launch';
}

export interface PortfolioItem {
  id: string;
  category: PortfolioCategory;
  categoryLabel: string;
  title: string;
  description: string;
  highlights: string[];
  recommendedPackage: PackageId;
  imageSrc: string;
  imageAlt: string;
  clientRole: string;
  deliveryDays: string;
}
