// Company and contact details. The single source for these: components never
// hard-code a phone number, the email address or the WhatsApp link.

export const site = {
  name: "B.P. Engineers",
  tagline: "Strength · Precision · Reliability",
  domain: "bpfoundry.in",
  canonicalUrl: "https://www.bpfoundry.in",
  address: { street: "Mubarikpur, Ramgarh Road", region: "Punjab, India" },
  /** The address in parts, for structured data. */
  postalAddress: { street: "Ramgarh Road", locality: "Mubarikpur", region: "Punjab", country: "IN" },
  foundingYear: "1990",
  /** Files in public/: the square logo, and the picture shown when a page is shared. */
  logo: { path: "/logo.png", width: 512, height: 512 },
  shareImage: {
    path: "/og-image.png",
    width: 1200,
    height: 630,
    alt: "B.P. Engineers: foundry equipment, made to endure",
  },
  phones: [
    { label: "+91 98780 42569", href: "tel:+919878042569" },
    { label: "+91 98159 53331", href: "tel:+919815953331" },
    { label: "+91 62800 05358", href: "tel:+916280005358" },
  ],
  email: { label: "bpengineerschd@yahoo.com", href: "mailto:bpengineerschd@yahoo.com" },
  whatsapp: { label: "+91 98780 42569", href: "https://wa.me/919878042569" },
  mapsUrl: "https://maps.google.com/?q=Mubarikpur,Ramgarh+Road,Punjab,India",
  /** Gelasio and Arimo for every page; Archivo Black for the product pages. */
  fontsUrl:
    "https://fonts.googleapis.com/css2?family=Archivo+Black&family=Arimo:wght@400;700&family=Gelasio:ital@0;1&display=swap",
  analyticsId: "G-PELCQTYKBD",
} as const;
