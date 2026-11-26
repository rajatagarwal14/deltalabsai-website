export const metadata = {
  title: "Dental AI Chatbot for Appointment Booking | Delta Labs AI",
  description:
    "A WhatsApp chatbot for independent dental clinics. Patients message, see open slots from each doctor's calendar, and book. Reminders before every visit.",
  keywords: [
    "dental ai chatbot",
    "dental ai software",
    "ai chatbot for dental clinic",
    "dental appointment reminder software",
    "dental WhatsApp booking",
    "dental clinic automation",
  ],
  alternates: {
    canonical: "https://deltalabsai.com/dental",
  },
  openGraph: {
    title: "Dental AI Chatbot for Appointment Booking | Delta Labs AI",
    description:
      "Patients book on WhatsApp and get a reminder before each visit. Built and run by Delta Labs AI for independent clinics.",
    url: "https://deltalabsai.com/dental",
    siteName: "Delta Labs AI",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://deltalabsai.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Delta Labs AI",
      },
    ],
  },
};

export default function DentalLayout({ children }) {
  return children;
}
