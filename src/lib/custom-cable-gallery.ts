export type GallerySlide = {
  /** Serial from source filename. */
  serial: number;
  src: string;
  alt: string;
  title: string;
  category: string;
};

/** Custom cable gallery — ordered by trailing serial on source files. */
export const customCableGallery: GallerySlide[] = [
  {
    serial: 1,
    src: "/assets/capabilities/custom-cable-gallery/01-agriculture-m12-controller-harness.png",
    alt: "Agriculture industry M12 A-coded assembly for controller harness",
    title: "M12 A-Coded Controller Harness",
    category: "Agriculture",
  },
  {
    serial: 2,
    src: "/assets/capabilities/custom-cable-gallery/02-medical-defibrillator-harness.png",
    alt: "Medical industry defibrillator harness for medical equipment",
    title: "Defibrillator Equipment Harness",
    category: "Medical",
  },
  {
    serial: 3,
    src: "/assets/capabilities/custom-cable-gallery/03-ev-station-gun-assembly.png",
    alt: "Gun assembly for EV charging stations",
    title: "EV Station Charging Gun Assembly",
    category: "EV Stations",
  },
  {
    serial: 4,
    src: "/assets/capabilities/custom-cable-gallery/04-telecom-flat-ribbon-harness.png",
    alt: "Round shaped flat ribbon cable harness for telecommunication",
    title: "Round Flat Ribbon Cable Harness",
    category: "Telecom",
  },
  {
    serial: 5,
    src: "/assets/capabilities/custom-cable-gallery/05-medical-ecg-harness.png",
    alt: "Medical industry ECG harness cable assembly",
    title: "ECG Harness Assembly",
    category: "Medical",
  },
  {
    serial: 6,
    src: "/assets/capabilities/custom-cable-gallery/06-ev-charging-gun-bus.png",
    alt: "EV and battery systems charging gun for bus",
    title: "Bus Charging Gun Assembly",
    category: "EV & Battery",
  },
  {
    serial: 7,
    src: "/assets/capabilities/custom-cable-gallery/07-ev-charging-gun-cars.png",
    alt: "EV and battery systems charging gun for cars",
    title: "Car Charging Gun Assembly",
    category: "EV & Battery",
  },
];
