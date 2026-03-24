import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://jsquare.vercel.app"),
  title: {
    default: "J Square | Student · Thinker · Builder",
    template: "%s | J Square",
  },
  description:
    "J Square — a curious student exploring science, technology, business and life deeply. Physics thinker, problem solver, builder.",
  keywords: [
    "J Square",
    "student portfolio",
    "physics",
    "technology",
    "AI",
    "problem solving",
    "builder",
    "thinker",
  ],
  authors: [{ name: "J Square" }],
  creator: "J Square",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://jsquare.vercel.app",
    title: "J Square | Student · Thinker · Builder",
    description:
      "I am exploring science, technology, business and life deeply.",
    siteName: "J Square",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "J Square Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "J Square | Student · Thinker · Builder",
    description:
      "I am exploring science, technology, business and life deeply.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "J Square",
              url: "https://jsquare.vercel.app",
              description:
                "A curious student exploring science, technology, business and life deeply.",
              knowsAbout: [
                "Physics",
                "Technology",
                "AI",
                "Programming",
                "Problem Solving",
              ],
              sameAs: [],
            }),
          }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
