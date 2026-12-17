import React from "react";

import type { Metadata } from "next";

import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: `Terms of Service — ${siteConfig.name}`,
  description: `The terms for using ${siteConfig.name}: personal use, respect copyright, public content only.`,
  alternates: { canonical: "/terms" },
};

const sections = [
  {
    heading: "What this tool is",
    body: "SHUVO Insta Downloader is a free tool by Shuvo Ahmed for downloading public Instagram reels, videos and photos to your own device. It is not affiliated with Instagram or Meta.",
  },
  {
    heading: "Personal use only",
    body: "Use downloads for your own personal use. Only download content you own, have permission to use, or that falls under fair use in your country. Respect the copyright of the people who made the content.",
  },
  {
    heading: "Public content only",
    body: "The tool only works with public posts. Do not use it to try to access private accounts or content you are not allowed to see.",
  },
  {
    heading: "No guarantee",
    body: "The service is provided as it is, free of charge. Instagram can change how its media is served at any time, so a download that works today may stop working tomorrow. We do not promise the tool will always be available or error-free.",
  },
  {
    heading: "Your responsibility",
    body: "You are responsible for how you use the files you download. If a rights holder asks you to delete or stop sharing a file, do so.",
  },
  {
    heading: "Contact",
    body: "Questions about these terms? Email support@satools.xyz or message the developer, Shuvo Ahmed, on Telegram.",
  },
];

export default function TermsPage() {
  return (
    <section data-sa-reveal className="w-full py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto w-full max-w-3xl rounded-[14px] border-2 border-[#F3E7D3] bg-white p-6 sm:p-8 dark:border-white/10 dark:bg-white/5">
          <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">
            Terms of Service
          </h1>
          <p className="text-muted-foreground mt-2 text-sm">
            {siteConfig.name}, by Shuvo Ahmed.
          </p>
          {sections.map((section) => (
            <div key={section.heading} className="mt-6">
              <h2 className="text-xl font-bold">{section.heading}</h2>
              <p className="text-muted-foreground mt-1">{section.body}</p>
            </div>
          ))}
          <p className="mt-8">
            <a
              href={siteConfig.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="font-label font-bold text-[#FF2E7E] hover:underline"
            >
              Telegram @shuvon1ss
            </a>{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-label font-bold text-[#FF2E7E] hover:underline"
            >
              {siteConfig.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
