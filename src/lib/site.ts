export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://tripleframe.my").replace(/\/$/, "");

export const site = {
  name: "Triple Frame",
  tagline: "Photographer & videographer in Kuala Lumpur",
  description:
    "Triple Frame is a freelance photographer and videographer in Kuala Lumpur and Selangor. Corporate events, birthdays, real estate, automotive, F&B, concerts and sports. Instant or 24-hour delivery.",
  whatsapp: "601169839067",
  phone: "+60 11-6983 9067",
  phoneE164: "+601169839067",
  instagram: "https://www.instagram.com/tripleframe.my/",
  instagramHandle: "@tripleframe.my",
  klAreas: ["Mont Kiara", "KLCC", "Bukit Bintang", "Bangsar", "Cheras", "Kepong", "Sri Hartamas", "Bangsar South", "TTDI", "Damansara Heights"],
  pjAreas: ["SS2", "Damansara Utama", "Bandar Utama", "Kelana Jaya", "Section 13", "Tropicana"],
};

/** WhatsApp deep link with a pre-filled enquiry. */
export function wa(topic = "a shoot") {
  const text = `Hi Triple Frame, I'd like to check your availability for ${topic}.\n\nDate:\nLocation:`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const abs = (path = "/") => `${SITE_URL}${path}`;
