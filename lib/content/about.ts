import { siteAddress, siteConfig } from "@/config/site";

export type AboutSection = {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

export const aboutIntro = `Welcome to ${siteConfig.name} — a North Nazimabad kitchen for burgers, pizza, rolls, Chinese, and late-night cravings.`;

export const aboutSections: AboutSection[] = [
  {
    id: "welcome",
    title: "Where flavor meets the neighborhood",
    paragraphs: [
      `${siteConfig.name} is located at ${siteAddress()}. We cook for diners who want a reliable plate, a quick pickup, or a delivery that still arrives hot. The kitchen covers everyday favorites and the dishes people come back for after midnight.`,
    ],
  },
  {
    id: "concept",
    title: "Our concept",
    paragraphs: [
      `At ${siteConfig.name}, the menu is built around food people actually order: crispy starters, stacked burgers, pizza, sandwiches, rolls, pasta, wok-fried rice and noodles, steaks, fries, and sauces. Whether you are eating with family, grabbing a late meal, or ordering for a group, the goal is the same — consistent taste and straightforward service.`,
    ],
  },
  {
    id: "journey",
    title: "A culinary journey",
    paragraphs: [
      "Our menu brings together fast-food favorites and Chinese comfort dishes, featuring:",
    ],
    bullets: [
      "Crispy starters and chef specials",
      "Burgers, pizza, and sandwiches built for sharing",
      "Pastas, noodles, and wok-fried rice",
      "Steaks, fries, rolls, and add-on sauces",
      "Deals and late-night combos",
    ],
  },
  {
    id: "experience",
    title: `The ${siteConfig.name} experience`,
    paragraphs: [
      "Order online, call, or message us on WhatsApp. Pickup and delivery are set up so you can choose what fits the night. If you are dining in or collecting a larger order, call ahead and we will help with timing.",
    ],
  },
  {
    id: "location",
    title: "Our location",
    paragraphs: [
      `${siteConfig.name} is at ${siteAddress()}. Use the map on our contact page for directions, or reach us at ${siteConfig.phone} and ${siteConfig.email}.`,
    ],
  },
  {
    id: "promise",
    title: "Our promise",
    paragraphs: [
      `At ${siteConfig.name}, quality means food that arrives as ordered: fresh, hot, and true to the menu. We look forward to cooking for you in North Nazimabad.`,
    ],
  },
];
