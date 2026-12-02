export const site = {
  name: "Global Infosoft",
  legalName: "Global Infosoft",
  tagline: "Software That Fits the Way Your Business Works.",
  description:
    "Global Infosoft builds websites, custom software and business management systems that help companies simplify operations, connect their teams and grow with confidence.",
  email: "info@globalinfosofts.com",
  salesEmail: "info@globalinfosofts.com",
  phone: "+91-9431515806",
  whatsapp: "+91-9431515806",
  location:
    "Floor 2, House 7, Dayal Apartment, Transport Nagar, Dimna Road, Jamshedpur 831012",
  region: "Jamshedpur, Jharkhand, India",
  streetAddress: "Floor 2, House 7, Dayal Apartment, Transport Nagar, Dimna Road",
  city: "Jamshedpur",
  state: "Jharkhand",
  postalCode: "831012",
  country: "India",
  countryCode: "IN",
  coverage:
    "Remote delivery for clients in India and other countries, from our base in Jamshedpur",
  hours: "Monday – Saturday, 9:30 – 18:30 (IST)",
  logo: "/brand/global-infosoft-logo.jpg",
};

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
};

export const mainNav: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Website Development",
        href: "/services/website-development",
        description: "Corporate sites, web apps and high-converting storefronts.",
      },
      {
        label: "Custom Software Development",
        href: "/services/custom-software-development",
        description: "Bespoke systems built around your exact workflows.",
      },
      {
        label: "ERP Development",
        href: "/services/erp-development",
        description: "One operational backbone for finance, stock and teams.",
      },
      {
        label: "CRM Development",
        href: "/services/crm-development",
        description: "Pipeline, customer records and sales automation.",
      },
      {
        label: "Mobile App Development",
        href: "/services/mobile-app-development",
        description: "iOS and Android apps built for real-world conditions.",
      },
      {
        label: "E-commerce Development",
        href: "/services/ecommerce-development",
        description: "Storefronts, checkout and commerce that convert.",
      },
      {
        label: "Cloud Solutions",
        href: "/services/cloud-solutions",
        description: "Migration, DevOps and infrastructure that scales with you.",
      },
      {
        label: "IT Support & Technical Services",
        href: "/services/it-support",
        description: "Reliable helpdesk, monitoring and maintenance cover.",
      },
      {
        label: "SEO Services",
        href: "/services/seo-services",
        description: "Technical and content foundations that earn visibility.",
      },
      {
        label: "Digital Marketing",
        href: "/services/digital-marketing",
        description: "Campaigns that connect spend to measurable pipeline.",
      },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      {
        label: "Hotels & Resorts",
        href: "/industries/hotels-and-resorts",
      },
      {
        label: "Travel Agencies",
        href: "/industries/travel-agencies",
      },
      { label: "Retail & E-commerce", href: "/industries/retail-and-ecommerce" },
      { label: "Startups", href: "/industries/startups" },
      {
        label: "Small & Medium Businesses",
        href: "/industries/small-and-medium-businesses",
      },
      {
        label: "Corporate Enterprises",
        href: "/industries/corporate-enterprises",
      },
      {
        label: "Professional Service Providers",
        href: "/industries/professional-service-providers",
      },
    ],
  },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Technologies", href: "/technologies" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

export const footerNav = [
  {
    title: "Services",
    links: [
      { label: "Website Development", href: "/services/website-development" },
      {
        label: "Custom Software Development",
        href: "/services/custom-software-development",
      },
      { label: "ERP Development", href: "/services/erp-development" },
      { label: "CRM Development", href: "/services/crm-development" },
      {
        label: "Mobile App Development",
        href: "/services/mobile-app-development",
      },
      {
        label: "E-commerce Development",
        href: "/services/ecommerce-development",
      },
      { label: "Cloud Solutions", href: "/services/cloud-solutions" },
      { label: "IT Support", href: "/services/it-support" },
      { label: "SEO Services", href: "/services/seo-services" },
      { label: "Digital Marketing", href: "/services/digital-marketing" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "Hotels & Resorts", href: "/industries/hotels-and-resorts" },
      { label: "Travel Agencies", href: "/industries/travel-agencies" },
      { label: "Retail & E-commerce", href: "/industries/retail-and-ecommerce" },
      { label: "Startups", href: "/industries/startups" },
      {
        label: "Small & Medium Businesses",
        href: "/industries/small-and-medium-businesses",
      },
      {
        label: "Corporate Enterprises",
        href: "/industries/corporate-enterprises",
      },
      {
        label: "Professional Services",
        href: "/industries/professional-service-providers",
      },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Technologies", href: "/technologies" },
      { label: "Blog", href: "/blog" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
    ],
  },
];
