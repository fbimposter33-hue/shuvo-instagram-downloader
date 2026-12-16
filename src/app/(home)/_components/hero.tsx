import React from "react";

import { useTranslations } from "next-intl";

import { ArrowDown } from "lucide-react";

import { homeLinks, homeSections } from "@/lib/constants";
import { InstagramForm } from "@/components/instagram-form";

export function Hero() {
  const t = useTranslations("pages.home.hero");
  const tSite = useTranslations("pages.home");

  // "Instagram" is a brand name and appears verbatim in every locale's
  // hero title, so it is safe to split on it for the gradient treatment.
  // This headline is the one place gradient text is used on the page.
  const title = t("title");
  const brand = "Instagram";
  const [titleBefore, titleAfter] = title.includes(brand)
    ? title.split(brand)
    : [title, ""];

  return (
    <section
      id={homeSections.hero}
      className="relative w-full scroll-mt-16 overflow-hidden py-14 md:py-24 lg:py-28"
    >
      <div className="relative container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center space-y-5 text-center">
          <div
            className="animate-fade-up inline-block -rotate-2 rounded-full border-2 border-[#2E1B33] bg-[#FFB020] px-4 py-1.5 dark:border-[#FBF8F1]"
            style={{ animationDelay: "0ms" }}
          >
            <span className="font-label text-xs font-bold tracking-[0.18em] text-[#2E1B33] uppercase">
              {tSite("title")}
            </span>
          </div>

          <div
            className="animate-fade-up max-w-4xl space-y-4 text-balance"
            style={{ animationDelay: "80ms" }}
          >
            <h1 className="text-[clamp(2.75rem,7vw,4.375rem)] leading-[1.05] font-extrabold tracking-tight">
              {titleBefore}
              {titleAfter !== "" || title.includes(brand) ? (
                <span className="bg-gradient-to-r from-[#FF2E7E] to-[#FF9A3D] bg-clip-text text-transparent">
                  {brand}
                </span>
              ) : null}
              {titleAfter}
            </h1>
            <p className="text-ink-variant mx-auto max-w-[700px] text-lg md:text-xl dark:text-[#D9C8F5]">
              {t("description")}
            </p>
          </div>

          <div
            className="animate-fade-up flex w-full justify-center"
            style={{ animationDelay: "160ms" }}
          >
            <InstagramForm className="max-w-2xl" />
          </div>

          <div className="animate-fade-up mt-4" style={{ animationDelay: "240ms" }}>
            <a
              href={homeLinks.howItWorks}
              className="group flex flex-col items-center gap-2"
            >
              <span className="font-label text-muted-foreground text-sm font-semibold group-hover:underline">
                {t("learnMore")}
              </span>
              <span className="sa-bob flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#2E1B33] bg-[#FF2E7E] transition-all duration-200 group-hover:-translate-y-0.5 dark:border-[#FBF8F1]">
                <ArrowDown className="h-5 w-5 text-white" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
