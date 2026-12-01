// Row shapes matching sql/schema.sql. Kept as plain interfaces (not
// generated types) since the schema is small and stable; regenerate by hand
// alongside any schema change.

export interface HeroBanner {
  id: number;
  ribbon_text: string;
  headline: string;
  headline_accent: string | null;
  subtext: string;
  primary_cta_label: string;
  secondary_cta_label: string;
  banner_image_url: string | null;
  banner_image_alt: string | null;
  updated_at: string;
}

export interface CarouselSlide {
  id: number;
  image_url: string;
  alt_text: string;
  sort_order: number;
}

export interface BoardMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  photo_url: string | null;
  is_institution: boolean;
  sort_order: number;
}

export interface ManagementTeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  photo_url: string | null;
  sort_order: number;
}

export interface ServiceProviderCategory {
  id: number;
  label: string;
  description: string;
  sort_order: number;
}

export interface ServiceProvider {
  id: number;
  category_id: number;
  company_name: string;
  sort_order: number;
}

export interface DistrictRepresentative {
  id: number;
  zone_name: string;
  rep_name: string | null;
  rep_phone: string | null;
  rep_email: string | null;
  note: string | null;
  sort_order: number;
}

export interface PastTrustee {
  id: number;
  name: string;
  role: string;
  appointed: string;
  exited: string;
  sort_order: number;
}

export interface AnnualReport {
  id: number;
  title: string;
  group_label: string;
  file_url: string;
  file_size_label: string | null;
  published_date: string | null;
  sort_order: number;
}

export interface MemberEngagementReport {
  id: number;
  title: string;
  group_label: string;
  file_url: string | null;
  file_size_label: string | null;
  published_date: string | null;
  sort_order: number;
}

export interface FormDoc {
  id: number;
  title: string;
  group_label: string;
  file_url: string;
  file_size_label: string | null;
  sort_order: number;
}

export interface NewsArticleRow {
  id: number;
  title: string;
  slug: string;
  tag: string;
  published_date: string;
  summary: string | null;
  body: string | null;
  external_url: string | null;
  sort_order: number;
}
