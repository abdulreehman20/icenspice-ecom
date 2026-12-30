import { siteAddress, siteConfig } from "@/config/site";

export type ContentBlock =
  | { type: "meta"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "list"; items: string[] };

export type LegalDocument = {
  title: string;
  blocks: ContentBlock[];
};

const contactLine = `${siteConfig.name}, ${siteAddress()}, phone ${siteConfig.phone}, email ${siteConfig.email}`;

export const privacyPolicy: LegalDocument = {
  title: "Privacy Policy",
  blocks: [
    {
      type: "meta",
      text: "Effective Date: December 30, 2026 · Last Updated: December 30, 2026",
    },
    {
      type: "paragraph",
      text: `Welcome to ${siteConfig.name}. Your privacy is important to us. This Privacy Policy explains how we collect, use, disclose, and protect your information when you visit our website, place an order online, or otherwise interact with us. By using our website, you consent to the practices described in this policy.`,
    },
    { type: "heading", level: 2, text: "1. Information We Collect" },
    {
      type: "paragraph",
      text: "We may collect the following types of information:",
    },
    { type: "heading", level: 3, text: "a. Personal Information" },
    {
      type: "paragraph",
      text: "When you interact with us, we may collect personal data such as:",
    },
    {
      type: "list",
      items: [
        "Name",
        "Email address",
        "Phone number",
        "Delivery address",
        "Order details",
        "Payment information (processed through secure third-party providers)",
      ],
    },
    { type: "heading", level: 3, text: "b. Non-Personal Information" },
    {
      type: "paragraph",
      text: "We may also collect non-personal information such as:",
    },
    {
      type: "list",
      items: [
        "Browser type and version",
        "Device type",
        "IP address",
        "Website usage data (pages visited, time spent, etc.)",
        "Cookies and tracking technologies",
      ],
    },
    { type: "heading", level: 2, text: "2. How We Use Your Information" },
    {
      type: "paragraph",
      text: "We use the information we collect to:",
    },
    {
      type: "list",
      items: [
        "Provide and improve our food and ordering services",
        "Process orders, pickup, and delivery",
        "Communicate with you (order confirmations, updates, customer support)",
        "Send promotional emails or SMS only if you have opted in",
        "Improve website functionality and user experience",
        "Comply with legal obligations",
      ],
    },
    { type: "heading", level: 2, text: "3. Sharing Your Information" },
    {
      type: "paragraph",
      text: "We do not sell or rent your personal information. However, we may share your data with trusted third parties for the following purposes:",
    },
    {
      type: "list",
      items: [
        "Payment processing (for example JazzCash, Easypaisa, or other gateways)",
        "Delivery services, if applicable",
        "Website hosting and analytics providers",
        "Legal compliance or law enforcement, if required",
      ],
    },
    {
      type: "paragraph",
      text: "All third-party partners are obligated to protect your data in accordance with this policy.",
    },
    { type: "heading", level: 2, text: "4. Cookies and Tracking Technologies" },
    {
      type: "paragraph",
      text: "We use cookies and similar technologies to understand user behavior, analyze website performance, customize content, and enable certain features (for example, remembering preferences). You may disable cookies in your browser settings, but this could affect certain functionalities on our site.",
    },
    { type: "heading", level: 2, text: "5. Data Security" },
    {
      type: "paragraph",
      text: "We implement appropriate security measures to protect your data from unauthorized access, alteration, disclosure, or destruction. These include SSL encryption, secure hosting environments, and regular website maintenance. However, no system is entirely foolproof. We encourage you to exercise caution when sharing personal data online.",
    },
    { type: "heading", level: 2, text: "6. Your Rights and Choices" },
    {
      type: "paragraph",
      text: `You have the right to access, update, or correct your personal information; withdraw consent for marketing communication; and request deletion of your data (subject to legal or operational obligations). To exercise any of these rights, please contact us at ${siteConfig.email}.`,
    },
    { type: "heading", level: 2, text: "7. Children’s Privacy" },
    {
      type: "paragraph",
      text: "Our website is not intended for children under the age of 13. We do not knowingly collect personal data from minors. If you believe your child has provided us with personal data, please contact us immediately.",
    },
    { type: "heading", level: 2, text: "8. External Links" },
    {
      type: "paragraph",
      text: "Our website may contain links to third-party websites, including Google Maps, Facebook, and Instagram. We are not responsible for their privacy practices. Please review their policies before sharing your information.",
    },
    { type: "heading", level: 2, text: "9. Changes to This Privacy Policy" },
    {
      type: "paragraph",
      text: "We may update this Privacy Policy from time to time. The latest version will always be posted on our website. Continued use of our services after changes means you accept the updated policy.",
    },
    { type: "heading", level: 2, text: "10. Contact Us" },
    {
      type: "paragraph",
      text: `If you have any questions about this Privacy Policy or how we handle your data, please contact ${contactLine}.`,
    },
  ],
};

export const termsConditions: LegalDocument = {
  title: "Terms & Conditions",
  blocks: [
    {
      type: "meta",
      text: `Website: icenspice.com · Last updated: December 30, 2026`,
    },
    {
      type: "paragraph",
      text: `Welcome to ${siteConfig.name}. By accessing or using our website, you agree to the following Terms and Conditions. Please read them carefully.`,
    },
    { type: "heading", level: 2, text: "1. General Information" },
    {
      type: "paragraph",
      text: `This website is owned and operated by ${siteConfig.name}, located at ${siteAddress()}. Throughout the site, the terms “we,” “us,” and “our” refer to ${siteConfig.name}.`,
    },
    { type: "heading", level: 2, text: "2. Use of Website" },
    {
      type: "paragraph",
      text: "You agree to use our website for lawful purposes only. You must not misuse our site by introducing malicious software or attempting unauthorized access.",
    },
    { type: "heading", level: 2, text: "3. Food Orders and Delivery" },
    {
      type: "paragraph",
      text: "Orders placed through our online ordering system are subject to confirmation and availability. We aim for timely delivery, but delays may occur due to traffic or operational constraints. Delivery is currently limited to selected areas within Karachi.",
    },
    { type: "heading", level: 2, text: "4. Pricing and Payment" },
    {
      type: "paragraph",
      text: "All prices are listed in PKR and may be subject to change without notice. We accept cash on delivery and the online payment methods listed on the checkout page. Prices may vary between dine-in and the online menu.",
    },
    { type: "heading", level: 2, text: "5. Cancellations & Refunds" },
    {
      type: "paragraph",
      text: `Orders can only be cancelled within 5 minutes of placement. Refunds are only processed for failed payments or incorrect deliveries, subject to verification. For refund assistance, email us at ${siteConfig.email} or call ${siteConfig.phone}.`,
    },
    { type: "heading", level: 2, text: "6. Intellectual Property" },
    {
      type: "paragraph",
      text: `All content on this website — including logos, text, images, and menus — is the property of ${siteConfig.name} and may not be copied or used without written permission.`,
    },
    { type: "heading", level: 2, text: "7. User-Generated Content" },
    {
      type: "paragraph",
      text: "Any reviews or comments submitted on our website or social media platforms may be used for marketing purposes. Offensive or misleading content will be removed.",
    },
    { type: "heading", level: 2, text: "8. Third-Party Links" },
    {
      type: "paragraph",
      text: `We may link to third-party services such as Google Maps, Facebook, Instagram, or food delivery apps. ${siteConfig.name} is not responsible for the content or practices of these websites.`,
    },
    { type: "heading", level: 2, text: "9. Privacy Policy" },
    {
      type: "paragraph",
      text: "Please refer to our Privacy Policy for details on how we collect and use information.",
    },
    { type: "heading", level: 2, text: "10. Changes to Terms" },
    {
      type: "paragraph",
      text: "We reserve the right to modify these Terms and Conditions at any time. Updated terms will be posted here with the date of revision.",
    },
    { type: "heading", level: 2, text: "11. Contact Information" },
    {
      type: "paragraph",
      text: `For questions or concerns about these Terms, please contact ${contactLine}.`,
    },
  ],
};
