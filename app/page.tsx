import type { Metadata } from "next"
import LandingPage from "@/views/landing"

export const metadata: Metadata = {
  title: "AI-Powered Stock Predictions & Analysis | DORA",
  description:
    "Daily AI-powered stock predictions for S&P 100 companies using LightGBM ML models, SHAP explainability, and Gemini AI. Real-time market data, sentiment analysis, and technical indicators.",
  openGraph: {
    title: "DORA | AI-Powered Stock Predictions & Analysis",
    description:
      "Daily AI-powered stock predictions for S&P 100 companies using LightGBM ML models, SHAP explainability, and Gemini AI.",
    url: "http://localhost:3000",
    siteName: "DORA",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "DORA | AI-Powered Stock Predictions",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DORA | AI-Powered Stock Predictions & Analysis",
    description:
      "Daily AI-powered stock predictions for S&P 100 companies using LightGBM ML models, SHAP explainability, and Gemini AI.",
    images: ["/opengraph-image"],
  },
  alternates: {
    canonical: "http://localhost:3000",
  },
}

export default function Page() {
  return <LandingPage />
}
