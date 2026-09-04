/** Форматирует цену из frontmatter для отображения в UI. */
export function formatPrice(price?: string | number): string {
  if (price === undefined || price === "" || price === "Цена по запросу")
    return "Цена по запросу";
  if (typeof price === 'number') {
    return `${new Intl.NumberFormat('ru-RU').format(price)} ₽`;
  }
  return price; // строка — считаем, что она уже отформатирована («12 500 000 ₽»)
}

/** Достаёт числовое значение цены (для Schema.org offers.price). */
export function parsePriceNumber(price?: string | number): number | null {
  if (typeof price === 'number') return price;
  if (typeof price !== 'string') return null;
  const digits = price.replace(/[^\d]/g, '');
  return digits ? Number(digits) : null;
}

/** Пробег в км для UI («12 500 км»). */
export function formatMileage(km?: number | null): string {
  if (km == null) return "";
  return `${new Intl.NumberFormat("ru-RU").format(km)} км`;
}

/**
 * Короткий анонс описания — для meta description.
 * Обрезаем по границе слова, чтобы не рвать слово посреди буквы.
 */
export function excerpt(md: string | null | undefined, length = 160): string {
  if (!md) return '';

  const clean = md
    .replace(/[#>*`|[\]_]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (clean.length <= length) return clean;

  const cut = clean.slice(0, length);
  const lastSpace = cut.lastIndexOf(' ');
  const head = lastSpace > length * 0.6 ? cut.slice(0, lastSpace) : cut.trimEnd();
  return `${head.replace(/[,;:\s]+$/, '')}…`;
}

/** Русская плюрализация: pluralRu(3, 'позиция', 'позиции', 'позиций'). */
export function pluralRu(n: number, one: string, few: string, many: string): string {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few;
  return many;
}
