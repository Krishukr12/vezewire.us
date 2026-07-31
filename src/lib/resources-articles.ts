export type ResourceCategory =
  | "Manufacturing Processes"
  | "Quality Standards"
  | "Product Development"
  | "Cost Optimization"
  | "Engineering"
  | "Compliance"
  | "Industry Insights";

export type ResourceArticle = {
  slug: string;
  category: ResourceCategory;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  featured?: boolean;
};

export const resourceCategories: ResourceCategory[] = [
  "Manufacturing Processes",
  "Quality Standards",
  "Product Development",
  "Cost Optimization",
  "Engineering",
  "Compliance",
  "Industry Insights",
];

export const resourceArticles: ResourceArticle[] = [
  {
    slug: "choose-cable-assembly-manufacturer",
    category: "Manufacturing Processes",
    title:
      "How to Choose a Cable Assembly Manufacturer: Complete Guide for OEM Procurement Managers",
    excerpt:
      "Comprehensive guide covering quality standards, certifications, lead times, and evaluation criteria for selecting the right cable assembly partner.",
    date: "May 2, 2026",
    readTime: "11 min read",
  },
  {
    slug: "iso-quality-systems-cable-assembly",
    category: "Quality Standards",
    title: "ISO 13485 and ISO 9001 Quality Systems for Cable Assembly Manufacturing",
    excerpt:
      "How ISO 13485:2016 and ISO 9001:2015 certifications shape process control, traceability, and acceptance criteria for commercial and medical cable assemblies.",
    date: "April 25, 2026",
    readTime: "8 min read",
  },
  {
    slug: "prototype-cable-assembly-startups",
    category: "Product Development",
    title: "Prototype Cable Assembly for Startups: Fast Development Without Compromising Quality",
    excerpt:
      "Guide to rapid prototyping process, material options, and engineering support for hardware startups and R&D teams.",
    date: "April 22, 2026",
    readTime: "7 min read",
  },
  {
    slug: "low-volume-offshore-vs-domestic",
    category: "Cost Optimization",
    title:
      "Low Volume Cable Manufacturing: When to Use Offshore vs Domestic Production",
    excerpt:
      "Cost-benefit analysis of offshore manufacturing for low to medium volume cable assembly production runs.",
    date: "April 28, 2026",
    readTime: "9 min read",
  },
  {
    slug: "cable-assembly-quality-testing",
    category: "Quality Standards",
    title: "Cable Assembly Quality Standards: Testing Procedures and Validation Protocols",
    excerpt:
      "Overview of essential quality testing including 100% continuity testing, manual dimension and visual inspection, and custom validation procedures for critical applications.",
    date: "April 20, 2026",
    readTime: "10 min read",
  },
  {
    slug: "automotive-wire-harness-iatf",
    category: "Industry Insights",
    title: "Automotive Wire Harness Manufacturing: Meeting IATF 16949 Requirements",
    excerpt:
      "Technical requirements and quality management standards for automotive wire harness suppliers serving OEM and Tier 1 manufacturers.",
    date: "April 15, 2026",
    readTime: "8 min read",
  },
  {
    slug: "wire-gauge-selection",
    category: "Engineering",
    title:
      "Wire Gauge Selection for Cable Assemblies: Current Capacity and Voltage Drop Calculations",
    excerpt:
      "Engineering guide to proper wire gauge selection based on current requirements, voltage drop calculations, and temperature considerations.",
    date: "March 15, 2026",
    readTime: "8 min read",
    featured: true,
  },
  {
    slug: "medical-device-cable-compliance",
    category: "Compliance",
    title: "Medical Device Cable Assembly: FDA and ISO 13485 Compliance Requirements",
    excerpt:
      "Regulatory requirements for medical device cable assemblies including biocompatibility, sterilization compatibility, and quality management.",
    date: "April 5, 2026",
    readTime: "9 min read",
  },
  {
    slug: "overmolding-cable-assemblies",
    category: "Manufacturing Processes",
    title: "Overmolding for Cable Assemblies: Benefits, Materials, and Design Considerations",
    excerpt:
      "Comprehensive overview of overmolding processes, material selection, and design optimization for enhanced cable assembly durability.",
    date: "March 28, 2026",
    readTime: "7 min read",
  },
  {
    slug: "offshore-manufacturing-risk-mitigation",
    category: "Cost Optimization",
    title:
      "Offshore Cable Assembly Manufacturing: Benefits and Risk Mitigation Strategies",
    excerpt:
      "Strategic advantages of offshore manufacturing and best practices for quality control, communication, and supply chain management.",
    date: "March 20, 2026",
    readTime: "10 min read",
    featured: true,
  },
  {
    slug: "ev-high-voltage-cable-assembly",
    category: "Industry Insights",
    title: "EV Cable Assembly: High-Voltage, High-Current Solutions for Electric Vehicles",
    excerpt:
      "Specialized cable assembly requirements for EV battery systems, charging infrastructure, and power distribution in electric vehicles.",
    date: "March 10, 2026",
    readTime: "9 min read",
    featured: true,
  },
];

export const popularTopics = [
  {
    title: "Quality Standards",
    description: "ISO 13485:2016, ISO 9001:2015, and industry certifications",
    count: 15,
    category: "Quality Standards" as ResourceCategory,
  },
  {
    title: "Design Guidelines",
    description: "Cable assembly design optimization and DFM",
    count: 12,
    category: "Engineering" as ResourceCategory,
  },
  {
    title: "Testing Procedures",
    description: "Continuity testing, manual dimension and visual inspection",
    count: 10,
    category: "Quality Standards" as ResourceCategory,
  },
  {
    title: "Industry Applications",
    description: "Automotive, medical, aerospace, and industrial",
    count: 18,
    category: "Industry Insights" as ResourceCategory,
  },
];
