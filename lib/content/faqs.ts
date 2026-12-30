import { siteConfig } from "@/config/site";

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

const hours = siteConfig.hours
  .map((row) => `${row.label} ${row.value}`)
  .join(", ");

export const contactFaqs: FaqItem[] = [
  {
    id: "hours",
    question: `What are ${siteConfig.name}’s opening hours?`,
    answer: `We are open ${hours}. Holiday hours may vary — call ${siteConfig.phone} or WhatsApp us to confirm.`,
  },
  {
    id: "payment",
    question: "Do you accept cards and online payments?",
    answer:
      "Yes. We accept the payment methods shown at checkout. Cash on delivery may also be available depending on your area.",
  },
  {
    id: "discounts",
    question: "How do deals and discounts work?",
    answer:
      "Featured deals appear under Popular Items and category listings. Discounted prices show the sale amount next to the original strikethrough price. Promo codes, when offered, can be applied at checkout.",
  },
  {
    id: "events",
    question: `Can ${siteConfig.name} handle large orders or group meals?`,
    answer: `Yes. For office orders, family gatherings, or larger group meals, WhatsApp ${siteConfig.phone} or email ${siteConfig.email} with your date, guest count, and menu preferences.`,
  },
  {
    id: "menu-style",
    question: `Is ${siteConfig.name} à la carte only, or do you offer a buffet?`,
    answer:
      "Our everyday menu is à la carte — order exactly what you want. If a seasonal buffet or special menu runs, we will announce it on Facebook and Instagram.",
  },
  {
    id: "reservations",
    question: "Do I need to call ahead for dine-in or pickup?",
    answer: `Walk-in and pickup orders are welcome during opening hours. For peak evenings or larger parties, call or WhatsApp ${siteConfig.phone} so we can prepare the order on time.`,
  },
];
