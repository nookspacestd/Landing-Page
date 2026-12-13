import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { CaseStudyItem, WorkCategory } from '@/data/portfolio';

export const PORTFOLIO_BUCKET = 'portfolio-images';

export interface CmsProjectRecord {
  id: string;
  index_number: string;
  title: string;
  category: string;
  status: string;
  description: string;
  image_url: string;
  storage_path: string;
  image_width: number;
  image_height: number;
  featured: boolean;
  created_at: string;
}

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || '';
const SUPABASE_PUBLISHABLE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
  '';

let cachedClient: SupabaseClient | null = null;

export function isSupabaseConfigured(): boolean {
  return Boolean(
    SUPABASE_URL &&
      SUPABASE_PUBLISHABLE_KEY &&
      SUPABASE_URL.startsWith('https://') &&
      !SUPABASE_URL.includes('your-project-id') &&
      !SUPABASE_PUBLISHABLE_KEY.includes('your-public')
  );
}

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  if (!cachedClient) {
    cachedClient = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true
      }
    });
  }
  return cachedClient;
}

export async function fetchPublishedProjects(): Promise<CmsProjectRecord[]> {
  const client = getSupabaseClient();
  if (!client) return [];

  try {
    const { data, error } = await client
      .from('projects')
      .select(
        'id, index_number, title, category, status, description, image_url, storage_path, image_width, image_height, featured, created_at'
      )
      .order('index_number', { ascending: true })
      .order('created_at', { ascending: false });

    if (error || !Array.isArray(data)) {
      return [];
    }

    return data as CmsProjectRecord[];
  } catch {
    return [];
  }
}

export function mapCmsCategoryToWorkCategory(category: string): WorkCategory {
  const normalized = category.toLowerCase();
  if (normalized.includes('social')) return 'social';
  if (normalized.includes('poster')) return 'poster';
  return 'brand';
}

export function cmsRecordToCaseStudy(record: CmsProjectRecord): CaseStudyItem {
  const width = record.image_width || 1920;
  const height = record.image_height || 1440;
  return {
    id: record.id as CaseStudyItem['id'],
    kicker: `${record.index_number} / ${record.category}`,
    title: record.title,
    categoryLabel: record.category,
    summary: record.description || '',
    deliverables: [record.category, record.status].filter(Boolean),
    cover: {
      src: record.image_url,
      alt: `${record.title} (${record.category})`,
      width,
      height
    },
    gallery: [
      {
        src: record.image_url,
        width,
        height,
        code: `INDEX ${record.index_number}`,
        label: record.title
      }
    ]
  };
}
