/** Форматирует цену из data.json для отображения в UI. */
export function formatPrice(price?: string | number | null): string {
  if (price === null || price === undefined) return "Цена по запросу";
  if (typeof price === "number") {
    if (!Number.isFinite(price) || price <= 0) return "Цена по запросу";
    return `${new Intl.NumberFormat("ru-RU").format(price)} ₽`;
  }
  const trimmed = price.trim();
  if (!trimmed || trimmed.toLowerCase() === "цена по запросу") {
    return "Цена по запросу";
  }
  return trimmed; // строка — считаем, что она уже отформатирована («12 500 000 ₽»)
}

/** Достаёт числовое значение цены (для Schema.org offers.price). */
export function parsePriceNumber(
  price?: string | number | null,
): number | null {
  if (typeof price === "number") {
    return Number.isFinite(price) && price > 0 ? price : null;
  }
  if (typeof price !== "string") return null;

  // Берём первое число из строки (чтобы диапазоны и копейки не склеивались в одно число)
  const match = price.match(/\d[\d\s\u00A0]*(?:[.,]\d{1,2}(?!\d))?/);
  if (!match) return null;

  const normalized = match[0].replace(/[\s\u00A0]/g, "").replace(",", ".");
  const value = Number(normalized);
  return Number.isFinite(value) && value > 0 ? value : null;
}

/** Пробег в км для UI («12 500 км»). */
export function formatMileage(km?: number | null): string {
  if (km == null || !Number.isFinite(km)) return "";
  return `${new Intl.NumberFormat("ru-RU").format(km)} км`;
}

/**
 * Короткий анонс описания — для meta description.
 * Обрезаем по границе слова, чтобы не рвать слово посреди буквы.
 */
export function excerpt(md: string | null | undefined, length = 160): string {
  if (!md) return "";

  const clean = md
    .replace(/[#>*`|[\]_]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (clean.length <= length) return clean;

  const cut = clean.slice(0, length);
  const lastSpace = cut.lastIndexOf(" ");
  const head =
    lastSpace > length * 0.6 ? cut.slice(0, lastSpace) : cut.trimEnd();
  return `${head.replace(/[,;:\s]+$/, "")}…`;
}

/** Русская плюрализация: pluralRu(3, 'позиция', 'позиции', 'позиций'). */
export function pluralRu(
  n: number,
  one: string,
  few: string,
  many: string,
): string {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few;
  return many;
}
