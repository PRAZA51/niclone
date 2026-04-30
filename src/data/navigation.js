export const productCards = [
  {
    name: "Nike Pegasus Premium",
    category: "Road Running Shoes",
    price: "MRP : Rs. 17 495.00",
    image: "/content/P1.jpg",
  },
  {
    name: "Nike Air Max Dn",
    category: "Everyday Sneakers",
    price: "MRP : Rs. 13 995.00",
    image: "/content/ME 24.jpg",
  },
  {
    name: "Nike Pro Training Set",
    category: "Performance Apparel",
    price: "MRP : Rs. 4 995.00",
    image: "/content/P1.jpg",
  },
];

export const categoryPages = [
  {
    path: "new-arrivals",
    title: "New Arrivals",
    eyebrow: "Fresh this week",
    description:
      "Latest shoes, clothing and gear built for training days, match days and everything after.",
  },
  {
    path: "markdown",
    title: "Markdown",
    eyebrow: "Limited-time value",
    description:
      "Popular Nike styles at sharper prices, refreshed often while sizes last.",
  },
  {
    path: "top-picks",
    title: "Top Picks",
    eyebrow: "Editor selected",
    description:
      "Standout pieces chosen for comfort, versatility and everyday performance.",
  },
  {
    path: "just-do-the-work",
    title: "Just Do The Work",
    eyebrow: "Training essentials",
    description:
      "Durable layers, locked-in footwear and gear made for focused sessions.",
  },
  {
    path: "retro-running",
    title: "Retro Running",
    eyebrow: "Classic energy",
    description:
      "Vintage-inspired runners with modern comfort for city miles and casual days.",
  },
  {
    path: "af1-unmistakable",
    title: "AF1 Unmistakable",
    eyebrow: "Icon style",
    description:
      "Clean Air Force 1 looks with confident details that work all year.",
  },
  {
    path: "air-force-1",
    title: "Air Force 1",
    eyebrow: "Shop icons",
    description:
      "The legendary court silhouette in crisp neutrals, bold colours and premium finishes.",
  },
  {
    path: "air-jordan-1",
    title: "Air Jordan 1",
    eyebrow: "Shop icons",
    description:
      "Heritage basketball style with modern comfort and unmistakable attitude.",
  },
  {
    path: "air-max",
    title: "Air Max",
    eyebrow: "Shop icons",
    description:
      "Visible Air cushioning, expressive shapes and comfort you can feel every step.",
  },
  {
    path: "running",
    title: "Running",
    eyebrow: "Sport",
    description:
      "Responsive shoes and breathable kit for daily runs, speed work and recovery miles.",
  },
  {
    path: "gym",
    title: "Gym & Training",
    eyebrow: "Sport",
    description:
      "Stable footwear and sweat-ready apparel for lifting, circuits and HIIT.",
  },
  {
    path: "cricket",
    title: "Cricket",
    eyebrow: "Sport",
    description:
      "Lightweight layers and supportive gear for nets, practice and match-day movement.",
  },
  {
    path: "boys",
    title: "Boys",
    eyebrow: "Kids collection",
    description:
      "Comfortable shoes, clothing and gear made for school, sport and weekend play.",
  },
  {
    path: "girls",
    title: "Girls",
    eyebrow: "Kids collection",
    description:
      "Easy-moving styles with bright energy, soft comfort and dependable durability.",
  },
  {
    path: "kids",
    title: "Kids",
    eyebrow: "Growing athletes",
    description:
      "Everyday essentials for active kids, from first steps to after-school practice.",
  },
  {
    path: "jordan",
    title: "Jordan",
    eyebrow: "Flight heritage",
    description:
      "Basketball-inspired footwear and apparel with signature Jordan presence.",
  },
  {
    path: "clothing",
    title: "Clothing",
    eyebrow: "Wear daily",
    description:
      "T-shirts, pants, jerseys and layers that keep pace with training and downtime.",
  },
  {
    path: "equipment",
    title: "Equipment",
    eyebrow: "Finish the kit",
    description:
      "Bags, hats and accessories that keep your routine organised and ready.",
  },
  {
    path: "bags",
    title: "Bags",
    eyebrow: "Equipment",
    description:
      "Roomy backpacks and training bags with practical pockets for every day.",
  },
  {
    path: "belts",
    title: "Belts",
    eyebrow: "Equipment",
    description:
      "Simple, secure finishing pieces for uniforms, travel and casual looks.",
  },
  {
    path: "hats",
    title: "Hats",
    eyebrow: "Equipment",
    description:
      "Caps and headwear for shade, warmth and easy everyday style.",
  },
];

export const pageByPath = Object.fromEntries(
  categoryPages.map((page) => [page.path, page]),
);

export const navSections = [
  {
    label: "New & Featured",
    columns: [
      {
        heading: "Featured",
        links: [
          ["New Arrivals", "/new-arrivals"],
          ["Markdown", "/markdown"],
          ["Top Picks", "/top-picks"],
        ],
      },
      {
        heading: "Trending",
        links: [
          ["Just Do The Work", "/just-do-the-work"],
          ["Retro Running", "/retro-running"],
          ["AF1 Unmistakable", "/af1-unmistakable"],
        ],
      },
      {
        heading: "Shop Icons",
        links: [
          ["Air Force 1", "/air-force-1"],
          ["Air Jordan 1", "/air-jordan-1"],
          ["Air Max", "/air-max"],
        ],
      },
      {
        heading: "Sports",
        links: [
          ["Running", "/running"],
          ["Gym & Training", "/gym"],
          ["Cricket", "/cricket"],
        ],
      },
    ],
  },
  {
    label: "Boys",
    columns: [
      {
        heading: "Featured",
        links: [
          ["New Arrivals", "/boys"],
          ["Top Picks", "/top-picks"],
          ["Seasonal Gear", "/equipment"],
        ],
      },
      {
        heading: "Shoes",
        links: [
          ["All Shoes", "/boys"],
          ["Running", "/running"],
          ["Air Force 1", "/air-force-1"],
        ],
      },
      {
        heading: "Clothing",
        links: [
          ["All Clothing", "/clothing"],
          ["Pants", "/clothing"],
          ["Jerseys", "/clothing"],
        ],
      },
    ],
  },
  {
    label: "Girls",
    columns: [
      {
        heading: "Featured",
        links: [
          ["New Arrivals", "/girls"],
          ["Top Picks", "/top-picks"],
          ["Seasonal Gear", "/equipment"],
        ],
      },
      {
        heading: "Shoes",
        links: [
          ["All Shoes", "/girls"],
          ["Running", "/running"],
          ["Air Max", "/air-max"],
        ],
      },
      {
        heading: "Clothing",
        links: [
          ["All Clothing", "/clothing"],
          ["Pants", "/clothing"],
          ["Jerseys", "/clothing"],
        ],
      },
    ],
  },
  {
    label: "Kids",
    columns: [
      {
        heading: "Featured",
        links: [
          ["New Arrivals", "/kids"],
          ["Top Picks", "/top-picks"],
          ["Back to School", "/bags"],
        ],
      },
      {
        heading: "Sports",
        links: [
          ["Running", "/running"],
          ["Gym & Training", "/gym"],
          ["Cricket", "/cricket"],
        ],
      },
      {
        heading: "Equipment",
        links: [
          ["Bags", "/bags"],
          ["Belts", "/belts"],
          ["Hats", "/hats"],
        ],
      },
    ],
  },
  {
    label: "Jordan",
    to: "/jordan",
  },
];
