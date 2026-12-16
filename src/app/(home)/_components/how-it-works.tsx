import React from "react";

import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";

import { Clipboard, Copy, Download } from "lucide-react";

import { homeLinks, homeSections } from "@/lib/constants";

const steps = [
  { key: "copy", Icon: Copy },
  { key: "paste", Icon: Clipboard },
  { key: "download", Icon: Download },
] as const;

export function HowItWorks() {
  const t = useTranslations("pages.home.howItWorks");

  return (
    <section data-sa-reveal
      id={homeSections.howItWorks}
      className="w-full scroll-mt-12 py-12 md:py-24 lg:py-16"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-8 text-center">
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

          <div data-sa-stagger="pop" className="mx-auto grid w-full max-w-4xl grid-cols-1 lg:max-w-5xl gap-4 text-left md:grid-cols-3 md:gap-6 md:text-center">
            {steps.map(({ key, Icon }, index) => (
              <div
                key={key}
                className="flex items-start gap-4 rounded-[14px] border-2 border-[#F3E7D3] bg-white p-5 md:flex-col md:items-center md:p-6 dark:border-white/10 dark:bg-white/5"
              >
                <div className="sa-badge-pop flex h-11 w-11 shrink-0 rotate-3 items-center justify-center rounded-xl border-2 border-[#2E1B33] bg-[#FF2E7E] text-xl font-extrabold text-white dark:border-[#FBF8F1]">
                  {index + 1}
                </div>
                <div>
                  <h3 className="mb-1 flex items-center gap-2 text-lg font-bold md:justify-center md:text-xl">
                    <Icon className="h-5 w-5 shrink-0 text-[#FF2E7E]" />
                    {t(`steps.${key}.title`)}
                  </h3>
                  <p className="text-muted-foreground text-sm md:text-base">
                    {t(`steps.${key}.description`)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <Button
              className="sa-shine shadow-hard h-12 rounded-full border-2 border-[#2E1B33] bg-[#FF2E7E] px-8 font-label text-base font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF2E7E] active:translate-y-0 active:shadow-none dark:border-[#FBF8F1]"
              asChild
            >
              <a href={homeLinks.hero}>{t("ctaButton")}</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
