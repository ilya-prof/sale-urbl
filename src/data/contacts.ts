/**
 * Единая точка правды для контактных данных.
 *
 * Контакты НЕ дублируются в .md файлах товаров — они импортируются
 * в лейаут и на страницы товаров отсюда. Смена телефона = правка
 * одного файла.
 */
export const CONTACTS = {
  company: "Продажа - Лизинг",
  tagline: "Продажа и лизинг транспорта, спецтехники и оборудования",
  phone: "+7 (927) 366-24-90",
  phoneHref: "tel:+79273662490",
  /** Телефон в формате E.164 — для Schema.org/JSON-LD. */
  phoneIntl: "+79273662490",
  whatsapp: "https://wa.me/79273662490",
  telegram: "https://t.me/+79273662490",
  max: "https://max.ru/u/f9LHodD0cOK7gySGG5lVtEg4XCJrI_fzeRow5fE8yPAeNELCWA6dMVj0Tlk",
  email: "ilya.yurin@gmail.com",
  // address: "г. Ижевск, ул. Ворошилова, д. 2А",
  /** Второй офис (Пенза) — используется в Schema.org Organization. */
  addressPenza: "г. Пенза, ул. Московская, д. 27, оф. 411",
} as const;
