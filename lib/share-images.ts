import type { ShareImage } from "@/lib/seo";

/**
 * The pictures a shared link shows (1200×630, public/assets/share): a car's
 * own, a photo of the work or of the branch. A page without one shows the
 * Wolf Car van (lib/seo.ts). A new car needs its picture added here.
 */
const CARS = [
  "byd-leopard-5",
  "byd-leopard-7",
  "byd-leopard-8",
  "gwm-tank-500",
  "gwm-tank-700",
  "haval-h9",
  "haval-v7",
  "icar-v27",
  "jetour-g700",
  "jetour-t1",
  "jetour-t2",
  "lynk-co-900",
  "rox-01",
  "rox-adamas",
];

const share = (name: string, alt: string): ShareImage => ({ url: `/assets/share/${name}.jpg`, alt });

export const carShareImage = (slug: string, alt: string): ShareImage | undefined => (CARS.includes(slug) ? share(slug, alt) : undefined);

/** Photos of our own work and branches, by page. */
export const PAGE_SHARE_IMAGES: Record<string, ShareImage | undefined> = {
  "/services/ppf": share("ppf", "Wolf Car: PPF"),
  "/services/car-programming": share("programming", "Wolf Car: car programming"),
  "/services/maintenance": share("maintenance", "Wolf Car: maintenance"),
  "/branches/bin-omran": share("bin-omran", "Wolf Car Bin Omran"),
  "/branches/al-gharrafa": share("al-gharrafa", "Wolf Car Al Gharrafa"),
};

export const SHARED_PICTURES: readonly string[] = [
  "/assets/share/wolf-car.jpg",
  ...CARS.map((slug) => share(slug, "").url),
  ...Object.values(PAGE_SHARE_IMAGES).flatMap((i) => (i ? [i.url] : [])),
];
