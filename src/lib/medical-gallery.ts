import type { GallerySlide } from "@/lib/custom-cable-gallery";

/** Medical devices gallery — ordered by trailing serial on source files. */
export const medicalGallery: GallerySlide[] = [
  {
    serial: 1,
    src: "/assets/industries/medical-gallery/01-defibrillator-harness.png",
    alt: "Medical industry defibrillator harness for medical equipment",
    title: "Defibrillator Equipment Harness",
    category: "Medical",
  },
  {
    serial: 2,
    src: "/assets/industries/medical-gallery/02-branch-assembly.png",
    alt: "Medical industry branch assembly wire harness",
    title: "Medical Branch Assembly",
    category: "Medical",
  },
  {
    serial: 3,
    src: "/assets/industries/medical-gallery/03-ecg-harness.png",
    alt: "Medical industry ECG harness cable assembly",
    title: "ECG Harness Assembly",
    category: "Medical",
  },
];
