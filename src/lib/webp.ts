export interface WebpConversionResult {
  blob: Blob;
  file: File;
  previewUrl: string;
  originalSize: number;
  webpSize: number;
  savingsPercent: number;
  width: number;
  height: number;
  fileName: string;
}

export interface PreparedMediaAsset {
  type: 'image' | 'video';
  file: File;
  previewUrl: string;
  originalSize: number;
  outputSize: number;
  savingsPercent: number;
  width: number;
  height: number;
  fileName: string;
}

export interface WebpConversionOptions {
  maxWidth?: number;
  quality?: number;
}

const MAX_VIDEO_BYTES = 25 * 1024 * 1024;

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(2)} MB`;
}

export function compareNaturalFilenames(a: string, b: string): number {
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });
}

function sanitizeBaseName(originalName: string): string {
  const base = originalName.replace(/\.[^/.]+$/, '').trim() || 'project-media';
  return (
    base
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'project-media'
  );
}

function toWebpFilename(originalName: string): string {
  return `${sanitizeBaseName(originalName)}.webp`;
}

function toMp4Filename(originalName: string): string {
  return `${sanitizeBaseName(originalName)}.mp4`;
}

export async function convertImageToWebp(
  inputFile: File,
  options: WebpConversionOptions = {}
): Promise<WebpConversionResult> {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    throw new Error('WebP conversion must run in a browser environment.');
  }

  if (!inputFile.type.startsWith('image/')) {
    throw new Error('Selected file is not a valid image (PNG, JPG, WEBP, or BMP required).');
  }

  const maxWidth = options.maxWidth ?? 1920;
  const quality = options.quality ?? 0.85;
  const objectUrl = URL.createObjectURL(inputFile);

  try {
    const image = await new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Could not decode the selected image file.'));
      img.src = objectUrl;
    });

    const sourceWidth = image.naturalWidth || image.width;
    const sourceHeight = image.naturalHeight || image.height;
    if (!sourceWidth || !sourceHeight) {
      throw new Error('Image dimensions could not be determined.');
    }

    const scale = sourceWidth > maxWidth ? maxWidth / sourceWidth : 1;
    const targetWidth = Math.max(1, Math.round(sourceWidth * scale));
    const targetHeight = Math.max(1, Math.round(sourceHeight * scale));

    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas 2D context is unavailable in this browser.');
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(image, 0, 0, targetWidth, targetHeight);

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (result) => {
          if (result) {
            resolve(result);
          } else {
            reject(new Error('Browser failed to encode the image as WebP.'));
          }
        },
        'image/webp',
        quality
      );
    });

    const fileName = toWebpFilename(inputFile.name);
    const webpFile = new File([blob], fileName, { type: 'image/webp' });
    const previewUrl = URL.createObjectURL(blob);

    const originalSize = inputFile.size;
    const webpSize = blob.size;
    const rawSavings = originalSize > 0 ? ((originalSize - webpSize) / originalSize) * 100 : 0;
    const savingsPercent = Math.round(rawSavings * 10) / 10;

    return {
      blob,
      file: webpFile,
      previewUrl,
      originalSize,
      webpSize,
      savingsPercent,
      width: targetWidth,
      height: targetHeight,
      fileName
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

async function prepareMp4Video(inputFile: File): Promise<PreparedMediaAsset> {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    throw new Error('Media inspection must run in a browser environment.');
  }

  if (inputFile.size > MAX_VIDEO_BYTES) {
    throw new Error('MP4 video exceeds the 25 MB upload limit.');
  }

  const fileName = toMp4Filename(inputFile.name);
  const videoFile = new File([inputFile], fileName, { type: 'video/mp4' });
  const previewUrl = URL.createObjectURL(videoFile);

  const dims = await new Promise<{ width: number; height: number }>((resolve) => {
    const video = document.createElement('video');
    video.preload = 'metadata';
    video.muted = true;
    const done = (width: number, height: number) => {
      video.removeAttribute('src');
      resolve({ width, height });
    };
    const timer = window.setTimeout(() => done(1080, 1440), 2500);
    video.onloadedmetadata = () => {
      window.clearTimeout(timer);
      done(video.videoWidth || 1080, video.videoHeight || 1440);
    };
    video.onerror = () => {
      window.clearTimeout(timer);
      done(1080, 1440);
    };
    video.src = previewUrl;
  });

  return {
    type: 'video',
    file: videoFile,
    previewUrl,
    originalSize: inputFile.size,
    outputSize: inputFile.size,
    savingsPercent: 0,
    width: Math.min(8000, Math.max(1, dims.width)),
    height: Math.min(8000, Math.max(1, dims.height)),
    fileName
  };
}

export async function preparePortfolioMediaFile(
  inputFile: File,
  options: WebpConversionOptions = {}
): Promise<PreparedMediaAsset> {
  const isMp4 = inputFile.type === 'video/mp4' || inputFile.name.toLowerCase().endsWith('.mp4');
  if (isMp4) {
    return prepareMp4Video(inputFile);
  }

  const webp = await convertImageToWebp(inputFile, options);
  return {
    type: 'image',
    file: webp.file,
    previewUrl: webp.previewUrl,
    originalSize: webp.originalSize,
    outputSize: webp.webpSize,
    savingsPercent: webp.savingsPercent,
    width: webp.width,
    height: webp.height,
    fileName: webp.fileName
  };
}
