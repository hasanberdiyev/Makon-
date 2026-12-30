export type Locale = 'uz' | 'ru';

export type ProjectCategory = 'residential' | 'commercial' | 'architecture';

export type InquiryProjectType =
  | 'interior'
  | 'architecture'
  | 'visualization'
  | 'construction'
  | 'furniture'
  | 'other';

export type ContactMethod = 'telegram' | 'phone' | 'email';

export type InquiryStatus = 'new' | 'reviewing' | 'contacted' | 'archived';

export interface ProjectDTO {
  id: number;
  slug: string;
  category: ProjectCategory;
  year: string;
  areaSqm: number;
  isSample: boolean;
  isFeatured: boolean;
  sortOrder: number;
  coverImage: string;
  galleryImages: string[];
  titleUz: string;
  titleRu: string;
  locationUz: string;
  locationRu: string;
  summaryUz: string;
  summaryRu: string;
  descriptionUz: string;
  descriptionRu: string;
  conceptUz: string;
  conceptRu: string;
  materialsUz: string[];
  materialsRu: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface ServiceDTO {
  id: number;
  slug: string;
  numberCode: string;
  sortOrder: number;
  imageUrl: string;
  titleUz: string;
  titleRu: string;
  shortDescUz: string;
  shortDescRu: string;
  descriptionUz: string;
  descriptionRu: string;
  deliverablesUz: string[];
  deliverablesRu: string[];
}

export interface TeamMemberDTO {
  id: number;
  slug: string;
  initials: string;
  sortOrder: number;
  isSample: boolean;
  nameUz: string;
  nameRu: string;
  roleUz: string;
  roleRu: string;
  specialtyUz: string;
  specialtyRu: string;
  bioUz: string;
  bioRu: string;
  yearsLabel: string;
}

export interface InquiryDTO {
  id: number;
  name: string;
  phone: string;
  email: string;
  projectType: InquiryProjectType;
  contactMethod: ContactMethod;
  areaEstimate: string;
  description: string;
  locale: Locale;
  status: InquiryStatus;
  createdAt: string;
}

export interface AuthUserDTO {
  uid: string;
  email: string;
  displayName: string;
  role: 'admin' | 'viewer';
}
