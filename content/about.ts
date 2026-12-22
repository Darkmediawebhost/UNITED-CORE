export interface CoreValue {
  number: string;
  title: string;
  description: string;
}

export interface WhyChooseUsItem {
  number: string;
  title: string;
  description: string;
}

export interface AboutContent {
  seo: {
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    heading: string;
    lead: string;
    image: string;
    imageAlt: string;
  };
  story: {
    heading: string;
    paragraphs: string[];
  };
  vision: {
    label: string;
    statement: string;
  };
  mission: {
    label: string;
    statement: string;
  };
  valuesHeading: string;
  values: CoreValue[];
  whyChooseUs: {
    eyebrow: string;
    heading: string;
    lead: string;
    items: WhyChooseUsItem[];
  };
}

export const aboutContent: AboutContent = {
  seo: {
    title: "About UNITED CORE — Establishment for General Contracting",
    description:
      "Building Today. Shaping Tomorrow. Learn about UNITED CORE's multidisciplinary contracting capabilities, vision, mission, and core values.",
  },
  hero: {
    eyebrow: "About UNITED CORE",
    heading: "Building Today. Shaping Tomorrow.",
    lead: "UNITED CORE is a multidisciplinary contracting company offering comprehensive civil construction, architectural works, specialized installations, building materials supply and manpower solutions.",
    image: "/src/assets/images/service_materials_manpower_1797237440821.jpg",
    imageAlt: "UNITED CORE site engineers reviewing project drawings beside steel framing",
  },
  story: {
    heading: "General Contracting & Integrated Construction Solutions",
    paragraphs: [
      "UNITED CORE is a multidisciplinary contracting company offering comprehensive civil construction, architectural works, specialized installations, building materials supply and manpower solutions.",
      "We combine technical expertise, skilled professionals and efficient project management to deliver reliable solutions across residential, commercial, industrial and infrastructure projects.",
      "Our commitment to quality, safety and customer satisfaction drives every project we undertake.",
    ],
  },
  vision: {
    label: "Our Vision",
    statement:
      "To become a trusted contracting company recognized for construction excellence, innovation and reliable project delivery.",
  },
  mission: {
    label: "Our Mission",
    statement:
      "To provide high-quality, cost-effective construction and technical solutions while maintaining professional standards and customer satisfaction.",
  },
  valuesHeading: "Core Values",
  values: [
    {
      number: "01",
      title: "Quality & Excellence",
      description:
        "Disciplined workmanship, specification compliance, and consistent execution from foundation pour to final handover.",
    },
    {
      number: "02",
      title: "Integrity & Transparency",
      description:
        "Clear scope communication, dependable material standards, and accountable project reporting at every stage.",
    },
    {
      number: "03",
      title: "Safety & Responsibility",
      description:
        "Strict adherence to safe site operations, structural soundness, and responsible management of personnel and equipment.",
    },
    {
      number: "04",
      title: "Innovation & Efficiency",
      description:
        "Coordinated planning across civil, architectural, and MEP trades to eliminate delays and streamline construction.",
    },
    {
      number: "05",
      title: "Teamwork & Professionalism",
      description:
        "Civil engineers, architects, supervisors, and certified tradespeople working as one unified contracting force.",
    },
    {
      number: "06",
      title: "Customer Satisfaction",
      description:
        "Focused on delivering practical, durable outcomes aligned with client objectives across every project type.",
    },
  ],
  whyChooseUs: {
    eyebrow: "Why Choose Us",
    heading: "Your Trusted Construction Partner",
    lead: "We bring together expertise, quality materials and dedicated professionals to deliver dependable construction and technical solutions.",
    items: [
      {
        number: "01",
        title: "Comprehensive Contracting Solutions",
        description:
          "Single-source coordination spanning civil works, architectural finishing, joinery, installations, utilities, materials, manpower, and maintenance.",
      },
      {
        number: "02",
        title: "Skilled and Qualified Professionals",
        description:
          "Experienced civil engineers, architects, site supervisors, and certified trades executing every phase with precision.",
      },
      {
        number: "03",
        title: "Commitment to Quality and Safety",
        description:
          "Structured workmanship standards and active site safety practices built into every operation.",
      },
      {
        number: "04",
        title: "Cost-Effective Solutions",
        description:
          "Practical engineering, integrated procurement, and disciplined scheduling designed to protect project budgets.",
      },
      {
        number: "05",
        title: "Reliable Material Supply",
        description:
          "Direct supply of construction materials, doors, joinery, MEP components, sanitary ware, and finishing products.",
      },
      {
        number: "06",
        title: "Efficient Project Execution",
        description:
          "Coordinated multi-trade workflows across residential, commercial, industrial, and infrastructure sites.",
      },
      {
        number: "07",
        title: "Customer-Focused Approach",
        description:
          "Responsive communication and tailored contracting packages aligned with specific site requirements.",
      },
      {
        number: "08",
        title: "Commitment to Timely Delivery",
        description:
          "Proactive resource management and field supervision focused on completing milestones on schedule.",
      },
    ],
  },
};
