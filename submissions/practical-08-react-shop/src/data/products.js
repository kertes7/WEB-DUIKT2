function createProductImage(label, background, foreground) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360">
      <defs>
        <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="${background}" />
          <stop offset="100%" stop-color="${foreground}" />
        </linearGradient>
      </defs>
      <rect width="480" height="360" rx="36" fill="url(#g)" />
      <circle cx="372" cy="86" r="62" fill="rgba(255,255,255,0.25)" />
      <circle cx="120" cy="284" r="96" fill="rgba(255,255,255,0.14)" />
      <text x="44" y="208" font-size="56" font-family="Verdana" font-weight="700" fill="white">${label}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export const products = [
  {
    id: 1,
    title: "Еко-пляшка",
    price: 320,
    description: "Металева пляшка для щоденного використання з мінімалістичним дизайном.",
    accent: "#db7c26",
    img: createProductImage("Bottle", "#db7c26", "#f3c25d"),
  },
  {
    id: 2,
    title: "Ноутбук-органайзер",
    price: 460,
    description: "Папка для кабелів, блокнота і планшета, яка зручно виглядає на столі.",
    accent: "#4d7c8a",
    img: createProductImage("Desk Kit", "#4d7c8a", "#74b3ce"),
  },
  {
    id: 3,
    title: "Лампа Studio",
    price: 780,
    description: "Настільна лампа з теплим світлом для вечірнього навчання та роботи.",
    accent: "#7d4f9d",
    img: createProductImage("Glow", "#7d4f9d", "#d7aefb"),
  },
  {
    id: 4,
    title: "Скетчбук",
    price: 190,
    description: "Щільний папір, охайна палітурка та формат, зручний для нотаток і ескізів.",
    accent: "#387f5b",
    img: createProductImage("Sketch", "#387f5b", "#7ed6a5"),
  },
];
