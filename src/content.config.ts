import { defineCollection, z } from "astro:content";
import { jsonArray } from "./loaders/json-collection";

/**
 * Категории техники. Используются в схеме (enum) и для построения
 * фильтров каталога.
 */
export const ASSET_TYPES = [
  "Легковой транспорт",
  "Спецтехника/Грузовой транспорт",
  "Сельскохозяйственный транспорт",
  "Металлообрабатывающее оборудование",
  "Пищевое оборудование",
  "Прочее оборудование",
  "Недвижимость/Здание",
  "Недвижимость/Земля",
] as const;

/** Транслитерация кириллицы — чтобы URL были человекочитаемыми. */
const TRANSLIT: Record<string, string> = {
  а: "a",
  б: "b",
  в: "v",
  г: "g",
  д: "d",
  е: "e",
  ё: "e",
  ж: "zh",
  з: "z",
  и: "i",
  й: "y",
  к: "k",
  л: "l",
  м: "m",
  н: "n",
  о: "o",
  п: "p",
  р: "r",
  с: "s",
  т: "t",
  у: "u",
  ф: "f",
  х: "h",
  ц: "c",
  ч: "ch",
  ш: "sh",
  щ: "sch",
  ъ: "",
  ы: "y",
  ь: "",
  э: "e",
  ю: "yu",
  я: "ya",
};

function slugify(input: string): string {
  return input
    .toLowerCase()
    .split("")
    .map((ch) => TRANSLIT[ch] ?? ch)
    .join("")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Коллекция «equipment»: ВСЕ позиции лежат в одном файле src/data/data.json.
 *
 * URL страницы (entry.id) генерируется автоматически из наименования:
 *   «Экскаватор JCB JS130» → /ekskavator-jcb-js130/
 * (или берётся явное поле «slug» из JSON, если указано).
 *
 * Фотографии — обычные jpeg-файлы; путь к ним указывается в JSON строкой
 * (например «/images/trucks/kamaz-main.jpg») и резолвится в SmartImage.
 */
const equipment = defineCollection({
  loader: jsonArray("./src/data/data.json", (data) => {
    const source =
      (typeof data?.slug === "string" && data.slug.trim()) ||
      (typeof data?.title === "string" && data.title) ||
      "";
    return slugify(source);
  }),

  schema: z.object({
    /**
     * Порядковый номер позиции в исходном data.json.
     * Добавляется автоматически загрузчиком; нужен, чтобы каталог
     * отображался в исходном порядке (Astro сортирует записи по id/слагу).
     */
    order: z.number().int().min(0),
    /** Наименование. */
    title: z.string().min(1),
    /** Явный slug (URL); иначе генерируется из title. */
    slug: z.string().min(1).nullable().optional(),
    /** Категория — используется фильтрами каталога. */
    type: z.enum(ASSET_TYPES),
    /** Год выпуска. */
    year: z
      .number()
      .int()
      .min(1950)
      .max(new Date().getFullYear() + 1)
      .nullable(),
    /** Пробег, км — заполняется только для автотранспорта. */
    mileage: z.number().int().min(0).nullable(),
    /** Место нахождения (город/регион). */
    location: z.string().min(1).nullable(),
    /**
     * Путь к фото: строка или массив строк («/images/trucks/x.jpg»).
     * Нормализуется к массиву; первое фото — главное.
     */
    images: z
      .union([z.string().min(1), z.array(z.string().min(1)).min(1)])
      .transform((v) => (Array.isArray(v) ? v : [v])),
    /** Описание (абзацы разделяются пустой строкой «\n\n»). */
    description: z.string().min(1).nullable(),
    /** Цена: число или готовая строка («12 500 000 ₽»). Нет — «по запросу». */
    price: z.union([z.string(), z.number()]).nullable().optional(),
  }),
});

export const collections = { equipment };
