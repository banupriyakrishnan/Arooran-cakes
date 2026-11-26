export const SITE = {
  name: "Arooran Bakery",
  email: "bbabieunab@gmail.com",
  phone: "8056862946",
  phoneDisplay: "+91 80568 62946",
  phoneIntl: "918056862946",
  address: ["Arooran Bakery", "South Car Street", "Thiruvarur, Tamil Nadu 610001"],
  hours: [
    { day: "Monday – Saturday", time: "7:00 AM – 10:00 PM" },
    { day: "Sunday", time: "8:00 AM – 9:00 PM" },
  ],
};

const u = (id: string, w = 800) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

export const HERO_IMAGE = u("1578985545062-69928b1d9587", 1200);

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  unit: string;
  tag?: string;
  image: string;
};

export const MENU: MenuItem[] = [
  {
    id: "black-forest",
    name: "Classic Black Forest",
    description: "Layers of chocolate sponge, whipped cream and cherries with dark chocolate shavings.",
    price: 650,
    unit: "per ½ kg",
    tag: "Bestseller",
    image: u("1606890737304-57a1ca8a5b62"),
  },
  {
    id: "strawberry-cream",
    name: "Berry Cream Cake",
    description: "Soft vanilla sponge with fresh cream, strawberries and blueberries on top.",
    price: 750,
    unit: "per ½ kg",
    image: u("1535141192574-5d4897c12636"),
  },
  {
    id: "chocolate-truffle",
    name: "Chocolate Truffle Cake",
    description: "Rich ganache drip and piped chocolate rosettes for serious chocolate lovers.",
    price: 800,
    unit: "per ½ kg",
    tag: "Chef's pick",
    image: u("1578985545062-69928b1d9587"),
  },
  {
    id: "red-velvet-cupcake",
    name: "Red Velvet Cupcake",
    description: "Velvety cocoa cupcake crowned with silky cream-cheese frosting.",
    price: 90,
    unit: "per piece",
    image: u("1614707267537-b85aaf00c4b7"),
  },
  {
    id: "butter-croissant",
    name: "Butter Croissant",
    description: "Flaky, golden and buttery — baked fresh every morning.",
    price: 70,
    unit: "per piece",
    image: u("1555507036-ab1f4038808a"),
  },
  {
    id: "raspberry-pastry",
    name: "Raspberry Cream Pastry",
    description: "Light sponge layered with raspberry compote and fresh cream.",
    price: 85,
    unit: "per slice",
    tag: "New",
    image: u("1565958011703-44f9829ba187"),
  },
  {
    id: "strawberry",
    name: "Strawberry Cake",
    description: "Pink strawberry mousse on a soft sponge, topped with fresh strawberries.",
    price: 550,
    unit: "per ½ kg",
    image: u("1611293388250-580b08c4a145"),
  },
  {
    id: "mango",
    name: "Mango Cake",
    description: "Alphonso mango cream and a glossy mango glaze. A summer favourite.",
    price: 600,
    unit: "per ½ kg",
    tag: "Seasonal",
    image: u("1542826438-bd32f43d626f"),
  },
  {
    id: "pista",
    name: "Pista Cake",
    description: "Rich pistachio cream with crushed pista on a buttery sponge.",
    price: 700,
    unit: "per ½ kg",
    image: u("1702745284748-59c103941c41"),
  },
  {
    id: "vanilla",
    name: "Vanilla Cake",
    description: "Classic vanilla sponge layered with light whipped cream.",
    price: 450,
    unit: "per ½ kg",
    image: u("1602663491496-73f07481dbea"),
  },
  {
    id: "black-currant",
    name: "Black Currant Cake",
    description: "Tangy black currant compote with fresh cream, topped with dark berries.",
    price: 600,
    unit: "per ½ kg",
    image: u("1559620192-032c4bc4674e"),
  },
  {
    id: "butterscotch",
    name: "Butterscotch Cake",
    description: "Caramel cream, crunchy butterscotch praline and a golden caramel drip.",
    price: 550,
    unit: "per ½ kg",
    tag: "Popular",
    image: u("1627834377411-8da5f4f09de8"),
  },
];

export const GALLERY = [
  { src: u("1586985289688-ca3cf47d3e6e", 600), alt: "Ombre chocolate cream cake being decorated" },
  { src: u("1563729784474-d77dbb933a9e", 600), alt: "Pink frosted cupcakes" },
  { src: u("1621303837174-89787a7d4729", 600), alt: "Pink sprinkle birthday cake" },
  { src: u("1571115177098-24ec42ed204d", 600), alt: "Layered coffee pastry" },
  { src: u("1550617931-e17a7b70dce2", 600), alt: "Chocolate frosted cupcakes" },
  { src: u("1558961363-fa8fdf82db35", 600), alt: "Chocolate chip cookies" },
];

export const CUSTOM_GALLERY = [
  { src: u("1562440499-64c9a111f713", 800), alt: "Pink drip cake with macarons" },
  { src: u("1621303837174-89787a7d4729", 500), alt: "Sprinkle birthday cake with ice-cream cone topper" },
  { src: u("1586985289688-ca3cf47d3e6e", 500), alt: "Ombre chocolate cream cake being piped" },
];

export const formatINR = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
