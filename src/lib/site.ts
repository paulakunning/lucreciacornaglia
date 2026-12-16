const whatsappMessage =
  "Hola Lucrecia, vi tu página y quiero hacerte una consulta";

/** Contact details and URLs used across the site. */
export const site = {
  name: "Lucrecia Cornaglia",
  url: "https://lucreciacornaglia.vercel.app",
  instagramUrl: "https://www.instagram.com/lucreciacornaglia/",
  linkedinUrl: "https://www.linkedin.com/in/lucreciacornaglia/",
  whatsappUrl: `https://wa.me/5493512044111?text=${encodeURIComponent(whatsappMessage)}`,
} as const;
