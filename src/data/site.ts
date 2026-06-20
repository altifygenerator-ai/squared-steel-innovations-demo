import type {
  BuildingType,
  GalleryItem,
  LocationLink,
  NavLink,
  ProcessStep,
  UseCase,
} from "@/types/site";

export const siteInfo = {
  name: "Squared Steel Innovations",
  shortName: "Squared Steel",
  phone: "(479) 647-0806",
  phoneHref: "tel:14796470806",
  category: "Arkansas Metal Building Sales",
  tagline: "Your Vision. Our Foundation.",
  serviceArea:
    "Serving Hot Springs, El Dorado, Miller County, Lonoke, Stuttgart, Scott, and surrounding Arkansas areas.",
};

export const navLinks: NavLink[] = [
  { label: "Building Types", href: "#building-types" },
  { label: "Gallery", href: "#gallery" },
  { label: "Service Area", href: "#service-area" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export const serviceLinks: NavLink[] = [
  { label: "Metal Buildings", href: "/services/metal-buildings" },
  { label: "Shops & Garages", href: "/services/shops-garages" },
  { label: "RV Covers & Carports", href: "/services/rv-covers-carports" },
  { label: "Barns & Barndominiums", href: "/services/barns-barndominiums" },
  {
    label: "Commercial Metal Buildings",
    href: "/services/commercial-metal-buildings",
  },
  { label: "Storage Buildings", href: "/services/storage-buildings" },
];

export const buildingTypes: BuildingType[] = [
  {
    title: "Shops & Garages",
    description:
      "Create useful enclosed space for tools, projects, vehicles, equipment, or everyday work.",
    href: "/services/shops-garages",
  },
  {
    title: "RV Covers & Carports",
    description:
      "Protect cars, trucks, RVs, boats, trailers, and equipment from Arkansas sun, rain, and weather.",
    href: "/services/rv-covers-carports",
  },
  {
    title: "Barns & Barndominiums",
    description:
      "Flexible metal building options for rural properties, mixed-use spaces, storage, and future build-outs.",
    href: "/services/barns-barndominiums",
  },
  {
    title: "Commercial Buildings",
    description:
      "Metal building options for businesses that need workspace, storage, equipment cover, or room to grow.",
    href: "/services/commercial-metal-buildings",
  },
  {
    title: "Storage Buildings",
    description:
      "Simple, practical structures for property owners who need secure space without overbuilding.",
    href: "/services/storage-buildings",
  },
  {
    title: "Custom Metal Buildings",
    description:
      "From small structures to bigger builds, get building direction based on how you plan to use the space.",
    href: "/services/metal-buildings",
  },
];

export const useCases: UseCase[] = [
  {
    title: "Vehicle Protection",
    description:
      "Cover cars, trucks, RVs, boats, trailers, and everyday vehicles from sun, rain, and weather.",
  },
  {
    title: "Equipment Storage",
    description:
      "Add practical covered or enclosed space for tools, equipment, supplies, and property storage.",
  },
  {
    title: "Shop / Workspace",
    description:
      "Plan a shop or garage that gives you room for projects, repairs, work, and storage.",
  },
  {
    title: "Commercial Space",
    description:
      "Look at larger metal building options for business storage, operations, equipment, or workspace.",
  },
  {
    title: "Farm & Rural Use",
    description:
      "Match barns, covers, storage, and mixed-use buildings to rural Arkansas property needs.",
  },
  {
    title: "Home Property Upgrades",
    description:
      "Create useful space on your property without guessing from a few Facebook photos.",
  },
];

export const galleryItems: GalleryItem[] = [
  {
    title: "Carports",
    image: "/images/gallery/carport.svg",
    alt: "Metal carport example placeholder",
  },
  {
    title: "RV Covers",
    image: "/images/gallery/rv-cover.svg",
    alt: "Tall metal RV cover example placeholder",
  },
  {
    title: "Shop Buildings",
    image: "/images/gallery/shop-garage.svg",
    alt: "Metal shop building example placeholder",
  },
  {
    title: "Enclosed Garages",
    image: "/images/gallery/enclosed-garage.svg",
    alt: "Enclosed metal garage example placeholder",
  },
  {
    title: "Commercial Structures",
    image: "/images/gallery/commercial-building.svg",
    alt: "Commercial metal building example placeholder",
  },
  {
    title: "Storage Buildings",
    image: "/images/gallery/storage-building.svg",
    alt: "Metal storage building example placeholder",
  },
];

export const locationLinks: LocationLink[] = [
  { label: "Hot Springs", href: "/locations/hot-springs" },
  { label: "El Dorado", href: "/locations/el-dorado" },
  { label: "Miller County", href: "/locations/miller-county" },
  { label: "Lonoke", href: "/locations/lonoke" },
  { label: "Stuttgart", href: "/locations/stuttgart" },
  { label: "Scott", href: "/locations/scott" },
];

export const processSteps: ProcessStep[] = [
  {
    title: "Tell Us What You Need",
    description:
      "Share the type of building, rough size, location, and how you plan to use it.",
  },
  {
    title: "Review Building Options",
    description:
      "Look at options for shops, garages, RV covers, barns, storage, and commercial structures.",
  },
  {
    title: "Get Pricing Direction",
    description:
      "Get a clear next step based on the building type, location, and setup.",
  },
  {
    title: "Move Forward With Confidence",
    description:
      "Know what you are looking at before making a decision on the building.",
  },
];