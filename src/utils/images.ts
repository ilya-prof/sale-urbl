import type { ImageMetadata } from 'astro';

/**
 * Все фото из src/assets/images/, доступные на этапе сборки.
 *
 * import.meta.glob с eager для изображений возвращает метаданные
 * (src, width, height, format) — этого достаточно, чтобы отдать файл
 * в <Image> из astro:assets и получить WebP + srcset + lazy-loading.
 */
const sourceImages = import.meta.glob(
  '/src/assets/images/**/*.{jpg,jpeg,png,webp,avif}',
  { eager: true, import: 'default' },
) as Record<string, ImageMetadata>;

/**
 * Путь из JSON («/images/trucks/x.jpg») → метаданные изображения.
 *
 * Возвращает null, если файла нет в src/assets/images/ — тогда компонент
 * SmartImage отрендерит обычный <img> по этому пути (например, файл лежит
 * в public/images/ или добавлен на сервер уже после сборки).
 */
export function resolveImage(path: string): ImageMetadata | null {
  const key = path.startsWith('/') ? path : `/${path}`;
  return sourceImages[`/src/assets${key}`] ?? null;
}
