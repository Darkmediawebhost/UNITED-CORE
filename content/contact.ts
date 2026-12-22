export interface ContactDetails {
  seo: {
    title: string;
    description: string;
  };
  eyebrow: string;
  heading: string;
  lead: string;
  officeDetailsNote: string;
  channels: {
    label: string;
    value: string;
    placeholderNote: string;
    href?: string;
  }[];
  form: {
    submitLabel: string;
    submittingLabel: string;
    successTitle: string;
    successBody: string;
  };
}

export const contactContent: ContactDetails = {
  seo: {
    title: "Contact & Request a Quote — UNITED CORE",
    description:
      "Request a quote or discuss civil construction, architectural finishing, joinery, installations, utilities, materials supply, or manpower with UNITED CORE.",
  },
  eyebrow: "Contact UNITED CORE",
  heading: "Request a Quote",
  lead: "Share your project scope, target discipline, and timeline. Our contracting team reviews every inquiry to align technical requirements and scheduling.",
  officeDetailsNote:
    "Direct contact details below are placeholders and will be updated with final published office lines.",
  channels: [
    {
      label: "Telephone",
      value: "+000 00 000 0000",
      placeholderNote: "Office phone placeholder",
    },
    {
      label: "Email",
      value: "inquiries@unitedcore-contracting.example",
      placeholderNote: "Inquiries email placeholder",
    },
    {
      label: "Office Address",
      value: "Establishment Office Address — To Be Updated",
      placeholderNote: "Physical address placeholder",
    },
    {
      label: "WhatsApp",
      value: "+000 00 000 0000",
      placeholderNote: "WhatsApp business line placeholder",
    },
  ],
  form: {
    submitLabel: "Send Project Inquiry",
    submittingLabel: "Sending Inquiry...",
    successTitle: "Inquiry Sent",
    successBody:
      "Thank you. Your inquiry has been delivered to our contracting desk. We will respond regarding your requested scope.",
  },
};
