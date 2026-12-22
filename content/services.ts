export type ServiceSectionLayout = "image-left" | "image-full" | "dark-blueprint";

export interface ServiceCategory {
  number: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  items: string[];
  image: string;
  imageAlt: string;
  layoutStyle: ServiceSectionLayout;
}

export const servicesPageContent = {
  seo: {
    title: "Services — UNITED CORE General Contracting",
    description:
      "Explore all 8 construction and contracting service divisions offered by UNITED CORE, from civil construction and architectural finishing to utilities, materials, and manpower.",
  },
  hero: {
    eyebrow: "Contracting Capabilities",
    heading: "What We Build",
    lead: "Multidisciplinary construction, specialized installations, materials supply, and technical manpower structured across eight core service divisions.",
  },
};

export const serviceCategories: ServiceCategory[] = [
  {
    number: "01",
    slug: "civil-construction",
    title: "Civil Construction Works",
    tagline: "Strong Foundations. Lasting Structures.",
    description:
      "We deliver comprehensive civil construction solutions, focusing on structural strength, durability, quality workmanship and efficient project execution.",
    items: [
      "Concrete and RCC Works",
      "Blockwork and Masonry",
      "Plastering Works",
      "Waterproofing Works",
      "Excavation and Backfilling",
      "Flooring and Tiling",
      "Road and Interlock Works",
      "Kerbstone Installation",
      "Painting Works",
      "Boundary Wall Construction",
      "Structural Repair and Maintenance",
      "Infrastructure and Utility Works",
    ],
    image: "/src/assets/images/service_civil_works_1797237439373.jpg",
    imageAlt: "Reinforced concrete foundation, rebar grid, and structural formwork on civil construction site",
    layoutStyle: "image-left",
  },
  {
    number: "02",
    slug: "architectural-finishing",
    title: "Architectural & Finishing Works",
    tagline: "Transforming Spaces with Precision.",
    description:
      "We provide architectural and finishing solutions that enhance the appearance, functionality and durability of residential and commercial spaces.",
    items: [
      "Gypsum Board and False Ceiling",
      "Wall Cladding and Decorative Finishes",
      "Marble and Granite Works",
      "Ceramic and Porcelain Tiles",
      "Glass and Mirror Installation",
      "Aluminium and Glass Partitions",
      "Interior and Exterior Painting",
      "Decorative and Finishing Works",
    ],
    image: "/src/assets/images/service_architectural_finishing_1797237440082.jpg",
    imageAlt: "Finished commercial lobby with gypsum false ceiling, marble wall cladding, and glass partitions",
    layoutStyle: "image-full",
  },
  {
    number: "03",
    slug: "doors-cabinets-joinery",
    title: "Doors, Cabinets & Joinery Solutions",
    tagline: "Crafted for Quality and Functionality.",
    description:
      "We specialize in the manufacturing, fabrication, supply and installation of doors, windows, cabinets and customized joinery products.",
    items: [
      "Wooden Door Manufacturing and Installation",
      "Fire-Rated Door Installation",
      "Aluminium Doors and Windows",
      "UPVC Doors and Windows",
      "Utility Cabinet Fabrication and Installation",
      "Electrical Distribution Cabinets",
      "Kitchen Cabinets and Wardrobes",
      "Bathroom Vanity Cabinets",
      "Customized Joinery Solutions",
    ],
    image: "/src/assets/images/service_doors_joinery_1797237439324.jpg",
    imageAlt: "Custom solid wood doors, fitted wardrobes, and bespoke architectural cabinetry",
    layoutStyle: "dark-blueprint",
  },
  {
    number: "04",
    slug: "specialized-installations",
    title: "Specialized Installation Services",
    tagline: "Technical Expertise. Precise Execution.",
    description:
      "Our specialized installation services ensure accurate, safe and efficient integration of essential building components and technical systems.",
    items: [
      "Utility Cabinet Installation",
      "Electrical Panel and Meter Box Installation",
      "HVAC Equipment Installation",
      "Plumbing and Sanitary Installation",
      "Fire-Rated Door Installation",
      "Access Panel Installation",
      "Bathroom Accessories Installation",
      "Solar and Electrical Support Structures",
      "Signage and Metal Fabrication",
      "Handrail and Staircase Installation",
    ],
    image: "/src/assets/images/service_mep_utilities_1797237439590.jpg",
    imageAlt: "Electrical panels, insulated HVAC ductwork, and specialized building systems installation",
    layoutStyle: "image-left",
  },
  {
    number: "05",
    slug: "utility-integration",
    title: "Utility Integration",
    tagline: "Connecting Infrastructure with Efficiency.",
    description:
      "We provide integrated utility solutions that support the seamless coordination of civil, mechanical, electrical and plumbing systems within construction projects.",
    items: [
      "Electrical Utility Infrastructure",
      "Electrical Distribution Cabinet Integration",
      "Meter Box and Panel Integration",
      "Water Supply and Plumbing Systems",
      "Drainage and Sanitary Systems",
      "HVAC Equipment Integration",
      "Underground Utility Works",
      "Solar Infrastructure Support",
      "Utility Chambers and Access Systems",
      "Civil and MEP Coordination",
    ],
    image: "/src/assets/images/service_mep_utilities_1797237439590.jpg",
    imageAlt: "Coordinated mechanical, electrical, and plumbing utility infrastructure",
    layoutStyle: "dark-blueprint",
  },
  {
    number: "06",
    slug: "building-materials",
    title: "Building Materials Supply",
    tagline: "Quality Materials. Reliable Supply.",
    description:
      "We supply a wide range of construction materials and building products to meet project specifications, quality requirements and delivery schedules.",
    items: [
      "Construction Materials",
      "Ready-Made Wooden Doors",
      "Aluminium and Glass Products",
      "Electrical Materials",
      "Plumbing Materials",
      "Sanitary Ware",
      "Tiles and Flooring Materials",
      "Hardware and Accessories",
      "Cabinets and Joinery Products",
    ],
    image: "/src/assets/images/service_materials_manpower_1797237440821.jpg",
    imageAlt: "Organized structural steel and palletized building materials ready for site delivery",
    layoutStyle: "image-full",
  },
  {
    number: "07",
    slug: "manpower-equipment",
    title: "Manpower & Equipment Solutions",
    tagline: "The Right Resources for Every Project.",
    description:
      "We provide skilled manpower and construction equipment solutions to support project requirements, improve productivity and ensure efficient site operations.",
    items: [
      "Skilled and Unskilled Labour Supply",
      "Civil Engineers and Supervisors",
      "Architects and Site Engineers",
      "Masons and Plasterers",
      "Professional Painters",
      "Carpenters and Steel Fixers",
      "Electricians and Plumbers",
      "Construction Equipment Rental",
      "Skilled Installation Teams",
    ],
    image: "/src/assets/images/service_materials_manpower_1797237440821.jpg",
    imageAlt: "Qualified site engineers and construction crew coordinating operations",
    layoutStyle: "image-left",
  },
  {
    number: "08",
    slug: "maintenance-rehabilitation",
    title: "Maintenance & Rehabilitation Works",
    tagline: "Restoring Strength. Extending Building Life.",
    description:
      "We offer maintenance, repair and rehabilitation solutions to improve the durability, safety, functionality and appearance of existing buildings and infrastructure.",
    items: [
      "Structural Repair and Rehabilitation",
      "Concrete and Crack Repair",
      "Waterproofing and Leakage Rectification",
      "Masonry and Plastering Repairs",
      "Flooring and Tile Replacement",
      "Interior and Exterior Repainting",
      "Door and Cabinet Maintenance",
      "Plumbing and Sanitary Maintenance",
      "Building Renovation and Refurbishment",
    ],
    image: "/src/assets/images/hero_construction_site_1797237439577.jpg",
    imageAlt: "Structural concrete and steel frame rehabilitation and building refurbishment",
    layoutStyle: "dark-blueprint",
  },
];

export function getServiceBySlug(slug: string): ServiceCategory | undefined {
  return serviceCategories.find((s) => s.slug === slug);
}

export function getAdjacentServices(slug: string): {
  prev: ServiceCategory | null;
  next: ServiceCategory | null;
  related: ServiceCategory[];
} {
  const index = serviceCategories.findIndex((s) => s.slug === slug);
  if (index === -1) {
    return { prev: null, next: null, related: [] };
  }
  const prev = index > 0 ? serviceCategories[index - 1] : serviceCategories[serviceCategories.length - 1];
  const next = index < serviceCategories.length - 1 ? serviceCategories[index + 1] : serviceCategories[0];
  const related = serviceCategories.filter((_, i) => i !== index).slice(0, 3);
  return { prev, next, related };
}
