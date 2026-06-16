// ========== Lead / Yêu cầu báo giá ==========
export type ServiceType = "DEVICE_ONLY" | "READY_MADE" | "CUSTOM_AZ";
export type AreaSize = "SMALL" | "MEDIUM" | "LARGE";
export type LeadStatus = "PENDING" | "CONTACTED" | "DONE";

export interface Lead {
  id: string;
  fullName: string;
  phone: string;
  location?: string | null;
  serviceType: ServiceType;
  areaSize: AreaSize;
  estimatedCost?: number | null;
  note?: string | null;
  status: LeadStatus;
  createdAt: string;
  updatedAt: string;
}

// ========== Mẫu thiết kế ==========
export interface DesignTemplate {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  videoUrl?: string | null;
  basePrice: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// ========== Dự án thực tế ==========
export type ProjectCategory = "HOME" | "RESORT" | "PARK" | "COMMERCIAL";

export interface ProjectSpecs {
  area?: string;
  nozzles?: number;
  ledType?: string;
  [key: string]: unknown;
}

export interface Project {
  id: string;
  title: string;
  location: string;
  category: ProjectCategory;
  year: number;
  thumbnailUrl: string;
  mediaUrls: string[];
  description?: string | null;
  specs?: ProjectSpecs | null;
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
}

// ========== Blog ==========
export interface Post {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  coverImageUrl?: string | null;
  tags: string[];
  authorName: string;
  isPublished: boolean;
  publishedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

