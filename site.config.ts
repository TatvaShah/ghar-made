import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Ghar made",
  shortName: "Ghar made",
  tagline: "Made fresh in my home kitchen. Desi favourites, pasta, cakes and tea time bites in Toronto.",
  category: "Home kitchen",
  schemaType: "FoodEstablishment",
  area: "Toronto, ON",
  siteUrl: "https://ghar-made-ca.vercel.app",

  theme: {
    tone: "blush",
    preset: "warm-food",
    colors: { accent: "#ad8b78" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Home kitchen in Toronto",
    headline: "Made fresh in my home kitchen",
    subhead: "Ghar made cooks desi favourites like biryani, pulao, karahi and qeema, pasta and Italian dishes like lasagna and alfredo, and cakes and desserts like Biscoff cheesecake and Lotus milk cake. Made with love, ghar se. DM to order, at least 2 to 3 days in advance.",
    primaryCta: { label: "DM to order", href: "https://ig.me/m/_ghar_made" },
    images: [
      { src: "/images/post-1.jpg", alt: "A pot of homemade lasagna sauce simmering on the stove", width: 720, height: 1280 },
      { src: "/images/post-3.jpg", alt: "A tray of Biscoff milk cake with a swirled cream topping", width: 3072, height: 4096 },
      { src: "/images/post-7.jpg", alt: "Homemade biryani with meat and spices", width: 720, height: 1280 },
    ],
    secondaryCta: { label: "See the food", href: "#gallery" },
  },

  highlights: [
    "Desi favourites, pasta and cakes",
    "Made fresh in a home kitchen",
    "Order at least 2 to 3 days in advance",
    "Toronto",
    "DM to order",
  ],

  about: {
    title: "Made with love, ghar se",
    body: [
      "Ghar made is a home kitchen in Toronto making desi favourites, pasta, cakes and tea time bites, fresh and made with love.",
      "Please place your orders at least 2 to 3 days in advance by DM, or call 647-868-7692.",
    ],
    image: { src: "/images/post-5.jpg", alt: "Chicken karahi in a pan, made fresh", width: 720, height: 1280 },
  },

  menu: {
    label: "Menu",
    title: "What we make",
    variant: "list",
    showPrices: false,
    priceNote: "DM us to order and ask about prices.",
    groups: [
      {
        title: "Desi favourites",
        items: [
          { name: "Pulao" },
          { name: "Biryani" },
          { name: "Chicken Karahi" },
          { name: "Black Pepper Karahi" },
          { name: "Special Chicken" },
          { name: "Beef or Mutton Qeema" },
        ],
      },
      {
        title: "Pasta and Italian",
        items: [
          { name: "Chicken Alfredo" },
          { name: "Rose Pasta" },
          { name: "Lasagna" },
          { name: "Chow Mein" },
        ],
      },
      {
        title: "Cakes and desserts",
        items: [
          { name: "Lotus Milk Cake" },
          { name: "Biscoff Cheesecake" },
          { name: "Oreo Cheesecake" },
          { name: "Classic Cheesecake" },
        ],
      },
    ],
    footnote: "Please place your orders at least 2 to 3 days in advance.",
  },

  gallery: {
    title: "From our kitchen",
    items: [
      { src: "/images/post-1.jpg", width: 720, height: 1280, alt: "A pot of homemade lasagna sauce simmering on the stove", caption: "Lasagna sauce", href: "https://www.instagram.com/p/Dg1k7VrOK5a/" },
      { src: "/images/post-3.jpg", width: 3072, height: 4096, alt: "A tray of Biscoff milk cake with a swirled cream topping", caption: "Biscoff milk cake", href: "https://www.instagram.com/p/DgW5GrqFoe_/" },
      { src: "/images/post-2.jpg", width: 2166, height: 2888, alt: "A slice of Biscoff milk cake on a plate", caption: "Milk cake slice", href: "https://www.instagram.com/p/DgW5GrqFoe_/" },
      { src: "/images/post-5.jpg", width: 720, height: 1280, alt: "Chicken karahi in a pan, made fresh", caption: "Chicken karahi", href: "https://www.instagram.com/p/Df1FL-uu9qq/" },
      { src: "/images/post-6.jpg", width: 1242, height: 1656, alt: "Fresh pasta cooking in a pan", caption: "Fresh pasta", href: "https://www.instagram.com/p/Df1Exq9Fh_4/" },
      { src: "/images/post-7.jpg", width: 720, height: 1280, alt: "Homemade biryani with meat and spices", caption: "Homemade biryani", href: "https://www.instagram.com/p/Df0wwlMOadd/" },
      { src: "/images/post-8.jpg", width: 1248, height: 1664, alt: "Creamy pasta with garlic bread on a plate", caption: "Creamy pasta", href: "https://www.instagram.com/p/De8mkn2uIU4/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "_ghar_made",
    embeds: ["https://www.instagram.com/p/Dg1k7VrOK5a/", "https://www.instagram.com/p/DgW5GrqFoe_/", "https://www.instagram.com/p/Df0wwlMOadd/"],
  },

  order: {
    label: "Order",
    title: "Order from Ghar made",
    intro: "DM to order, or call 647-868-7692. Please place your orders at least 2 to 3 days in advance.",
    headerCtaLabel: "Order",
    dmMessage: "Hi Ghar made! I would like to place an order.\nDishes:\nQuantity:\nDate needed:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/_ghar_made" },
      { label: "Call 647-868-7692", href: "tel:+16478687692" },
    ],
    note: "Toronto. Orders at least 2 to 3 days in advance.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I order?", a: "DM to order, or call 647-868-7692." },
    { q: "How far ahead should I order?", a: "Please place your orders at least 2 to 3 days in advance." },
    { q: "What do you make?", a: "Desi favourites like biryani, pulao, karahi and qeema, pasta and Italian dishes, and cakes and desserts." },
    { q: "Where are you located?", a: "Toronto." },
  ],

  contact: {
    title: "Contact",
    area: "Toronto, ON",
    phone: "647-868-7692",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/_ghar_made/" },
    ],
  },

  seo: {
    title: "Ghar made | Home kitchen in Toronto",
    description: "Desi favourites, pasta and Italian dishes, cakes and desserts made fresh in a Toronto home kitchen. DM to order at least 2 to 3 days in advance.",
    keywords: ["Ghar made", "home kitchen Toronto", "homemade biryani Toronto", "lasagna Toronto", "milk cake Toronto"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
