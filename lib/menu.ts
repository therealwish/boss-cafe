export type MenuItem = {
  id: string;
  name: string;
  price: string;
  description: string;
  image: string;
};

export const menuItems: MenuItem[] = [
  {
    id: "farmhouse-breakfast",
    name: "Farmhouse Breakfast",
    price: "$12",
    description: "A hearty morning start with eggs, bacon, toast, and our signature cappuccino.",
    image: "/images/breakfast.jpg", // UPDATED
  },
  {
    id: "sirloin-steak",
    name: "Sirloin Steak",
    price: "$18",
    description: "Tender grilled sirloin served with fries and a side salad.",
    image: "/images/steak.jpg", // UPDATED
  },
  {
    id: "strawberry-daiquiri",
    name: "Strawberry Daiquiri",
    price: "$10",
    description: "Refreshing frozen strawberry cocktail, perfect for a warm Harare afternoon.",
    image: "/images/daiquiri.jpg", // UPDATED
  },
];