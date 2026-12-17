import { Metadata } from "next";

export const siteConfig = {
  name: "SHUVO Insta Downloader",
  domain: "insta.satools.xyz",
  shortName: "SHUVO Insta",
  creator: "Shuvo Ahmed",
  description:
    "Download Instagram reels, videos and photos — fast, free, and no login required. Just paste the URL and download. By Shuvo Ahmed.",
  ogDescription:
    "Download Instagram reels, videos and photos — fast, free, and no login required. Just paste the URL and download.",
  url: "https://insta.satools.xyz",
  telegram: "https://t.me/shuvon1ss",
  email: "support@satools.xyz",
};

export const siteMetadata: Metadata = {
  // Absolute base so the generated /opengraph-image URL is absolute —
  // WhatsApp and other messengers ignore relative og:image URLs.
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: "/",
  },
  title: siteConfig.name,
  description: siteConfig.description,
  creator: siteConfig.creator,
  authors: [{ name: "Shuvo Ahmed", url: siteConfig.telegram }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: siteConfig.name,
    description: siteConfig.ogDescription,
    url: siteConfig.url,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.ogDescription,
    creator: siteConfig.creator,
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
  icons: {
    icon: "/favicon.ico",
  },
  manifest: "/web.manifest.json",
};
