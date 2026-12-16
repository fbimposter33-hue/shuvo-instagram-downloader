import React from "react";

import { useTranslations } from "next-intl";

import { homeSections } from "@/lib/constants";

const cardKeys = ["free", "noRegistration", "fast", "hdQuality"] as const;

export function Features() {
  const t = useTranslations("pages.home.features");

  return (
    <section data-sa-reveal
      id={homeSections.features}
      className="w-full scroll-mt-12 py-12 md:py-24 lg:py-16"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-3">
            <div className="sa-badge-pop inline-block -rotate-1 rounded-full border-2 border-[#2E1B33] bg-[#FFB020] px-4 py-1 font-label text-[13px] font-bold tracking-wide text-[#2E1B33] uppercase dark:border-[#FBF8F1]">
              {t("badge")}
            </div>
            <h2 className="sa-title text-4xl font-extrabold tracking-tight md:text-5xl">
              {t("title")}
            </h2>
            <p className="text-muted-foreground mx-auto max-w-[700px] md:text-xl">
              {t("description")}
            </p>
          </div>

          <div data-sa-stagger="left" className="mt-8 grid w-full max-w-3xl rounded-[14px] lg:max-w-5xl lg:grid-cols-2 border-2 border-[#F3E7D3] bg-white text-left dark:border-white/10 dark:bg-white/5">
            {cardKeys.map((key, index) => (
              <div
                key={key}
                className={
                  "flex flex-col gap-1 p-5 sm:flex-row sm:items-baseline sm:gap-6 sm:p-6 lg:flex-col lg:items-start lg:gap-2 lg:p-7" +
                  (index > 0
                    ? " border-t-2 border-[#F3E7D3] dark:border-white/10"
                    : "") +
                  (index === 1 ? " lg:border-t-0" : "") +
                  (index % 2 === 1
                    ? " lg:border-l-2 lg:border-[#F3E7D3] dark:lg:border-white/10"
                    : "")
                }
              >
                <h3 className="shrink-0 text-lg font-bold sm:w-48 sm:text-xl">
                  {t(`cards.${key}.title`)}
                </h3>
                <p className="text-muted-foreground text-sm sm:text-base">
                  {t(`cards.${key}.description`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
