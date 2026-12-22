export interface ProcessStage {
  step: string;
  title: string;
  summary: string;
}

export interface SectorItem {
  number: string;
  title: string;
  description: string;
}

export interface HeroSlide {
  id: string;
  number: string;
  label: string;
  headlineLines: string[];
  subheadline: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface HomeContent {
  seo: {
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    headlineLines: string[];
    subheadline: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    image: string;
    imageAlt: string;
    slides: HeroSlide[];
    highlights: { number: string; label: string; detail: string }[];
  };
  aboutSummary: {
    heading: string;
    lead: string;
    body: string;
    ctaLabel: string;
    ctaHref: string;
    image: string;
    imageAlt: string;
  };
  servicesOverview: {
    heading: string;
    subheading: string;
    ctaLabel: string;
    ctaHref: string;
  };
  sectors: {
    eyebrow: string;
    heading: string;
    lead: string;
    items: SectorItem[];
  };
  process: {
    eyebrow: string;
    heading: string;
    stages: ProcessStage[];
  };
  closingCta: {
    heading: string;
    body: string;
    buttonLabel: string;
    buttonHref: string;
  };
}

export const homeContent: HomeContent = {
  seo: {
    title: "UNITED CORE — General Contracting & Integrated Construction Solutions",
    description:
      "Building Excellence. Delivering Reliability. Multidisciplinary civil construction, architectural finishing, joinery, specialized installations, utilities, materials, and manpower.",
  },
  hero: {
    eyebrow: "Establishment for General Contracting",
    headlineLines: ["BUILDING EXCELLENCE.", "DELIVERING RELIABILITY."],
    subheadline:
      "General Contracting & Integrated Construction Solutions across residential, commercial, industrial and infrastructure projects.",
    primaryCta: {
      label: "Explore Our Services",
      href: "/services",
    },
    secondaryCta: {
      label: "Request a Quote",
      href: "/contact",
    },
    image: "/src/assets/images/hero_construction_site_1797237439577.jpg",
    imageAlt: "Modern steel and concrete commercial construction site with tower cranes at golden hour",
    slides: [
      {
        id: "overview",
        number: "01",
        label: "General Contracting",
        headlineLines: ["BUILDING EXCELLENCE.", "DELIVERING RELIABILITY."],
        subheadline:
          "General Contracting & Integrated Construction Solutions across residential, commercial, industrial and infrastructure projects.",
        image: "/src/assets/images/hero_construction_site_1797237439577.jpg",
        imageAlt:
          "Modern steel and concrete commercial construction site with tower cranes at golden hour",
        ctaLabel: "Explore Services",
        ctaHref: "/services",
      },
      {
        id: "civil",
        number: "02",
        label: "Civil Construction",
        headlineLines: ["STRONG FOUNDATIONS.", "LASTING STRUCTURES."],
        subheadline:
          "Excavation, reinforced concrete, blockwork, roadworks, waterproofing, and structural civil engineering built for durability.",
        image: "/src/assets/images/service_civil_works_1797237439373.jpg",
        imageAlt:
          "Reinforced concrete formwork and heavy civil construction site with tower cranes",
        ctaLabel: "Civil Works",
        ctaHref: "/services/civil-construction",
      },
      {
        id: "finishing",
        number: "03",
        label: "Architectural & Joinery",
        headlineLines: ["TRANSFORMING SPACES", "WITH PRECISION."],
        subheadline:
          "Gypsum ceilings, marble and granite flooring, glazing, custom doors, kitchens, and bespoke architectural finishing.",
        image: "/src/assets/images/service_architectural_finishing_1797237440082.jpg",
        imageAlt:
          "Architectural interior finishing with polished marble stonework and gypsum ceilings",
        ctaLabel: "Finishing Works",
        ctaHref: "/services/architectural-finishing",
      },
      {
        id: "utilities",
        number: "04",
        label: "Installations & Utilities",
        headlineLines: ["TECHNICAL EXPERTISE.", "PRECISE EXECUTION."],
        subheadline:
          "HVAC systems, electrical distribution panels, plumbing networks, solar support structures, and turnkey MEP integration.",
        image: "/src/assets/images/service_mep_utilities_1797237439590.jpg",
        imageAlt:
          "HVAC ductwork, electrical distribution panels, and mechanical utility piping installation",
        ctaLabel: "MEP & Utilities",
        ctaHref: "/services/utility-integration",
      },
    ],
    highlights: [
      {
        number: "01",
        label: "Civil & Structural",
        detail: "Concrete, RCC, masonry, excavation, roads & waterproofing",
      },
      {
        number: "02",
        label: "Finishing & Joinery",
        detail: "Gypsum, stone, glazing, doors, cabinets & custom joinery",
      },
      {
        number: "03",
        label: "Installations & Utilities",
        detail: "HVAC, electrical panels, plumbing, solar & MEP integration",
      },
      {
        number: "04",
        label: "Supply, Manpower & Care",
        detail: "Materials supply, skilled crews, equipment & rehabilitation",
      },
    ],
  },
  aboutSummary: {
    heading: "Building Today. Shaping Tomorrow.",
    lead: "UNITED CORE is a multidisciplinary contracting company offering comprehensive civil construction, architectural works, specialized installations, building materials supply and manpower solutions.",
    body: "We combine technical expertise, skilled professionals and efficient project management to deliver reliable solutions across residential, commercial, industrial and infrastructure projects. Our commitment to quality, safety and customer satisfaction drives every project we undertake.",
    ctaLabel: "About UNITED CORE",
    ctaHref: "/about",
    image: "/src/assets/images/service_materials_manpower_1797237440821.jpg",
    imageAlt: "Site engineers reviewing architectural drawings beside structural steel supplies",
  },
  servicesOverview: {
    heading: "What We Build",
    subheading:
      "Eight integrated contracting divisions engineered to take projects from excavation and structural concrete through architectural finishes, utilities, and long-term maintenance.",
    ctaLabel: "View All 8 Services",
    ctaHref: "/services",
  },
  sectors: {
    eyebrow: "Project Sectors",
    heading: "Built Across Every Sector",
    lead: "Unified site coordination, qualified technical teams, and specification-grade material supply adapted to the structural and operational demands of each project environment.",
    items: [
      {
        number: "01",
        title: "Residential Projects",
        description:
          "Villas, multi-unit housing, and residential compounds covering concrete works, blockwork, architectural finishes, doors, kitchens, wardrobes, and utility connections.",
      },
      {
        number: "02",
        title: "Commercial Spaces",
        description:
          "Offices, retail environments, and commercial facilities integrating gypsum ceilings, marble and granite finishes, aluminium and glass partitions, HVAC, and electrical systems.",
      },
      {
        number: "03",
        title: "Industrial Facilities",
        description:
          "Heavy structural civil works, utility cabinets, electrical distribution panels, underground drainage, specialized installations, skilled manpower, and equipment rental.",
      },
      {
        number: "04",
        title: "Infrastructure Works",
        description:
          "Excavation, backfilling, road and interlock paving, kerbstone installation, boundary walls, utility chambers, solar support structures, and civil-MEP coordination.",
      },
    ],
  },
  process: {
    eyebrow: "Integrated Delivery",
    heading: "From First Pour to Handover",
    stages: [
      {
        step: "01",
        title: "Consult",
        summary:
          "Align on site requirements, technical specifications, project scope, and delivery priorities from the outset.",
      },
      {
        step: "02",
        title: "Plan",
        summary:
          "Coordinate civil, architectural, and MEP disciplines with clear schedules, resource allocation, and safety protocols.",
      },
      {
        step: "03",
        title: "Supply",
        summary:
          "Source construction materials, joinery, hardware, and technical components to match project specifications and schedules.",
      },
      {
        step: "04",
        title: "Build",
        summary:
          "Execute structural works, architectural finishes, specialized installations, and utility integration with skilled teams on site.",
      },
      {
        step: "05",
        title: "Hand Over & Maintain",
        summary:
          "Complete final inspections, deliver commissioned spaces, and support ongoing maintenance and building rehabilitation.",
      },
    ],
  },
  closingCta: {
    heading: "LET'S BUILD TOGETHER.",
    body: "Discuss your civil, architectural, installation, supply, or manpower requirements with our contracting team.",
    buttonLabel: "Open Full Contact Page",
    buttonHref: "/contact",
  },
};
