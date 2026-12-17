import React from "react";

import type { Metadata } from "next";

import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: `Privacy Policy — ${siteConfig.name}`,
  description: `How ${siteConfig.name} handles your data: no account, no stored links, no tracking.`,
  alternates: { canonical: "/privacy" },
};

const sections = [
  {
    heading: "No account, no login",
    body: "You do not create an account and you never give us your name, email or password. There is nothing to sign up for.",
  },
  {
    heading: "The link you paste",
    body: "When you paste an Instagram link and press Download, that link is sent to an external API service that looks up the public media behind it, and the file is then delivered to your device through this site. We do not store the links you paste or the files you download on our server.",
  },
  {
    heading: "Cookies",
    body: "The site saves only your language and light/dark theme choices in cookies, so the page opens the way you left it. There are no advertising or analytics trackers on this site.",
  },
  {
    heading: "Public content only",
    body: "The tool works with public Instagram posts, reels and photos. It cannot access private accounts, and it never asks for your Instagram password.",
  },
  {
    heading: "Contact",
    body: "Questions about privacy? Email support@satools.xyz or message the developer, Shuvo Ahmed, on Telegram.",
  },
];

export default function PrivacyPage() {
  return (
    <section data-sa-reveal className="w-full py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto w-full max-w-3xl rounded-[14px] border-2 border-[#F3E7D3] bg-white p-6 sm:p-8 dark:border-white/10 dark:bg-white/5">
          <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">
            Privacy Policy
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
