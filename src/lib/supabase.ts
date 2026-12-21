import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type {
  ArtboardImage,
  CaseStudyItem,
  SocialBrandItem,
  SocialMediaAsset,
  WorkCategory
} from '@/data/portfolio';
import type { LightboxSlide } from '@/components/SocialFeedShowcase';

export const PORTFOLIO_BUCKET = 'portfolio-images';

export type CmsWorkTab = 'brand' | 'social' | 'poster';
export type CmsPosterSubCategory = 'promo' | 'cinematic';

export interface CmsGalleryMediaItem {
  type: 'image' | 'video';
  url: string;
  storagePath: string;
  width: number;
  height: number;
  label: string;
  code: string;
}

export interface CmsProjectRecord {
  id: string;
  index_number: string;
  title: string;
  category: string;
  work_tab: CmsWorkTab;
  niche_label: string;
  tags: string[];
  status: string;
  description: string;
  image_url: string;
  storage_path: string;
  image_width: number;
  image_height: number;
  featured: boolean;
  show_in_work: boolean;
  show_in_social_showcase: boolean;
  poster_sub_category: CmsPosterSubCategory;
  gallery_items: CmsGalleryMediaItem[];
  created_at: string;
  updated_at?: string;
}

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || '';
const SUPABASE_PUBLISHABLE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
  '';

let cachedClient: SupabaseClient | null = null;

export const CMS_PROJECT_SELECT_COLUMNS =
  'id, index_number, title, category, work_tab, niche_label, tags, status, description, image_url, storage_path, image_width, image_height, featured, show_in_work, show_in_social_showcase, poster_sub_category, gallery_items, created_at, updated_at';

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

export function getMediaTypeFromUrl(url: string): 'image' | 'video' {
  return /\.mp4(\?.*)?$/i.test(url) ? 'video' : 'image';
}

export function mapCmsCategoryToWorkCategory(category: string, workTab?: string): WorkCategory {
  if (workTab === 'brand' || workTab === 'social' || workTab === 'poster') {
    return workTab;
  }
  const normalized = category.toLowerCase();
  if (normalized.includes('social')) return 'social';
  if (normalized.includes('poster')) return 'poster';
  return 'brand';
}

export function normalizeCmsRecord(raw: Partial<CmsProjectRecord> & { id: string }): CmsProjectRecord {
  const workTab = mapCmsCategoryToWorkCategory(raw.category || '', raw.work_tab);
  const rawGallery = Array.isArray(raw.gallery_items) ? raw.gallery_items : [];
  const galleryItems: CmsGalleryMediaItem[] = rawGallery
    .filter((item): item is CmsGalleryMediaItem => Boolean(item && typeof item.url === 'string'))
    .map((item, idx) => ({
      type: item.type === 'video' || getMediaTypeFromUrl(item.url) === 'video' ? 'video' : 'image',
      url: item.url,
      storagePath: item.storagePath || '',
      width: Number(item.width) > 0 ? Number(item.width) : 1080,
      height: Number(item.height) > 0 ? Number(item.height) : 1440,
      label: item.label || `Item ${String(idx + 1).padStart(2, '0')}`,
      code: item.code || `ITEM ${String(idx + 1).padStart(2, '0')}`
    }));

  const tags = Array.isArray(raw.tags)
    ? raw.tags.map((t) => String(t).trim()).filter(Boolean).slice(0, 12)
    : [];

  return {
    id: raw.id,
    index_number: raw.index_number || '01',
    title: raw.title || 'Untitled Project',
    category: raw.category || (workTab === 'social' ? 'Social Media' : workTab === 'poster' ? 'Poster Design' : 'Brand Identity'),
    work_tab: workTab,
    niche_label: raw.niche_label || '',
    tags,
    status: raw.status || 'Completed',
    description: raw.description || '',
    image_url: raw.image_url || '',
    storage_path: raw.storage_path || '',
    image_width: Number(raw.image_width) > 0 ? Number(raw.image_width) : 1920,
    image_height: Number(raw.image_height) > 0 ? Number(raw.image_height) : 1440,
    featured: raw.featured !== false,
    show_in_work: raw.show_in_work !== false,
    show_in_social_showcase:
      typeof raw.show_in_social_showcase === 'boolean'
        ? raw.show_in_social_showcase
        : workTab === 'social',
    poster_sub_category: raw.poster_sub_category === 'cinematic' ? 'cinematic' : 'promo',
    gallery_items: galleryItems,
    created_at: raw.created_at || new Date().toISOString(),
    updated_at: raw.updated_at
  };
}

export async function fetchPublishedProjects(): Promise<CmsProjectRecord[]> {
  const client = getSupabaseClient();
  if (!client) return [];

  try {
    const { data, error } = await client
      .from('projects')
      .select(CMS_PROJECT_SELECT_COLUMNS)
      .order('index_number', { ascending: true })
      .order('created_at', { ascending: false });

    if (error || !Array.isArray(data)) {
      return [];
    }

    return data.map((row) => normalizeCmsRecord(row as CmsProjectRecord));
  } catch {
    return [];
  }
}

export function cmsRecordToCaseStudy(record: CmsProjectRecord): CaseStudyItem {
  const width = record.image_width || 1920;
  const height = record.image_height || 1440;
  const subLabel = record.niche_label || record.category;
  const deliverables = record.tags.length
    ? record.tags
    : [record.category, record.status].filter(Boolean);

  const imageArtboards: ArtboardImage[] = record.gallery_items
    .filter((item) => item.type === 'image')
    .map((item, idx) => ({
      src: item.url,
      width: item.width || 1920,
      height: item.height || 1440,
      code: item.code || `ARTBOARD ${String(idx + 1).padStart(2, '0')}`,
      label: item.label || `${record.title} visual ${idx + 1}`
    }));

  const coverArtboard: ArtboardImage = {
    src: record.image_url,
    width,
    height,
    code: `INDEX ${record.index_number}`,
    label: record.title
  };

  return {
    id: record.id,
    kicker: `${record.index_number} / ${subLabel}`,
    title: record.title,
    categoryLabel: record.category,
    summary: record.description || '',
    deliverables,
    cover: {
      src: record.image_url,
      alt: `${record.title} (${record.category})`,
      width,
      height
    },
    gallery: imageArtboards.length
      ? imageArtboards
      : getMediaTypeFromUrl(record.image_url) === 'image'
        ? [coverArtboard]
        : []
  };
}

export function cmsRecordToSocialBrand(record: CmsProjectRecord): SocialBrandItem {
  const width = record.image_width || 1080;
  const height = record.image_height || 1440;
  const coverType = getMediaTypeFromUrl(record.image_url);
  const subLabel = record.niche_label || record.tags[0] || record.category;
  const tagText = record.tags.length ? ` | ${record.tags.join(', ')}` : '';

  const phonePreview: SocialMediaAsset = {
    type: coverType,
    src: record.image_url,
    fileLabel: record.storage_path.split('/').pop() || 'cover',
    title: `${record.title} - Phone Screen Preview`,
    alt: `${record.title} social media phone preview`,
    meta: `${record.category}${tagText} (${width} x ${height} px)`,
    ratio: `${width}/${height}`,
    width,
    height
  };

  const posts: SocialMediaAsset[] = record.gallery_items.length
    ? record.gallery_items.map((item, idx) => ({
        type: item.type,
        src: item.url,
        fileLabel: item.storagePath.split('/').pop() || `post-${idx + 1}`,
        title: `${record.title} - ${item.label || `Feed Post ${String(idx + 1).padStart(2, '0')}`}`,
        alt: `${record.title} feed post ${idx + 1}`,
        meta: `${record.title}${tagText} (${item.width} x ${item.height} px)`,
        ratio: `${item.width}/${item.height}`,
        width: item.width || 1080,
        height: item.height || 1440
      }))
    : [
        {
          ...phonePreview,
          title: `${record.title} - Feed Overview`,
          alt: `${record.title} Instagram feed preview`
        }
      ];

  return {
    id: `cms-${record.id}`,
    kicker: `${record.index_number} / ${subLabel}`,
    title: record.title,
    categoryLabel: record.category,
    summary: record.description || '',
    tags: record.tags,
    folder: 'cloud',
    phonePreview,
    posts
  };
}

export function cmsRecordToLightboxSlides(record: CmsProjectRecord): LightboxSlide[] {
  const tagSuffix = record.tags.length ? ` | ${record.tags.join(', ')}` : '';
  const coverSlide: LightboxSlide = {
    type: getMediaTypeFromUrl(record.image_url),
    src: record.image_url,
    title: record.title,
    alt: `${record.title} (${record.category})`,
    meta: `${record.niche_label || record.category}${tagSuffix} (${record.image_width} x ${record.image_height} px)`,
    width: record.image_width || 1920,
    height: record.image_height || 1440
  };

  const extraSlides: LightboxSlide[] = record.gallery_items.map((item, idx) => ({
    type: item.type,
    src: item.url,
    title: `${record.title} - ${item.label || `Asset ${idx + 1}`}`,
    alt: `${record.title} ${item.label || `asset ${idx + 1}`}`,
    meta: `${record.niche_label || record.category}${tagSuffix} (${item.width} x ${item.height} px)`,
    width: item.width || 1920,
    height: item.height || 1440
  }));

  return [coverSlide, ...extraSlides];
}
