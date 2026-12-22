export interface NavSubLink {
  label: string;
  href: string;
  description?: string;
}

export interface NavLinkItem {
  number: string;
  label: string;
  href: string;
  megaMenu?: {
    title: string;
    summary: string;
    image: string;
    imageAlt: string;
    links: NavSubLink[];
  };
}

export interface SocialLinkItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  companyName: string;
  fullLegalName: string;
  subtitle: string;
  tagline: string;
  description: string;
  logos: {
    onLight: string;
    onDark: string;
    alt: string;
  };
  topBar: {
    phone: string;
    phoneHref: string;
    email: string;
    emailHref: string;
    officeHours: string;
    whatsappNumber: string;
    socials: SocialLinkItem[];
  };
  navigation: NavLinkItem[];
  primaryCta: {
    label: string;
    href: string;
  };
  footer: {
    summary: string;
    copyrightOwner: string;
  };
}

export function buildWhatsAppUrl(serviceTitle?: string): string {
  const baseNumber = siteConfig.topBar.whatsappNumber.replace(/[^\d]/g, "") || "00000000000";
  const text = serviceTitle
    ? `Hello UNITED CORE, I would like to request information and a quote regarding ${serviceTitle}.`
    : "Hello UNITED CORE, I would like to discuss a general contracting project.";
  return `https://wa.me/${baseNumber}?text=${encodeURIComponent(text)}`;
}

export const siteConfig: SiteConfig = {
  companyName: "UNITED CORE",
  fullLegalName: "UNITED CORE, Establishment for General Contracting",
  subtitle: "General Contracting & Integrated Construction Solutions.",
  tagline: "Building Excellence. Delivering Reliability.",
  description:
    "UNITED CORE is a multidisciplinary contracting company offering comprehensive civil construction, architectural works, specialized installations, building materials supply and manpower solutions.",
  logos: {
    onLight: "/brand/unitedcore_constraction_black_logo.png",
    onDark: "/brand/unitedcore_constraction_white_logo_1.png",
    alt: "UNITED CORE — Establishment for General Contracting",
  },
  topBar: {
    phone: "+000 00 000 0000",
    phoneHref: "tel:+00000000000",
    email: "inquiries@unitedcore-contracting.example",
    emailHref: "mailto:inquiries@unitedcore-contracting.example",
    officeHours: "Sat – Thu: 8:00 AM – 5:00 PM (Placeholder)",
    whatsappNumber: "00000000000",
    socials: [
      { label: "Instagram", href: "/contact" },
    ],
  },
  navigation: [
    { number: "01", label: "Home", href: "/" },
    { number: "02", label: "About", href: "/about" },
    {
      number: "03",
      label: "Services",
      href: "/services",
      megaMenu: {
        title: "Eight Contracting Divisions",
        summary:
          "Comprehensive civil construction, architectural finishes, joinery, installations, utilities, materials, manpower, and maintenance.",
        image: "/src/assets/images/service_civil_works_1797237439373.jpg",
        imageAlt: "UNITED CORE structural construction and contracting capabilities",
        links: [
          { label: "01. Civil Construction Works", href: "/services/civil-construction", description: "Strong Foundations. Lasting Structures." },
          { label: "02. Architectural & Finishing Works", href: "/services/architectural-finishing", description: "Transforming Spaces with Precision." },
          { label: "03. Doors, Cabinets & Joinery", href: "/services/doors-cabinets-joinery", description: "Crafted for Quality and Functionality." },
          { label: "04. Specialized Installations", href: "/services/specialized-installations", description: "Technical Expertise. Precise Execution." },
          { label: "05. Utility Integration", href: "/services/utility-integration", description: "Connecting Infrastructure with Efficiency." },
          { label: "06. Building Materials Supply", href: "/services/building-materials", description: "Quality Materials. Reliable Supply." },
          { label: "07. Manpower & Equipment", href: "/services/manpower-equipment", description: "The Right Resources for Every Project." },
          { label: "08. Maintenance & Rehabilitation", href: "/services/maintenance-rehabilitation", description: "Restoring Strength. Extending Building Life." },
        ],
      },
    },
    {
      number: "04",
      label: "Projects",
      href: "/projects",
      megaMenu: {
        title: "Project Portfolio",
        summary:
          "Residential, commercial, industrial, and infrastructure works executed across our eight contracting divisions.",
        image: "/src/assets/images/hero_construction_site_1797237439577.jpg",
        imageAlt: "UNITED CORE commercial construction project site",
        links: [
          { label: "All Projects", href: "/projects", description: "Browse completed and ongoing works" },
          { label: "Completed Projects", href: "/projects?status=completed", description: "Delivered contracting assignments" },
          { label: "Ongoing Projects", href: "/projects?status=ongoing", description: "Active field operations" },
        ],
      },
    },
    { number: "05", label: "Contact", href: "/contact" },
  ],
  primaryCta: {
    label: "Get a Quote",
    href: "/contact",
  },
  footer: {
    summary:
      "General Contracting & Integrated Construction Solutions across residential, commercial, industrial and infrastructure projects.",
    copyrightOwner: "UNITED CORE Establishment for General Contracting",
  },
};
