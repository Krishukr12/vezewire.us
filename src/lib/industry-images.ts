export type IndustryImage = {
  src: string;
  alt: string;
  caption: string;
  focus: string;
};

export type IndustryStep = {
  id: string;
  title: string;
  text: string;
};

export type IndustryExplainerCopy = {
  headline: string;
  summary: string;
  steps: IndustryStep[];
};

/** Relative paths under /public: client industry photos. */
export const industryImages: Record<string, IndustryImage> = {
  automotive: {
    src: "/assets/industries/ind-automotive.jpg",
    alt: "Automotive wire harness built for vehicle electrical systems",
    caption: "Vehicle electrical harness",
    focus: "Multi-branch routing · sealing · high-current",
  },
  "medical-devices": {
    src: "/assets/industries/ind-medical.jpg",
    alt: "Medical-grade cable assembly for clinical equipment interconnects",
    caption: "Medical device interconnects",
    focus: "Biocompatible materials · clean build · traceability",
  },
  aerospace: {
    src: "/assets/industries/ind-aerospace.jpg",
    alt: "Aerospace cable harness with mil-spec connectors",
    caption: "Avionics & defense harness",
    focus: "Shielding · weight · flight-critical reliability",
  },
  robotics: {
    src: "/assets/industries/ind-robotics.jpg",
    alt: "Robotics cable harness for industrial robot dress packs",
    caption: "Robot dress-pack cabling",
    focus: "High-flex · torsion · continuous duty",
  },
  "industrial-equipment": {
    src: "/assets/industries/ind-industrial.jpg",
    alt: "Industrial cable harnesses for factory-floor machine interconnects",
    caption: "Industrial machine interconnects",
    focus: "Oil · vibration · factory-floor durability",
  },
  "ev-battery-systems": {
    src: "/assets/industries/ind-ev.jpg",
    alt: "EV high-power interconnect for battery and charging systems",
    caption: "EV battery power & signal",
    focus: "HV orange · BMS sense · thermal paths",
  },
  "agricultural-equipment": {
    src: "/assets/industries/ind-agricultural.jpg",
    alt: "Agricultural equipment wire harness for tractor and implement circuits",
    caption: "Ag machinery interconnects",
    focus: "UV · sealed · vibration · field duty",
  },
  "power-panel": {
    src: "/assets/industries/ind-power-panel.jpg",
    alt: "Industrial power panel with organized control and power wiring",
    caption: "Panel power & control wiring",
    focus: "High-current · compact · pre-terminated",
  },
};

export const industryShortLabels: Record<string, string> = {
  automotive: "Automotive",
  "medical-devices": "Medical",
  aerospace: "Aerospace",
  robotics: "Robotics",
  "industrial-equipment": "Industrial",
  "ev-battery-systems": "EV & Battery",
  "agricultural-equipment": "Agriculture",
  "power-panel": "Power Panel",
};

export const industryExplainers: Record<string, IndustryExplainerCopy> = {
  automotive: {
    headline: "Follow the harness through the vehicle",
    summary:
      "Power and signal leave the distribution unit, travel as sealed trunks through the chassis, then branch into cabin modules and sensors.",
    steps: [
      {
        id: "01",
        title: "Power source",
        text: "Battery / PDU feeds high-current circuits.",
      },
      {
        id: "02",
        title: "Chassis trunk",
        text: "Main harness routes under body with sealed branches.",
      },
      {
        id: "03",
        title: "Cabin modules",
        text: "Ends terminate at ECUs, switches, and displays.",
      },
    ],
  },
  "medical-devices": {
    headline: "From console to patient connection",
    summary:
      "Clean-room built cables carry power and data from the device electronics to probes, sensors, and patient-side interfaces.",
    steps: [
      {
        id: "01",
        title: "Device console",
        text: "Electronics and power supply live in the instrument.",
      },
      {
        id: "02",
        title: "Medical cable",
        text: "Flexible, cleanable jacket with strain relief.",
      },
      {
        id: "03",
        title: "Probe / sensor",
        text: "Terminates at the patient or diagnostic tip.",
      },
    ],
  },
  aerospace: {
    headline: "Avionics paths that must not fail",
    summary:
      "Shielded harnesses move power and data between the avionics bay, wing systems, and line-replaceable units under strict weight and EMI rules.",
    steps: [
      {
        id: "01",
        title: "Avionics bay",
        text: "Central computers and power distribution.",
      },
      {
        id: "02",
        title: "Shielded trunk",
        text: "EMI-protected loom along the airframe.",
      },
      {
        id: "03",
        title: "LRU / wing",
        text: "Connects actuators, sensors, and flight systems.",
      },
    ],
  },
  robotics: {
    headline: "Dress-pack motion from base to tool",
    summary:
      "High-flex cables ride with the arm, twisting at joints, so power, signal, and air reach the end-of-arm tooling without fatigue failure.",
    steps: [
      {
        id: "01",
        title: "Robot base",
        text: "Controller feeds power and I/O into the arm.",
      },
      {
        id: "02",
        title: "Joint flex zone",
        text: "Dress pack bends millions of cycles.",
      },
      {
        id: "03",
        title: "EOAT tool",
        text: "Gripper, welder, or sensor gets its final connection.",
      },
    ],
  },
  "industrial-equipment": {
    headline: "Cabinet to motor on the factory floor",
    summary:
      "Rugged interconnects leave the control cabinet, survive oil and vibration on the machine, and lock into motors, valves, and sensors.",
    steps: [
      {
        id: "01",
        title: "Control cabinet",
        text: "PLC and drives sit in the enclosure.",
      },
      {
        id: "02",
        title: "Machine trunk",
        text: "Oil-resistant cable across the equipment.",
      },
      {
        id: "03",
        title: "Motor / I/O",
        text: "Field devices get sealed, keyed connectors.",
      },
    ],
  },
  "ev-battery-systems": {
    headline: "High-voltage pack to vehicle systems",
    summary:
      "Orange HV cables carry pack current while thin sense leads feed the BMS. Both must stay thermally and electrically controlled.",
    steps: [
      {
        id: "01",
        title: "Battery pack",
        text: "Modules and busbars form the energy source.",
      },
      {
        id: "02",
        title: "HV + sense",
        text: "Power cables and BMS wires leave together.",
      },
      {
        id: "03",
        title: "Inverter / PDU",
        text: "Vehicle systems receive protected terminations.",
      },
    ],
  },
  "agricultural-equipment": {
    headline: "From tractor power to field sensors",
    summary:
      "Rugged harnesses leave the machine electrical center, survive weather and vibration across the chassis, and lock into implements, valves, and precision sensors.",
    steps: [
      {
        id: "01",
        title: "Machine power",
        text: "Battery and PDU feed tractor and implement circuits.",
      },
      {
        id: "02",
        title: "Chassis trunk",
        text: "Sealed outdoor harness routes through harsh field conditions.",
      },
      {
        id: "03",
        title: "Sensors / implements",
        text: "Precision farming devices get reliable sealed connections.",
      },
    ],
  },
  "power-panel": {
    headline: "From feed to breaker to field device",
    summary:
      "Organized panel assemblies carry high-current power and control signals through compact enclosures, terminated for safe install and easy service.",
    steps: [
      {
        id: "01",
        title: "Incoming feed",
        text: "Supply enters the panel at the main disconnect.",
      },
      {
        id: "02",
        title: "Distribution bus",
        text: "Pre-terminated trunks route power and control cleanly.",
      },
      {
        id: "03",
        title: "Breakers / I/O",
        text: "Loads and devices terminate for service access.",
      },
    ],
  },
};

/** Typical-application diagrams (labeled callouts): separate from industry heroes. */
export const industryApplicationImages: Record<string, IndustryImage> = {
  automotive: {
    src: "/assets/industries/app-automotive.jpg",
    alt: "Typical automotive applications: engine, dashboard, BMS, ADAS, and charging harnesses",
    caption: "Vehicle electrical applications",
    focus: "Engine · cabin · BMS · ADAS · charging",
  },
  "medical-devices": {
    src: "/assets/industries/app-medical.jpg",
    alt: "Typical medical applications: monitoring, infusion, imaging, and surgical interconnects",
    caption: "Medical device applications",
    focus: "Monitoring · infusion · imaging · surgical",
  },
  aerospace: {
    src: "/assets/industries/app-aerospace.jpg",
    alt: "Typical aerospace applications: avionics, flight controls, and airframe harnesses",
    caption: "Aerospace applications",
    focus: "Avionics · flight controls · airframe",
  },
  robotics: {
    src: "/assets/industries/app-robotics.jpg",
    alt: "Typical robotics applications: dress packs, EOAT, and continuous-flex interconnects",
    caption: "Robotics applications",
    focus: "Dress pack · EOAT · continuous flex",
  },
  "industrial-equipment": {
    src: "/assets/industries/app-industrial.jpg",
    alt: "Typical industrial equipment applications: machine, conveyor, and control interconnects",
    caption: "Industrial applications",
    focus: "Machines · conveyors · control cabinets",
  },
  "ev-battery-systems": {
    src: "/assets/industries/app-ev.jpg",
    alt: "Typical EV and battery applications: HV power, BMS sense, and charging interconnects",
    caption: "EV & battery applications",
    focus: "HV power · BMS · charging",
  },
  "agricultural-equipment": {
    src: "/assets/industries/app-agricultural.jpg",
    alt: "Typical agricultural applications: tractor, implement, and controller harnesses",
    caption: "Agricultural applications",
    focus: "Tractor · implement · sealed controllers",
  },
  "power-panel": {
    src: "/assets/industries/app-power-panel.jpg",
    alt: "Typical control panel applications: power distribution, PLC, and field wiring",
    caption: "Control panel applications",
    focus: "Power · control · labeled terminations",
  },
};

/**
 * In-application / installed-context photos. Used on industry pages so the
 * explainer and visual band do not repeat the hero product shot.
 */
export const industryContextImages: Record<string, IndustryImage> = {
  automotive: {
    src: "/assets/industries/ctx-automotive.jpg",
    alt: "Automotive harness installed in vehicle application context",
    caption: "Installed vehicle interconnect",
    focus: "Chassis · sealed · production-ready",
  },
  "medical-devices": {
    src: "/assets/industries/ctx-medical.jpg",
    alt: "Medical cable assembly shown with clinical equipment context",
    caption: "At the device interface",
    focus: "Clean build · patient-side · traceable",
  },
  aerospace: {
    src: "/assets/industries/ctx-aerospace.jpg",
    alt: "Aircraft cutaway highlighting airframe and avionics wiring paths",
    caption: "Airframe wiring paths",
    focus: "Avionics · wing · flight systems",
  },
  robotics: {
    src: "/assets/industries/ctx-robotics.jpg",
    alt: "Industrial robot arm with external dress-pack cable routing",
    caption: "Dress pack on the arm",
    focus: "Flex · torsion · EOAT feed",
  },
  "industrial-equipment": {
    src: "/assets/industries/ctx-industrial.jpg",
    alt: "Industrial machine interconnect shown in equipment application",
    caption: "On the machine",
    focus: "Oil · vibration · sealed I/O",
  },
  "ev-battery-systems": {
    src: "/assets/industries/ctx-ev.jpg",
    alt: "EV charging and battery interconnect in application context",
    caption: "Pack-to-vehicle path",
    focus: "HV · BMS · thermal",
  },
  "agricultural-equipment": {
    src: "/assets/industries/ctx-agricultural.jpg",
    alt: "Open agricultural machine panel showing installed harness and ECU",
    caption: "Installed on the implement",
    focus: "Field duty · sealed · service access",
  },
  "power-panel": {
    src: "/assets/industries/ctx-power-panel.jpg",
    alt: "Power distribution panel with labeled breakers and trunked wiring",
    caption: "Inside the enclosure",
    focus: "High-current · labeled · serviceable",
  },
};

export function getIndustryImage(slug: string): IndustryImage | undefined {
  return industryImages[slug];
}

export function getIndustryApplicationImage(
  slug: string,
): IndustryImage | undefined {
  return industryApplicationImages[slug];
}

export function getIndustryContextImage(
  slug: string,
): IndustryImage | undefined {
  return industryContextImages[slug];
}

export function getIndustryExplainer(
  slug: string,
): IndustryExplainerCopy | undefined {
  return industryExplainers[slug];
}
