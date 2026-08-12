export const SITE = {
  name: "AURIX",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.aurix.ma",
  email: "aurixdataprotection@gmail.com",
  whatsappNumber: "212680573102",
  whatsappDisplay: "+212 680573102",
  location: "Morocco",
  linkedinUrl: "https://www.linkedin.com/",
  instagramUrl: "https://www.instagram.com/aurix.ma/",
  // Placeholder — set to a number once the owner defines a starting price.
  priceFromMAD: null as number | null,
} as const;

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
