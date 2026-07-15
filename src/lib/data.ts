import rawData from "./extracted-data.json";
import { industryNav } from "./site";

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

const industryOrder = industryNav.map((item) => item.href.replace("/industries/", ""));

export const industries = (rawData.industries as Industry[]).sort(
  (a, b) => industryOrder.indexOf(a.slug) - industryOrder.indexOf(b.slug),
);

export function getCapability(slug: string) {
  return capabilities.find((c) => c.slug === slug);
}

export function getIndustry(slug: string) {
  return industries.find((i) => i.slug === slug);
}

export const capabilitySlugs = capabilities.map((c) => c.slug);
export const industrySlugs = industries.map((i) => i.slug);
