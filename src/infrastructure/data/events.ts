import { imageSlot } from "@/core/domain/entities/image";
import type { EventItem } from "@/core/domain/entities/event";

export const events: EventItem[] = [
  {
    slug: "festive-season-at-haz",
    title: "Celebrate the festive season at HAZ",
    category: "festive",
    categoryLabel: "Festive",
    recurring: false,
    image: imageSlot("HAZ festive season", "/images/haz-festive-table.webp"),
    bannerImage: imageSlot("Christmas celebrations at HAZ", "/images/haz-home-christmas.webp"),
    detailImage: imageSlot("HAZ festive season dining", "/images/haz-festive-table.webp"),
    summary: "Celebrate the magic of Christmas at HAZ, where festive traditions meet the rich flavours of the Mediterranean.",
    body: [
      "Celebrate the magic of Christmas at HAZ, where festive traditions meet the rich flavours of the Mediterranean.",
      "Whether you're planning a festive lunch with colleagues, a Christmas dinner with friends or a memorable group celebration, our specially curated Christmas menus offer something for everyone.",
      "Gather around the table, share exceptional food and enjoy the warmth of the season with your favourite people.",
      "Make this Christmas one to remember at HAZ.",
    ],
    dates: [],
  },
  {
    slug: "set-lunch-menu",
    title: "Set Lunch Menu",
    category: "menus",
    categoryLabel: "Menus",
    recurring: false,
    image: imageSlot("HAZ lunch menu", "/images/haz-set-lunch-spread.webp"),
    bannerImage: imageSlot("Dining at HAZ", "/images/haz-whats-on-hero.webp"),
    detailImage: imageSlot("HAZ set lunch selection", "/images/haz-set-lunch-spread.webp"),
    summary: "Great food, good company and unforgettable moments, all brought together at HAZ.",
    body: [
      "Great food, good company and unforgettable moments, all brought together at HAZ.",
      "Whether you're planning a business lunch, catching up with friends or gathering for a special occasion, our thoughtfully curated set menus bring the vibrant flavours of the Mediterranean to your table.",
      "Enjoy our 2-Course Selection, featuring starters such as Hummus, Red Lentil Soup and Tabule, followed by comforting favourites including Chicken Tagine, Lamb Kofte and Vegetarian Moussaka.",
      "For something a little more indulgent, discover our Chef's Selection. Begin with a generous selection of Mediterranean starters to share, followed by your choice of signature mains, from tender Lamb Shish and Mixed Grill to Grilled Salmon and slow-cooked Lamb Shank. Finish with a delicious dessert.",
      "From casual catch-ups to memorable celebrations, there's always a reason to gather around the table at HAZ.",
      "Make your next get-together something special.",
    ],
    dates: [],
  },
];
