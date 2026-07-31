export type CapabilityImage = {
  src: string;
  alt: string;
  caption: string;
};

/** Relative paths under /public — client plant/product photos. */
export const capabilityImages: Record<string, CapabilityImage> = {
  "custom-cable-assembly": {
    src: "/assets/capabilities/cap-custom-cable.jpg",
    alt: "Custom cable harness with labeled connectors, glands, and terminations",
    caption: "Custom terminated cable assemblies",
  },
  "wire-harness-assembly": {
    src: "/assets/capabilities/cap-wire-harness.jpg",
    alt: "Multi-branch wire harness with color-coded connectors and protective conduit",
    caption: "Multi-branch wire harness build",
  },
  "prototype-manufacturing": {
    src: "/assets/capabilities/cap-prototype.jpg",
    alt: "Engineers prototyping a cable and PCB assembly on the workbench",
    caption: "First-article prototype build",
  },
  "low-volume-manufacturing": {
    src: "/assets/capabilities/cap-low-volume.jpg",
    alt: "Technician assembling a wired module during a low-volume production run",
    caption: "Pilot and low-volume runs",
  },
  "box-build-assembly": {
    src: "/assets/capabilities/cap-box-build.jpg",
    alt: "Electromechanical box-build with power distribution, PCB, and internal wiring",
    caption: "Electromechanical box build",
  },
};

export function getCapabilityImage(slug: string): CapabilityImage | undefined {
  return capabilityImages[slug];
}
