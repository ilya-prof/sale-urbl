// @ts-check
import { defineConfig } from 'astro/config';

// TODO: замените на реальный домен перед деплоем —
// используется для canonical URL, Open Graph и Schema.org
export default defineConfig({
  site: 'https://sale-urbl.ru/',

  // Изображения обрабатываются встроенным сервисом sharp (astro:assets):
  // конвертация в WebP, lazy-loading, корректные width/height и srcset.
});
