import { blogPath, blogPosts } from "./blog";
import {
  capabilityNav,
  industryNav,
  qualityNav,
  resourcesNav,
  site,
} from "./site";
import { absoluteUrl, canonicalPath } from "./seo";

export const ORGANIZATION_ID = `${site.url}/#organization`;
export const WEBSITE_ID = `${site.url}/#website`;

type Faq = { question: string; answer: string };

const breadcrumbNameByPath: Record<string, string> = {
  "/": "Home",
  "/about": "About",
  "/contact": "Contact",
  "/rfq": "Request a Quote",
  "/facility": "Manufacturing Facility",
  "/capabilities": "Capabilities",
  "/industries": "Industries",
  "/quality": "Quality",
  "/resources": "Resources",
  "/blog": "Blog",
  ...Object.fromEntries(blogPosts.map((post) => [blogPath(post.slug), post.title])),
  ...Object.fromEntries(capabilityNav.map((item) => [item.href, item.label])),
  ...Object.fromEntries(industryNav.map((item) => [item.href, item.label])),
  ...Object.fromEntries(qualityNav.map((item) => [item.href, item.label])),
  ...Object.fromEntries(
    resourcesNav
      .filter((item) => item.href.startsWith("/resources/"))
      .map((item) => [item.href, item.label]),
  ),
};

function postalAddress(
  street: string,
  locality: string,
  region: string,
  postalCode: string,
  country: string,
) {
  return {
    "@type": "PostalAddress" as const,
    streetAddress: street,
    addressLocality: locality,
    addressRegion: region,
    postalCode,
    addressCountry: country,
  };
}

export function organizationNode() {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: site.name,
    url: site.url,
    description: site.description,
    email: site.email,
    telephone: site.phone,
    logo: absoluteUrl("/assets/vezewire_logo.svg"),
    image: absoluteUrl("/assets/hero-harness-Ced01Pw6.jpg"),
    address: postalAddress(
      site.address.street,
      site.address.city,
      site.address.region,
      site.address.postal,
      "US",
    ),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.phone,
      email: site.email,
      contactType: "sales",
      areaServed: "US",
    },
    sameAs: [site.social.linkedin, site.social.facebook, site.social.x],
    knowsAbout: capabilityNav.map((item) => item.label),
  };
}

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${site.url}/`,
    name: site.name,
    description: site.description,
    inLanguage: "en",
    publisher: { "@id": ORGANIZATION_ID },
  };
}

export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationNode(), websiteNode()],
  };
}

function breadcrumbList(path: string) {
  const normalized = canonicalPath(path);
  if (normalized === "/") return null;

  const segments = normalized.split("/").filter(Boolean);
  const items: { name: string; path: string }[] = [{ name: "Home", path: "/" }];
  let acc = "";
  for (const segment of segments) {
    acc += `/${segment}`;
    items.push({
      name: breadcrumbNameByPath[acc] ?? segment,
      path: acc,
    });
  }

  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(normalized)}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

function serviceNode(path: string, url: string) {
  const capability = capabilityNav.find((item) => item.href === path);
  if (!capability) return null;

  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: capability.label,
    url,
    provider: { "@id": ORGANIZATION_ID },
  };
}

function blogPostingNode(path: string, url: string) {
  const post = blogPosts.find((item) => blogPath(item.slug) === path);
  if (!post) return null;

  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.description,
    datePublished: post.dateIso,
    dateModified: post.dateIso,
    inLanguage: "en",
    url,
    author: { "@id": ORGANIZATION_ID },
    publisher: { "@id": ORGANIZATION_ID },
    mainEntityOfPage: { "@id": `${url}#webpage` },
    image: absoluteUrl("/assets/hero-harness-Ced01Pw6.jpg"),
  };
}

function faqPageNode(faqs: Faq[], url: string) {
  if (faqs.length === 0) return null;

  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function pageGraph(path: string, faqs?: Faq[]) {
  const normalized = canonicalPath(path);
  const url = absoluteUrl(normalized);
  const name =
    normalized === "/" ? site.name : (breadcrumbNameByPath[normalized] ?? site.name);

  const webPage: Record<string, unknown> = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
    inLanguage: "en",
  };

  if (normalized === "/") {
    webPage.description = site.description;
  }

  const nodes: object[] = [webPage];

  const crumbs = breadcrumbList(normalized);
  if (crumbs) nodes.push(crumbs);

  const service = serviceNode(normalized, url);
  const article = blogPostingNode(normalized, url);
  const faqNode = faqs?.length ? faqPageNode(faqs, url) : null;
  const mainEntity: object[] = [];

  if (service) {
    nodes.push(service);
    mainEntity.push({ "@id": `${url}#service` });
  }
  if (article) {
    nodes.push(article);
    mainEntity.push({ "@id": `${url}#article` });
  }
  if (faqNode) {
    nodes.push(faqNode);
    mainEntity.push({ "@id": `${url}#faq` });
  }
  if (mainEntity.length === 1) webPage.mainEntity = mainEntity[0];
  if (mainEntity.length > 1) webPage.mainEntity = mainEntity;

  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}
