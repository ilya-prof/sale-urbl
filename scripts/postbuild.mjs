/**
 * Пост-сборка: удаляем из dist/ исходные .jpg-файлы.
 *
 * astro:assets копирует оригиналы в _astro/ рядом с webp-вариантами,
 * но HTML ссылается только на webp. Хвосты не нужны — деплой отдаёт webp,
 * jpg в сборке не должен попадать на сервер вообще.
 *
 * Запускается автоматически после `npm run build`
 * (см. scripts.build в package.json).
 */
import { promises as fs } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

// dist/ относительно этого файла (scripts/ → ../dist/)
// fileURLToPath — обязательно: на Windows URL.pathname даёт "/C:/..."
const distDir = fileURLToPath(new URL("../dist/", import.meta.url));

/** Рекурсивно обходим dist и удаляем .jpg. */
async function purgeJpg(dir) {
  let removed = 0;
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      removed += await purgeJpg(full);
    } else if (entry.name.toLowerCase().endsWith(".jpg")) {
      await fs.unlink(full);
      removed += 1;
    }
  }
  return removed;
}

try {
  const removed = await purgeJpg(distDir);
  console.log(`[postbuild] Удалено неиспользуемых .jpg: ${removed}`);
} catch (error) {
  console.error("[postbuild] Не удалось очистить dist:", error.message);
  process.exit(1);
}
