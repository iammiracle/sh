export const navigation = [
  {
    name: "About",
    href: "/about",
    description: "Learn more about us",
  },
  {
    name: "Features",
    href: "#features",
    description: "See what we offer and more",
  },
  {
    name: "Pricing",
    href: "/pricing",
    description: "See our pricing and plans",
  },
  {
    name: "Resources",
    description: "See our resources and articles",
    dropdown: [
      {
        icon: "store" as const,
        title: "Store",
        link: "#store",
        description: "Start selling online.",
      },
      {
        icon: "payment" as const,
        title: "Payment Link",
        link: "#payment",
        description: " Accept payment without writing code.",
      },
      {
        icon: "invoice" as const,
        title: "Invoices",
        link: "#invoices",
        description: "Create professional invoices.",
      },
    ],
  },
  {
    name: "Contact",
    href: "/#contact",
    description: "Reach out to us for any questions",
  },
];

export const countries = [
  { countryName: "Cameroon", image: "cm" },
  { countryName: "Egypt", image: "egypt" },
  { countryName: "Ghana", image: "gh" },
  { countryName: "Ivory Coast", image: "ci" },
  { countryName: "Kenya", image: "ke" },
  { countryName: "Malawi", image: "" },
  { countryName: "Mauritius", image: "" },
  { countryName: "Nigeria", image: "" },
  { countryName: "Rest of Europe", image: "eu" },
  { countryName: "Rwanda", image: "" },
  { countryName: "Senegal", image: "" },
  { countryName: "South Africa", image: "sa" },
  { countryName: "Tanzania", image: "" },
  { countryName: "Uganda", image: "" },
  { countryName: "United Kingdom", image: "gb" },
  { countryName: "United States", image: "us" },
  { countryName: "Zambia", image: "" },
];

export const heroFLoat = [
  {
    tag: "improvement",
    color: "text-violet-500",
    bg: "bg-violet-200",
    imgBg: "violet",
    comment: "Just helpful for me, and I like it!",
    position: "top-0 origin-top-left rotate-6",
    imagePosition: "left",
    itemImage:
      `${process.env.NEXT_PUBLIC_ASSETS_URL}/shopping-online_8ej_OI22c_.jpg`,
  },
  {
    tag: "perfect",
    color: "text-green-500",
    bg: "bg-green-200",
    imgBbg: "green",
    comment: "Very helpful for me to manage my data",
    position: "right-0 origin-bottom -rotate-6",
    imagePosition: "center",
    itemImage:
      `${process.env.NEXT_PUBLIC_ASSETS_URL}/selling-in-store_1FDKlwLNY.jpg`,
  },
  {
    tag: "cool app",
    color: "text-red-500",
    bg: "bg-red-200",
    imgBg: "red",
    comment: "Its an amazing app for company to managing",
    position: "bottom-0 origin-bottom -rotate-6",
    imagePosition: "center",
    itemImage:
      `${process.env.NEXT_PUBLIC_ASSETS_URL}/live-commerce_vtdb6ivjX.jpg`,
  },
  {
    tag: "awesome",
    color: "text-amber-500",
    bg: "bg-amber-200",
    imgBg: "amber",
    comment: "I think its good app for manage!",
    position: "bottom-0 right-0 origin-bottom rotate-6",
    imagePosition: "right",
    itemImage: `${process.env.NEXT_PUBLIC_ASSETS_URL}/delivery_9toa9psYh.jpg`,
  },
];

export type THeroItem = {
  tag?: string;
  comment?: string;
  color?: string;
  bg?: string;
  imgBg?: string;
  classNames?: string;
  itemImage?: string;
};

export const footerSupport = [
  {
    title: "Help Center",
    icon: "support" as const,
    description:
      "Find answers in a flash with your dedicated resource for articles and videos from our Support team.",
    actionText: "Get Help",
  },
  {
    title: "Our Community",
    icon: "community" as const,
    description:
      "Connect with a community of brands, partners, and fellow merchants who understand SellHustle.",
    actionText: "Connect",
  },
];
