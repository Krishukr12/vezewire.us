export const site = {
  name: "VezeWire USA",
  tagline: "Precision cable assembly & wire harness manufacturing.",
  description:
    "Custom cable assemblies, wire harnesses, and electromechanical box-build solutions for U.S. OEMs across medical, EV, aerospace, robotics, industrial automation, automotive, agricultural equipment, and power panel systems. ISO 13485:2016 and ISO 9001:2015 certified.",
  phone: "+1 (279) 278-4126",
  phoneHref: "tel:+12792784126",
  email: "sales@vezewire.com",
  emailHref: "mailto:sales@vezewire.com",
  address: {
    label: "USA Office",
    street: "1780 Creekside Dr #1314",
    city: "Folsom",
    region: "CA",
    postal: "95630",
    country: "USA",
  },
  manufacturingFacility: {
    label: "India Office",
    company: "VezeWire Technologies Private Limited",
    description: "State-of-the-art production facility in Bengaluru",
    street: "22/5, 16th main, Patel Pilla Reddy Road, Hosur Rd, AECS Layout, Singasandra",
    city: "Bengaluru",
    region: "Karnataka",
    postal: "560068",
    country: "India",
    mapsHref: "https://maps.app.goo.gl/gkG6NAF435DoZBCQ9",
    phones: [
      { number: "+91 9880270087", href: "tel:+919880270087" },
      { number: "+91 9108045699", href: "tel:+919108045699" },
    ],
  },
  social: {
    linkedin:
      "https://www.linkedin.com/company/vezewire-technologies-private-limited/",
    facebook: "https://www.facebook.com/114129261179901",
    x: "https://www.x.com/vezewire",
  },
} as const;

export type NavItem = { label: string; href: string };

export const capabilityNav: NavItem[] = [
  { label: "Custom Cable Assembly", href: "/capabilities/custom-cable-assembly" },
  { label: "Wire Harness Assembly", href: "/capabilities/wire-harness-assembly" },
  { label: "Prototype Cable Assembly", href: "/capabilities/prototype-manufacturing" },
  { label: "Low Volume Manufacturing", href: "/capabilities/low-volume-manufacturing" },
  { label: "Box Build Assembly", href: "/capabilities/box-build-assembly" },
];

export const industryNav: NavItem[] = [
  { label: "Automotive", href: "/industries/automotive" },
  { label: "Medical Devices", href: "/industries/medical-devices" },
  { label: "Aerospace", href: "/industries/aerospace" },
  { label: "Robotics", href: "/industries/robotics" },
  { label: "Industrial Equipment", href: "/industries/industrial-equipment" },
  { label: "EV & Battery Systems", href: "/industries/ev-battery-systems" },
  { label: "Agricultural Equipment", href: "/industries/agricultural-equipment" },
  { label: "Power Panel", href: "/industries/power-panel" },
];

export const qualityNav: NavItem[] = [
  { label: "Certifications", href: "/quality/certifications" },
  { label: "Testing Capabilities", href: "/quality/testing" },
  { label: "Manufacturing Process", href: "/quality/process" },
];

export const resourcesNav: NavItem[] = [
  { label: "Case Studies", href: "/resources/case-studies" },
  { label: "Technical Guides", href: "/resources/guides" },
  { label: "FAQs", href: "/resources/faqs" },
  { label: "Manufacturing Facility", href: "/facility" },
];

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Capabilities", href: "/capabilities", children: capabilityNav },
  { label: "Industries", href: "/industries", children: industryNav },
  { label: "Quality", href: "/quality", children: qualityNav },
  { label: "Resources", href: "/resources", children: resourcesNav },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

/** All main navigation routes are active. */
export function isNavEnabled(_href: string): boolean {
  return true;
}

export const faqs = [
  {
    question: "What is the typical lead time for custom cable assemblies?",
    answer:
      "Standard lead times range from 2–4 weeks depending on complexity and volume. Prototype builds can ship in as little as 7 days. Expedited services are available for urgent requirements.",
  },
  {
    question: "What quality standards does VezeWire follow?",
    answer:
      "We are certified to ISO 13485:2016 and ISO 9001:2015. We provide full lot traceability with every shipment.",
  },
  {
    question: "What is the minimum order quantity?",
    answer:
      "We support low-volume manufacturing from prototype quantities (1–10 units) all the way to high-volume production runs of 10,000+ units. There is no fixed MOQ — we quote on the value you need.",
  },
  {
    question: "Do you provide engineering support?",
    answer:
      "Yes. Our engineering team provides DFM (design for manufacturability) review, material and connector selection guidance, and manufacturing-process optimization recommendations on every program.",
  },
  {
    question: "What industries do you work with?",
    answer:
      "Medical devices, EV & battery systems, aerospace, robotics, industrial equipment, automotive, agricultural equipment, and power panel systems. Every program runs the same disciplined manufacturing and quality process.",
  },
  {
    question: "Can you support prototype-to-production scaling?",
    answer:
      "Yes. We routinely take programs from first-article prototypes through pilot runs and into steady production — same drawings, same test fixtures, same quality system.",
  },
  {
    question: "Do you handle box-build and electromechanical assembly?",
    answer:
      "Yes. Our box-build service covers enclosure stuffing, harness integration, and mechanical assembly — turnkey units ready to ship.",
  },
  {
    question: "How do I send an RFQ?",
    answer:
      "Use our Request a Quote form to upload drawings, BOM, or a project description. Our engineering team responds with a DFM review and detailed quote within 1–2 business days.",
  },
];

export const caseStudies = [
  {
    slug: "medical-imaging-assembly",
    title: "Medical Imaging Cable Assembly — 500 Units / Quarter",
    industry: "Medical Devices",
    summary:
      "Redesigned and scaled a patient-side imaging cable assembly from a low-yield supplier to a stable 500-unit-per-quarter program with full traceability.",
    challenge:
      "Customer's incumbent supplier was returning >8% failure rates on hipot, blowing through schedule and triggering field returns. They needed a partner who could re-tool the build, hold tolerance, and ship documented lots on a quarterly cadence.",
    solution:
      "Re-engineered the strip-and-crimp profile, introduced crimp-force monitoring on the production line, and instituted 100% hipot test with serialized per-unit records. Built dedicated form-board tooling for repeatable routing.",
    process: [
      "DFM review of the legacy drawing pack",
      "First-article approval against agreed gauge & sample",
      "Production cell stood up with crimp-force monitoring",
      "100% hipot + continuity on every unit",
      "Serialized records archived with each lot ship",
    ],
    outcome: [
      "Hipot failure rate dropped from 8% to under 0.2%",
      "On-time delivery at 100% for the last 6 quarters",
      "Full lot traceability ready for FDA documentation",
      "Customer consolidated 3 cable SKUs to VezeWire",
    ],
  },
  {
    slug: "industrial-automation-harness",
    title: "Industrial Automation Harness Kit — 12 SKUs",
    industry: "Industrial Equipment",
    summary:
      "Consolidated 12 panel-harness SKUs into a kitted program that ships labeled, bagged, and ready to drop into the customer's panel-shop workflow.",
    challenge:
      "Machine-builder OEM was burning panel-shop hours on in-house wire prep. They needed harness kits pre-cut, pre-terminated, color-coded, and packed in the sequence their assemblers built panels.",
    solution:
      "Built 12 dedicated form boards, standardized wire selection to UL 508A-compliant MTW, and packed each kit in zip-top bags labeled by panel position. Shipped on a weekly cadence per blanket PO.",
    process: [
      "Joint workshop to map shop-floor build sequence",
      "12 SKU drawings & pull-sheets approved",
      "Form boards built and first-articles approved",
      "Weekly drop shipments per blanket PO",
    ],
    outcome: [
      "Customer cut panel build time by 35%",
      "Panel-shop scrap dropped to near zero",
      "Single PO covers a quarter of kit demand",
      "Program expanded to a second machine line",
    ],
  },
  {
    slug: "ev-prototype-development",
    title: "EV Prototype Development — 14-Day Turnaround",
    industry: "EV & Battery Systems",
    summary:
      "Built the full HV interconnect prototype set for an EV startup's first integration vehicle in 14 days, including DFM feedback that caught two routing conflicts.",
    challenge:
      "EV startup had a hard date for a closed-track demo. Their HV pack and inverter were finalized, but the interconnect harness drawings were rough and the budget didn't allow a redesign loop.",
    solution:
      "Engineering team scrubbed the drawing pack inside 48 hours, flagged two routing conflicts before any wire was cut, and hand-built the full prototype set with serialized labels and per-unit hipot records.",
    process: [
      "Drawing intake and DFM review (48 hrs)",
      "Routing conflicts flagged and resolved",
      "Material kit sourced and inspected",
      "Hand-build with photo documentation",
      "Hi-Pot + continuity on every assembly",
    ],
    outcome: [
      "Prototype set delivered in 14 days",
      "Demo vehicle hit closed-track date",
      "Customer awarded the pilot production program",
      "Two design issues caught before metal was cut",
    ],
  },
];

export const facilitySections = [
  {
    title: "Production Floor",
    description:
      "Dedicated form-board stations, crimp cells, and assembly cells organized for one-piece flow.",
  },
  {
    title: "Assembly Stations",
    description:
      "Operators follow documented work instructions per build.",
  },
  {
    title: "Testing Equipment",
    description:
      "Continuity testers and inspection scopes for manual dimension and visual inspection.",
  },
  {
    title: "Engineering Team",
    description:
      "DFM engineers, process engineers, and QA — embedded with the production floor.",
  },
  {
    title: "Quality Inspection",
    description:
      "Dedicated incoming inspection, in-process audits, and final lot release before shipment.",
  },
  {
    title: "Production Capacity",
    description:
      "Scalable from prototype (1 unit) through high-volume (10,000+ units/month) with the same disciplined process.",
  },
];
