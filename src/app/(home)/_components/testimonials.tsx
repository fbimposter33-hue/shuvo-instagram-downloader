import React from "react";

import { useTranslations } from "next-intl";

import { Send } from "lucide-react";

import { homeSections } from "@/lib/constants";
import { siteConfig } from "@/lib/site";
import { developerPhoto } from "@/components/developer-photo";
import { demoScreenshot } from "@/components/demo-screenshot";

/**
 * Developer section. This file used to hold invented stats
 * ("50K+ downloads, 100K+ users, 4.9/5"); the audit-fix replaced them
 * with the real developer, his photo and a real screenshot of the tool.
 * The filename stays because the GitHub connector cannot delete files.
 */
export function Developer() {
  const t = useTranslations("pages.home.developer");

  return (
    <section data-sa-reveal="wipe" id={homeSections.developer} className="w-full py-12 md:py-24 lg:py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto flex w-full max-w-4xl flex-col lg:max-w-5xl items-center gap-8 rounded-[14px] border-2 border-[#F3E7D3] bg-white p-6 sm:p-8 md:flex-row md:gap-10 dark:border-white/10 dark:bg-white/5">
          <div className="flex-1 text-center md:text-left">
            <div className="sa-badge-pop mb-3 inline-block -rotate-1 rounded-full border-2 border-[#2E1B33] bg-[#FFB020] px-4 py-1 font-label text-[13px] font-bold tracking-wide text-[#2E1B33] uppercase dark:border-[#FBF8F1]">
              {t("badge")}
            </div>
            <div className="flex flex-col items-center gap-4 md:flex-row">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={developerPhoto}
                alt="Shuvo Ahmed"
                width={96}
                height={96}
                className="sa-badge-pop h-24 w-24 shrink-0 rounded-[14px] border-2 border-[#2E1B33] object-cover dark:border-[#FBF8F1]"
              />
              <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
                {t("title")}
              </h2>
            </div>
            <p className="text-muted-foreground mt-4 md:text-lg">
              {t("description")}
            </p>
            <ul className="text-muted-foreground mt-4 space-y-1.5 text-sm md:text-base">
              <li>{t("facts.public")}</li>
              <li>{t("facts.carousel")}</li>
            </ul>
            <p className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm md:justify-start">
              {t("contact")}
              <a
                href={siteConfig.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="shadow-hard-sm inline-flex items-center gap-1.5 rounded-full border-2 border-[#2E1B33] bg-[#FF2E7E] px-3 py-1 font-label font-bold text-white transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:shadow-none dark:border-[#FBF8F1]"
              >
                <Send className="h-3.5 w-3.5" />
                @shuvon1ss
              </a>
            </p>
          </div>

          {demoScreenshot !== "" && (
            <figure className="shrink-0 text-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={demoScreenshot}
                alt={t("demoCaption")}
                width={220}
                className="w-[220px] rounded-[14px] border-2 border-[#2E1B33] dark:border-[#FBF8F1]"
              />
              <figcaption className="text-muted-foreground mt-2 text-xs">
                {t("demoCaption")}
              </figcaption>
            </figure>
          )}
        </div>
      </div>
    </section>
  );
}
