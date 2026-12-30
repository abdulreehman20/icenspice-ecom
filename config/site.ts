export const siteConfig = {
  name: "IceNSpice",
  tagline: "Bold flavors from North Nazimabad",
  description:
    "IceNSpice is a casual restaurant in North Nazimabad, Karachi, serving Middle Eastern/Arabic platters, wraps, Chinese dishes, and fast food for dine-in, takeaway, and delivery.",
  phone: "03216638470",
  phoneHref: "tel:03216638470",
  whatsappHref: "https://wa.me/923216638470",
  email: "hello@iceNspice.com",
  emailHref: "mailto:hello@iceNspice.com",
  address: "Block A North Nazimabad Town, Karachi, 74600, Pakistan",
  city: "",
  website: "https://icenspice.com",
  hours: [{ label: "Daily", value: "11:30 AM - 1:30 AM" }],
  social: {
    instagram: "https://www.instagram.com/icenspicekarachi/",
    facebook: "https://www.facebook.com/iceNspicekarachi/",
  },
  maps: {
    openUrl:
      "https://www.google.com/maps/place/Ice+n+Spice/@24.9266423,67.030652,16.75z/data=!4m15!1m8!3m7!1s0x3eb33f91b95d92b5:0x6d12ccd2e8b5e83b!2sIce+n+Spice!8m2!3d24.9265199!4d67.0304389!10e9!16s%2Fg%2F1tgcksbd!3m5!1s0x3eb33f91b95d92b5:0x6d12ccd2e8b5e83b!8m2!3d24.9265199!4d67.0304389!16s%2Fg%2F1tgcksbd?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
    embedUrl:
      "https://maps.google.com/maps?q=Ice+n+Spice@24.9265199,67.0304389&z=17&output=embed",
  },
  menuPdf: "/my-menu.pdf",
  pageBackground: "/page_background.jpg",
} as const;

export type SiteConfig = typeof siteConfig;

export function siteAddress() {
  return siteConfig.city
    ? `${siteConfig.address}, ${siteConfig.city}`
    : siteConfig.address;
}
