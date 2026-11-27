export const navGroups = [
  {
    label: "Products",
    hidden: true, // not in the header or mobile menu; its pages are still listed in the footer
    items: [
      { label: "B2B", href: "/b2b", description: "Sales, qualification and follow-up" },
      { label: "B2C", href: "/b2c", description: "Enquiries, bookings and support" },
      { label: "Capabilities", href: "/capabilities", description: "What an Aurlynn agent can do" },
      { label: "Integrations", href: "/integrations", description: "Connect your business systems" },
      { label: "Pricing", href: "/pricing", description: "Scoped around your use case" },
    ],
  },
  {
    label: "Solutions",
    items: [
      { label: "Lead Qualification", href: "/use-cases/ai-lead-qualification" },
      { label: "Appointment Booking", href: "/use-cases/ai-appointment-booking" },
      { label: "Customer Support", href: "/use-cases/ai-customer-support" },
      { label: "AI Receptionist", href: "/use-cases/ai-receptionist" },
      { label: "Follow-up", href: "/use-cases/ai-follow-up-agent" },
      { label: "Sales Assistant", href: "/use-cases/ai-sales-assistant" },
      { label: "All use cases", href: "/use-cases", description: "14 high-intent workflows" },
    ],
  },
  {
    label: "Industries",
    items: [
      { label: "Automotive", href: "/industries/automotive" },
      { label: "Real Estate", href: "/industries/real-estate" },
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Education", href: "/industries/education" },
      { label: "BFSI", href: "/industries/bfsi" },
      { label: "Insurance", href: "/industries/insurance" },
      { label: "SaaS & Technology", href: "/industries/saas-technology" },
      { label: "Travel & Hospitality", href: "/industries/travel-hospitality" },
      { label: "Retail & E-commerce", href: "/industries/retail-ecommerce" },
      { label: "Professional Services", href: "/industries/professional-services" },
    ],
  },
  {
    label: "Resources",
    items: [
      { label: "How It Works", href: "/how-it-works", description: "From business goal to working agent" },
      { label: "FAQ", href: "/faq", description: "40 answers about AI voice agents" },
      { label: "Security & Trust", href: "/security", description: "How conversations stay controlled" },
    ],
  },
  {
    label: "Company",
    items: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  // one item, so the header links straight to the page instead of opening a menu
  { label: "Pricing", items: [{ label: "Pricing", href: "/pricing" }] },
];

export const headerGroups = navGroups.filter((group) => !group.hidden);

export const primaryCta = { label: "See Aurlynn in Action", href: "/contact" };
