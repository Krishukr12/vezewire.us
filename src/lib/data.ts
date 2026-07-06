import rawData from "./extracted-data.json";

export type Spec = { label: string; value: string };

export type Capability = {
  slug: string;
  name: string;
  short: string;
  title: string;
  description: string;
  hero: string;
  bullets: string[];
  overview: string;
  applications: string[];
  process: string[];
  testing: string[];
  specs: Spec[];
};

export type Industry = {
  slug: string;
  name: string;
  short: string;
  title: string;
  description: string;
  hero: string;
  challenges: string[];
  highlights: string[];
  specs: Spec[];
  applications: string[];
};

export const capabilities = rawData.capabilities as Capability[];
export const industries = rawData.industries as Industry[];

export function getCapability(slug: string) {
  return capabilities.find((c) => c.slug === slug);
}

export function getIndustry(slug: string) {
  return industries.find((i) => i.slug === slug);
}

export const capabilitySlugs = capabilities.map((c) => c.slug);
export const industrySlugs = industries.map((i) => i.slug);
