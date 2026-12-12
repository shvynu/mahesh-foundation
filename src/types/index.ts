/** Shared domain types. Content JSON files are validated against these at compile time. */

export interface NavItem { label: string; href: string }

export interface Initiative {
  slug: string;
  order: number;
  title: string;
  status: string;
  icon: string;
  tagline: string;
  summary: string;
  cover: string;
  story: string[];
  impact: { label: string; value: string }[];
  /** Album folder name under public/images/gallery (or null) */
  gallery: string | null;
  video: string | null;
  campaign: string | null;
}

export interface Campaign {
  slug: string;
  title: string;
  summary: string;
  description: string[];
  status: string;
  startDate: string | null;
  endDate: string | null;
  location: string;
  cover: string;
  gallery: string | null;
  video: string | null;
  progress: { label: string; current: number; target: number } | null;
  impact: { label: string; value: string }[];
  future: string;
  press?: string[];
}

export type GalleryKind = "image" | "video";

export interface GalleryItem {
  id: string;
  kind: GalleryKind;
  src: string;
  poster?: string;
  width: number;
  height: number;
  title: string;
  caption: string;
  album: string;
  albumTitle: string;
  category: string;
  /** ISO date string, or "" when unknown */
  date: string;
}

export interface GalleryAlbum { slug: string; title: string; description: string; category: string; count: number; cover: string }

export interface PressItem {
  id: string;
  outlet: string;
  city: string;
  date: string;
  headline: string;
  originalHeadline: string;
  summary: string;
  image: string;
  width: number;
  height: number;
}

export interface TimelineEntry { year: string; title: string; text: string }
