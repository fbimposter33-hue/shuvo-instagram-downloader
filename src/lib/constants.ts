export const homeSections = {
  hero: "hero",
  features: "features",
  howItWorks: "how-it-works",
  developer: "developer",
  moreDownloaders: "more-downloaders",
  frequentlyAsked: "faq",
} as const;

export const homeLinks = {
  hero: "#" + homeSections.hero,
  features: "#" + homeSections.features,
  howItWorks: "#" + homeSections.howItWorks,
  developer: "#" + homeSections.developer,
  moreDownloaders: "#" + homeSections.moreDownloaders,
  frequentlyAsked: "#" + homeSections.frequentlyAsked,
} as const;
