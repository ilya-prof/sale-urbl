import { existsSync, promises as fs } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { Loader } from 'astro/loaders';

/**
 * Загрузчик коллекции из ОДНОГО JSON-файла с массивом объектов.
 *
 * Отличие от штатного file(): ID записи (он же URL страницы) вычисляется
 * функцией generateId из полей объекта, поэтому в самом JSON слаги
 * писать не нужно.
 *
 * Использование:
 *   defineCollection({
 *     loader: jsonArray('./src/data/data.json', (item) => slugify(item.title)),
 *     schema: ...,
 *   })
 */
export function jsonArray(
  fileName: string,
  generateId: (data: Record<string, unknown>, index: number) => string,
): Loader {
  return {
    name: 'json-array-loader',
    async load({ config, logger, parseData, store, watcher }) {
      async function syncData() {
        const url = new URL(fileName, config.root);

        if (!existsSync(url)) {
          logger.error(`Файл данных не найден: ${fileName}`);
          return;
        }

        let items: unknown;
        try {
          items = JSON.parse(await fs.readFile(url, 'utf-8'));
        } catch (error) {
          logger.error(`Ошибка чтения ${fileName}: ${(error as Error).message}`);
          return;
        }

        if (!Array.isArray(items)) {
          logger.error(`Ожидался массив объектов, получено: ${typeof items} (${fileName})`);
          return;
        }

        store.clear();
        const seen = new Map<string, number>();

        for (let index = 0; index < items.length; index++) {
          const data = items[index] as Record<string, unknown>;
          let id = generateId(data, index);

          if (!id) {
            throw new Error(
              `${fileName}, позиция №${index + 1}: не удалось сгенерировать URL — поле наименования обязательно.`,
            );
          }
          // Если ID уже занят — добавляем суффикс -1, -2 и т.д.
          if (seen.has(id)) {
            const count = seen.get(id)! + 1;
            seen.set(id, count);
            id = `${id}-${count}`;
          } else {
            seen.set(id, 1);
          }

          // order — порядковый номер в исходном JSON; хранится в данных,
          // чтобы каталог можно было отсортировать в исходном порядке.
          const parsed = await parseData({ id, data: { ...data, order: index } });
          store.set({ id, data: parsed, filePath: fileName });
        }

        logger.debug(`Загружено позиций из ${fileName}: ${items.length}`);
      }

      await syncData();

      // Горячая перезагрузка данных в dev-режиме
      const filePath = fileURLToPath(new URL(fileName, config.root));
      watcher?.add(filePath);
      watcher?.on('change', async (changedPath) => {
        if (changedPath === filePath) {
          logger.info(`Данные изменились, перечитываю: ${fileName}`);
          await syncData();
        }
      });
    },
  };
}
