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

export interface WebpConversionOptions {
  maxWidth?: number;
  quality?: number;
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(2)} MB`;
}

function toWebpFilename(originalName: string): string {
  const base = originalName.replace(/\.[^/.]+$/, '').trim() || 'project-image';
  const clean = base
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `${clean || 'project-image'}.webp`;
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
