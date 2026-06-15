export const mockProducts = [
  {
    id: 1,
    name: "Midnight Oud",
    brand: "Royal Essence",
    price: 189,
    originalPrice: 245,
    scentFamily: "Woody",
    notes: {
      top: ["Saffron", "Bergamot", "Lemon"],
      heart: ["Oud", "Rose", "Jasmine"],
      base: ["Amber", "Musk", "Sandalwood", "Patchouli"]
    },
    image: "/placeholder-images/perfume-1.jpg",
    description: "A mysterious and intoxicating blend of rare oud wood, hand-harvested rose petals, and warm amber. This fragrance captures the essence of a midnight garden in full bloom, where darkness meets desire. Perfect for evening events and special occasions.",
    inStock: true,
    rating: 4.8,
    reviews: 124,
    concentration: "Extrait de Parfum",
    volume: "50ml",
    year: 2022
  },
  {
    id: 2,
    name: "Gardenia Bloom",
    brand: "Fleur de Blanc",
    price: 145,
    originalPrice: 165,
    scentFamily: "Floral",
    notes: {
      top: ["Lemon", "Peony", "Green Notes"],
      heart: ["Gardenia", "Jasmine", "Ylang-Ylang"],
      base: ["Vanilla", "White Musk", "Sandalwood"]
    },
    image: "/placeholder-images/perfume-2.jpg",
    description: "Fresh white gardenias in full bloom, surrounded by delicate peonies and jasmine. This elegant floral composition evokes the feeling of walking through a spring garden at dawn. Light, feminine, and utterly romantic.",
    inStock: true,
    rating: 4.6,
    reviews: 89,
    concentration: "Eau de Parfum",
    volume: "100ml",
    year: 2023
  },
  {
    id: 3,
    name: "Mediterraneo",
    brand: "Aqua di Sole",
    price: 125,
    originalPrice: 155,
    scentFamily: "Fresh",
    notes: {
      top: ["Citrus", "Sea Salt", "Bergamot"],
      heart: ["Lavender", "Rosemary", "Cypress"],
      base: ["Cedarwood", "Moss", "Ambergris"]
    },
    image: "/placeholder-images/perfume-3.jpg",
    description: "Inspired by the Amalfi Coast, this fresh aquatic fragrance captures the essence of Mediterranean summers. Salty sea breeze, sun-drenched citrus groves, and aromatic herbs create an invigorating and uplifting experience.",
    inStock: false,
    rating: 4.9,
    reviews: 203,
    concentration: "Eau de Toilette",
    volume: "100ml",
    year: 2021
  },
  {
    id: 4,
    name: "Golden Amber",
    brand: "Orient Luxe",
    price: 210,
    originalPrice: 280,
    scentFamily: "Oriental",
    notes: {
      top: ["Cinnamon", "Orange", "Neroli"],
      heart: ["Amber", "Patchouli", "Labdanum"],
      base: ["Tonka Bean", "Benzoin", "Vanilla"]
    },
    image: "/placeholder-images/perfume-4.jpg",
    description: "Warm, spicy, and intensely luxurious. Golden Amber weaves together precious resins, exotic spices, and rich vanilla. This oriental masterpiece leaves a trail of sophistication and mystery wherever you go.",
    inStock: true,
    rating: 4.7,
    reviews: 156,
    concentration: "Extrait de Parfum",
    volume: "50ml",
    year: 2022
  },
  {
    id: 5,
    name: "Velvet Rose",
    brand: "Noir Perfumes",
    price: 175,
    originalPrice: 195,
    scentFamily: "Floral",
    notes: {
      top: ["Raspberry", "Saffron"],
      heart: ["Turkish Rose", "Violet", "Peony"],
      base: ["Leather", "Amber", "Patchouli"]
    },
    image: "/placeholder-images/perfume-5.jpg",
    description: "A modern take on the classic rose fragrance. Dark, velvety roses combined with raspberry sweetness and leather undertones. Bold, confident, and unforgettable.",
    inStock: true,
    rating: 4.8,
    reviews: 178,
    concentration: "Eau de Parfum",
    volume: "75ml",
    year: 2023
  },
  {
    id: 6,
    name: "Santal Royal",
    brand: "Royal Essence",
    price: 195,
    originalPrice: 230,
    scentFamily: "Woody",
    notes: {
      top: ["Lavender", "Cardamom"],
      heart: ["Sandalwood", "Cedar", "Cypriol"],
      base: ["Musk", "Amber", "Frankincense"]
    },
    image: "/placeholder-images/perfume-6.jpg",
    description: "Creamy sandalwood meets aromatic lavender and smoky incense. Santal Royal is a spiritual journey through ancient forests, offering comfort, warmth, and unparalleled elegance.",
    inStock: true,
    rating: 4.9,
    reviews: 245,
    concentration: "Extrait de Parfum",
    volume: "50ml",
    year: 2023
  }
];

export const scentFamilies = ["All", "Woody", "Floral", "Fresh", "Oriental"];

export const getProductById = (id) => {
  return mockProducts.find(product => product.id === parseInt(id));
};

export const getProductsByFamily = (family) => {
  if (family === "All") return mockProducts;
  return mockProducts.filter(product => product.scentFamily === family);
};