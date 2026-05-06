// Beauty Club — Нефтекамск
export const TEMPLATE_DATA = {
  brand: {
    name: "Beauty Club",
    tagline: "Салон красоты — маникюр, брови, ресницы, косметология",
  },
  hero: {
    eyebrow: "салон красоты Beauty Club",
    headline: "Красота",
    accentLine: "как образ жизни",
    subheadline:
      "Маникюр, брови, ресницы, косметология и визаж. Опытные мастера, уютная атмосфера, доступные цены. Запись онлайн — без звонков и очередей.",
    rating: "4.3",
    reviews: 16,
    years: 5,
    badge: "Онлайн-запись 24/7",
    image:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80",
  },
  services: [
    { icon: "Sparkles", name: "Маникюр", desc: "Аппаратный маникюр, дизайн, покрытие гель-лак", price: "800" },
    { icon: "Heart", name: "Педикюр", desc: "Аппаратный педикюр с покрытием", price: "1200" },
    { icon: "Eye", name: "Брови и ресницы", desc: "Ламинирование бровей, окрашивание, межресничка", price: "1200" },
    { icon: "Sparkles", name: "Косметология", desc: "Ультразвуковая чистка лица, уходы, пилинги", price: "1200" },
    { icon: "Palette", name: "Визаж", desc: "Макияж на любой случай — вечерний, свадебный, дневной", price: "1200" },
    { icon: "Crown", name: "Обучение", desc: "Курсы маникюра от мастера Люзии", price: "по запросу" },
  ],
  masters: [
    {
      name: "Люзия",
      specialty: "Маникюр · обучение",
      years: "8+",
      certs: "Мастер-преподаватель курсов маникюра",
      photo: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Гульназ",
      specialty: "Брови · ресницы",
      years: "6",
      certs: "Сертифицированный бровист",
      photo: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Екатерина",
      specialty: "Визаж · макияж",
      years: "5",
      certs: "Дипломированный визажист",
      photo: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Светлана",
      specialty: "Маникюр",
      years: "3",
      certs: "Ученица мастера Люзии",
      photo: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=80",
    },
  ],
  priceList: [
    {
      category: "Маникюр и педикюр",
      items: [
        { name: "Маникюр аппаратный", price: "800" },
        { name: "Покрытие гель-лак", price: "1000" },
        { name: "Педикюр", price: "1200" },
      ],
    },
    {
      category: "Брови и ресницы",
      items: [
        { name: "Ламинирование бровей + окрашивание", price: "1200" },
        { name: "Межресничка", price: "1500" },
      ],
    },
    {
      category: "Косметология",
      items: [
        { name: "Ультразвуковая чистка лица", price: "1200" },
      ],
    },
  ],
  priceNote:
    "Финальная стоимость зависит от сложности работы и выбранного мастера. Точную цену мастер озвучивает на консультации.",
  works: [
    {
      before: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=600&q=80",
      after: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=600&q=80",
      caption: "Маникюр с покрытием гель-лак",
    },
    {
      before: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80",
      after: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=600&q=80",
      caption: "Ламинирование бровей с окрашиванием",
    },
    {
      before: "https://images.unsplash.com/photo-1512257221619-1d0fb5648f5a?auto=format&fit=crop&w=600&q=80",
      after: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=600&q=80",
      caption: "Ультразвуковая чистка лица",
    },
  ],
  reviews: [
    {
      stars: 5,
      text: "Посетила своего любимого мастера Люзию — потрясающая работа! Аккуратно, быстро и очень красиво. Рекомендую от души.",
      initials: "Г",
      name: "Гульназ",
      detail: "Маникюр у Люзии",
      date: "Яндекс Карты",
    },
    {
      stars: 5,
      text: "Волшебное место, доступные цены. Особая благодарность Гульназ — профессионально и аккуратно, всегда ухожу довольной.",
      initials: "ХГ",
      name: "Ходжаева Г.",
      detail: "Брови у Гульназ",
      date: "Яндекс Карты",
    },
    {
      stars: 5,
      text: "Спасибо Люзие за обучение маникюру — мастер своего дела. Всё понятно, подробно и по делу. Очень довольна курсом!",
      initials: "О",
      name: "Олеся",
      detail: "Обучение маникюру",
      date: "Яндекс Карты",
    },
    {
      stars: 5,
      text: "Уютная атмосфера, приветливые мастера, качественный сервис. Записываюсь сюда регулярно — всегда отличный результат.",
      initials: "К",
      name: "Клиент Beauty Club",
      detail: "Постоянный клиент",
      date: "Яндекс Карты",
    },
  ],
  contacts: {
    address: "г. Нефтекамск, Комсомольский просп., 46",
    phone: "+7 (999) 130-89-16",
    hours: "Ежедневно 09:00 — 22:00",
    instagram: "@beautyclub",
    twogis: "Яндекс Карты",
    whatsapp: "79991308916",
  },
  booking: {
    confirmMinutes: 5,
    cancelHours: 3,
  },
};