export interface StatFigure {
  id: string;
  value: number;
  suffix?: string;
  label: string;
}

export type ProjectStatus = "completed" | "ongoing";

export interface ProjectEntry {
  slug: string;
  title: string;
  status: ProjectStatus;
  client: string;
  location: string;
  category: string;
  summary: string;
  description: string;
  scopeItems: string[];
  image: string;
  imageAlt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  photo?: string;
  bio?: string;
}

export interface ClientLogo {
  id: string;
  name: string;
  logoUrl: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * OWNER DATA LISTS (START EMPTY BY DESIGN)
 * Populate these arrays with verified company figures, real projects, team members,
 * client logos, and site photographs. Any section with an empty array remains hidden.
 */
export const statistics: StatFigure[] = [];

export const projects: ProjectEntry[] = [];

export const teamMembers: TeamMember[] = [];

export const clientLogos: ClientLogo[] = [];

export const galleryItems: GalleryItem[] = [];

/**
 * FAQ ANSWERS STRICTLY DERIVED FROM SECTION 6 FACTS ONLY
 */
export const homeFaqs: FaqItem[] = [
  {
    question: "What contracting services does UNITED CORE provide?",
    answer:
      "UNITED CORE offers eight integrated divisions: Civil Construction Works, Architectural & Finishing Works, Doors, Cabinets & Joinery Solutions, Specialized Installation Services, Utility Integration, Building Materials Supply, Manpower & Equipment Solutions, and Maintenance & Rehabilitation Works.",
  },
  {
    question: "Which project sectors does UNITED CORE serve?",
    answer:
      "We combine technical expertise, skilled professionals, and project management to deliver reliable solutions across residential, commercial, industrial, and infrastructure projects.",
  },
  {
    question: "Does UNITED CORE supply building materials and manpower alongside contracting works?",
    answer:
      "Yes. Alongside civil, architectural, and installation execution, we supply construction materials, ready-made wooden doors, aluminium and glass products, electrical and plumbing materials, sanitary ware, tiles, hardware, and joinery products, as well as skilled manpower and construction equipment rental.",
  },
  {
    question: "How does UNITED CORE coordinate civil and MEP systems on a project?",
    answer:
      "Our Utility Integration and Specialized Installation teams support the seamless coordination of civil, mechanical, electrical, and plumbing systems, including electrical distribution cabinets, meter boxes, water supply, drainage, HVAC integration, and underground utility works.",
  },
  {
    question: "Do you handle building maintenance and structural rehabilitation?",
    answer:
      "Yes. Our Maintenance & Rehabilitation Works division covers structural repair and rehabilitation, concrete and crack repair, waterproofing and leakage rectification, masonry and plastering repairs, flooring replacement, repainting, door and cabinet maintenance, plumbing maintenance, and building refurbishment.",
  },
  {
    question: "How can I request a quote or discuss a project scope?",
    answer:
      "You can submit your project requirements through our Contact page or Home inquiry form by selecting the relevant service division, or contact our team directly via our phone or WhatsApp channels.",
  },
];
