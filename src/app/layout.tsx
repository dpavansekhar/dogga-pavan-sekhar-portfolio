import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "Dogga Pavan Sekhar | AI & ML Engineer",
  description:
    "AI & ML engineer and B.Tech CSE (AI & ML) graduate from Manav Rachna University. Explore projects in deep learning, NLP, computer vision, and medical imaging.",
  keywords: [
    "AI & ML Engineer",
    "Machine Learning",
    "Python Developer",
    "Deep Learning",
    "NLP",
    "Computer Vision",
    "Generative AI",
    "LLM",
    "Dogga Pavan Sekhar",
  ],
  authors: [{ name: "Dogga Pavan Sekhar" }],
  creator: "Dogga Pavan Sekhar",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://dogga-pavan-sekhar.vercel.app",
    title: "Dogga Pavan Sekhar | AI & ML Engineer",
    description:
      "AI & ML engineer and graduate building projects in Deep Learning, NLP, Computer Vision, and Generative AI.",
    siteName: "Pavan Sekhar Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dogga Pavan Sekhar | AI & ML Engineer",
    description: "AI & ML graduate building intelligent systems.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-foreground antialiased">
        {children}
        <Toaster
          theme="dark"
          position="bottom-right"
          toastOptions={{
            style: {
              background: "rgba(15, 15, 20, 0.9)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "white",
            },
          }}
        />
      </body>
    </html>
  );
}
