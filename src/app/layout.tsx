import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NeuralFlow — AI Data Automation Platform",
  description:
    "Premium AI-powered workflow automation platform for modern enterprises.",
  keywords: [
    "AI",
    "Automation",
    "Machine Learning",
    "Workflow",
    "NeuralFlow",
  ],
  openGraph: {
    title: "NeuralFlow",
    description: "Automate Everything with AI",
    url: "https://neuralflow.ai",
    siteName: "NeuralFlow",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}