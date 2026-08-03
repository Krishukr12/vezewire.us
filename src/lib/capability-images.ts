export type CapabilityImage = {
  src: string;
  alt: string;
  caption: string;
  /** Optional second photo for visual band — avoids repeating the hero. */
  bandSrc?: string;
  bandAlt?: string;
};

/** Relative paths under /public: client plant/product photos. */
export const capabilityImages: Record<string, CapabilityImage> = {
  "custom-cable-assembly": {
    src: "/assets/capabilities/cap-custom-cable.jpg",
    alt: "Round-jacketed flat ribbon cable harness with multi-pin connectors",
    caption: "Custom terminated cable assemblies",
    bandSrc: "/assets/capabilities/cap-custom-cable-band.jpg",
    bandAlt: "Industrial communication harness with sealed connectors",
  },
  "wire-harness-assembly": {
    src: "/assets/capabilities/cap-wire-harness.jpg",
    alt: "Multi-branch industrial wire harness with protective conduit and connectors",
    caption: "Multi-branch wire harness build",
    bandSrc: "/assets/capabilities/cap-wire-harness-band.jpg",
    bandAlt: "Automotive engine harness laid out for assembly",
  },
  "prototype-manufacturing": {
    src: "/assets/capabilities/cap-prototype.jpg",
    alt: "Prototype cable assembly built on the production workbench",
    caption: "First-article prototype build",
    bandSrc: "/assets/capabilities/cap-prototype-band.jpg",
    bandAlt: "Complex defibrillator harness built as a first-article assembly",
  },
  "low-volume-manufacturing": {
    src: "/assets/capabilities/cap-low-volume.jpg",
    alt: "Technician assembling a wired module during a low-volume production run",
    caption: "Pilot and low-volume runs",
    bandSrc: "/assets/capabilities/cap-low-volume-band.jpg",
    bandAlt: "Complete harness kit staged for a low-volume equipment program",
  },
  "box-build-assembly": {
    src: "/assets/capabilities/cap-box-build.jpg",
    alt: "Electromechanical box-build with power distribution, PCB, and internal wiring",
    caption: "Electromechanical box build",
    bandSrc: "/assets/capabilities/cap-box-build-band.jpg",
    bandAlt: "Full harness kit prepared for electromechanical integration",
  },
};

export function getCapabilityImage(slug: string): CapabilityImage | undefined {
  return capabilityImages[slug];
}
