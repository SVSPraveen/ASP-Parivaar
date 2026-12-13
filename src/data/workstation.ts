export interface FacilityItem {
  title: string;
  description: string;
  icon: string;
}

export interface ShiftItem {
  id: string;
  name: string;
  duration: string;
  description: string;
  badge: string;
  icon: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  price: string;
  gstNote: string;
  periodLabel: string;
  featured?: boolean;
  badge?: string;
}

export interface TargetAudienceItem {
  title: string;
  description: string;
  icon: string;
}

export interface BenefitItem {
  title: string;
  description: string;
  icon: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PolicyItem {
  id: "privacy" | "terms" | "refund";
  title: string;
  summary: string;
  points: string[];
}

export const WORKSTATION_BRAND = {
  name: "ASP WORKSTATION",
  displayName: "ASP Workstation",
  tagline: "Your Space. Your Ambition. Your Growth.",
  positioning: "Professional Workspace",
  parentOrg: "Ajeevan Samarpan Parivaar",
  parentMotto: "समर्पण से बंधे, जीवन भर के लिए एकजुट।",
  shortLocation: "Aliganj, Sitapur Road, Lucknow, Uttar Pradesh, India.",
  fullAddressLines: [
    "ASP Workstation",
    "Aliganj, Sector-A,",
    "Near Prominent Mall,",
    "Mohibullapur Station, Sitapur Road,",
    "Lucknow, Uttar Pradesh, India.",
  ],
  phoneDisplay: "+91 99359 20617",
  phoneHref: "tel:+919935920617",
  whatsappHref: "https://wa.me/919935920617",
} as const;

export const HERO_CONTENT = {
  eyebrow: "Professional Workspace · Aliganj, Lucknow",
  title: "ASP WORKSTATION",
  tagline: "Your Space. Your Ambition. Your Growth.",
  subtitle: "A Professional Workspace Designed for Productivity, Comfort and Growth.",
  paragraphs: [
    "Welcome to ASP Workstation – a modern, comfortable and affordable professional workspace designed for individuals who value productivity, flexibility and a focused working environment.",
    "Located in Aliganj, Lucknow, ASP Workstation offers dedicated workstations and essential office facilities for working professionals, freelancers, entrepreneurs, consultants, remote employees, students and independent business owners.",
    "Whether you are working on your next business idea, managing professional assignments, attending online meetings or developing your career, ASP Workstation provides an environment that supports your ambitions.",
    "We believe that the right workspace can make a meaningful difference in the way people work, think and grow.",
  ],
  closingLine: "Work Smart. Stay Focused. Grow Further.",
  primaryCta: { label: "Explore Membership Plans", href: "#plans" },
  secondaryCta: { label: "Contact Us", href: "#contact" },
} as const;

export const ABOUT_CONTENT = {
  sectionLabel: "About Us",
  heading: "More Than a Workspace. An Environment for Growth.",
  paragraphs: [
    "ASP Workstation is a professional workspace initiative and service of Ajeevan Samarpan Parivaar, established with the vision of supporting professional development, entrepreneurship and self-reliance.",
    "In today's evolving professional environment, individuals and emerging businesses increasingly require flexible and affordable office infrastructure.",
    "Maintaining an independent office often involves significant expenses, including rent, electricity, internet connectivity, furniture and maintenance.",
    "ASP Workstation aims to simplify this process by bringing essential professional facilities together in one convenient location.",
    "We provide a dedicated working environment where individuals can focus on their responsibilities, manage professional activities and work towards their personal and business goals.",
  ],
  philosophyLabel: "Our philosophy is simple:",
  philosophyQuote: "A productive environment should be accessible, comfortable and affordable.",
} as const;

export const VISION_CONTENT = {
  sectionLabel: "Our Vision",
  heading: "Creating Accessible Professional Workspaces.",
  paragraphs: [
    "Our vision is to develop a professional workspace environment that encourages productivity, independence, entrepreneurship and professional growth.",
    "We aim to make quality workspace infrastructure accessible to individuals who want to work independently, develop their businesses or build their professional careers.",
  ],
} as const;

export const MISSION_CONTENT = {
  sectionLabel: "Our Mission",
  intro: "Our mission is to simplify the workspace experience by providing:",
  bullets: [
    "Affordable and accessible professional workspace facilities.",
    "Dedicated working spaces for independent professionals.",
    "Flexible membership options.",
    "Essential office infrastructure under one roof.",
    "A comfortable and productive working environment.",
    "Opportunities for professional interaction and networking.",
    "A supportive environment for emerging entrepreneurs and businesses.",
  ],
} as const;

export const FACILITIES_HEADER = {
  sectionLabel: "Our Facilities",
  heading: "Everything Essential. All in One Place.",
  subtitle:
    "ASP Workstation provides essential office amenities to make your working experience comfortable and efficient.",
} as const;

export const FACILITIES: FacilityItem[] = [
  {
    title: "Dedicated Individual Workstations",
    description:
      "Individual dedicated workstations providing members with their own designated professional working space.",
    icon: "fa-desktop",
  },
  {
    title: "Comfortable Office Seating",
    description:
      "Comfortable office chairs designed for everyday working convenience.",
    icon: "fa-chair",
  },
  {
    title: "High-Speed Wi-Fi",
    description:
      "Reliable internet connectivity for online meetings, research, communication and professional activities.",
    icon: "fa-wifi",
  },
  {
    title: "Air-Conditioned Workspace",
    description:
      "A comfortable indoor working environment with air-conditioning facilities.",
    icon: "fa-snowflake",
  },
  {
    title: "Individual Power Points",
    description:
      "Convenient access to individual power points for laptops and other electronic devices.",
    icon: "fa-plug",
  },
  {
    title: "Electricity Included",
    description: "Electricity is included in the applicable membership plans.",
    icon: "fa-bolt",
  },
  {
    title: "Complimentary Morning Tea",
    description: "Complimentary morning tea for members.",
    icon: "fa-mug-hot",
  },
  {
    title: "Complimentary Night Coffee",
    description: "Complimentary night coffee for night-shift members.",
    icon: "fa-coffee",
  },
  {
    title: "Professional Environment",
    description:
      "An organised working environment designed to encourage focus, discipline and productivity.",
    icon: "fa-briefcase",
  },
];

export const SHIFTS_CONTENT = {
  sectionLabel: "Working Shifts",
  heading: "Your Schedule. Your Preferred Shift.",
  intro:
    "ASP Workstation offers two dedicated working shifts to accommodate different professional requirements.",
  shifts: [
    {
      id: "day-shift",
      name: "DAY SHIFT",
      duration: "10-Hour Working Facility",
      description:
        "Suitable for working professionals, freelancers, consultants, students and entrepreneurs who prefer daytime working hours.",
      badge: "Daytime Productivity",
      icon: "fa-sun",
    },
    {
      id: "night-shift",
      name: "NIGHT SHIFT",
      duration: "10-Hour Working Facility",
      description:
        "Suitable for remote employees, freelancers, entrepreneurs and professionals who prefer night-time working hours.",
      badge: "Includes Complimentary Night Coffee",
      icon: "fa-moon",
    },
  ] as ShiftItem[],
  availabilityText:
    "Members can select their preferred shift according to availability and applicable membership conditions.",
  highlightLine: "Two Dedicated Shifts. One Professional Environment.",
  note: "Note: Exact shift timings will be communicated by the management.",
} as const;

export const MEMBERSHIP_CONTENT = {
  sectionLabel: "Membership Plans & Pricing",
  heading: "Find the Membership That Fits Your Needs.",
  intro: "Our membership plans are designed to provide flexibility and affordability.",
  plans: [
    {
      id: "monthly",
      name: "MONTHLY MEMBERSHIP",
      price: "₹2,499",
      gstNote: "+ GST",
      periodLabel: "1 Month Access",
    },
    {
      id: "3-month",
      name: "3-MONTH MEMBERSHIP",
      price: "₹7,199",
      gstNote: "+ GST",
      periodLabel: "Quarterly Plan",
    },
    {
      id: "6-month",
      name: "6-MONTH MEMBERSHIP",
      price: "₹13,499",
      gstNote: "+ GST",
      periodLabel: "Half-Yearly Plan",
      featured: true,
      badge: "Popular Choice",
    },
    {
      id: "9-month",
      name: "9-MONTH MEMBERSHIP",
      price: "₹18,999",
      gstNote: "+ GST",
      periodLabel: "9-Month Plan",
    },
    {
      id: "12-month",
      name: "12-MONTH MEMBERSHIP",
      price: "₹23,999",
      gstNote: "+ GST",
      periodLabel: "Annual Value Plan",
      badge: "Best Value",
    },
  ] as MembershipPlan[],
  securityDepositTitle: "REFUNDABLE SECURITY DEPOSIT: ₹1,000",
  securityDepositText:
    "A refundable security deposit of ₹1,000 is applicable at the time of membership registration, subject to applicable terms and conditions.",
  includesTitle: "MEMBERSHIP INCLUDES:",
  includes: [
    "Dedicated Individual Workstation",
    "Comfortable Office Chair",
    "High-Speed Wi-Fi",
    "Air-Conditioned Workspace",
    "Individual Power Point",
    "Electricity Included",
    "Applicable 10-Hour Working Shift",
    "Complimentary Morning Tea",
    "Complimentary Night Coffee for Night-Shift Members",
  ],
  footerNote:
    "All membership prices are exclusive of GST. Membership is subject to availability and applicable policies.",
} as const;

export const AUDIENCE_CONTENT = {
  sectionLabel: "Who Can Join Us?",
  heading: "A Workspace for Every Ambitious Individual.",
  intro:
    "ASP Workstation welcomes individuals from diverse professional backgrounds.",
  groups: [
    {
      title: "Working Professionals",
      description: "A comfortable alternative to working from home.",
      icon: "fa-user-tie",
    },
    {
      title: "Freelancers",
      description:
        "A dedicated environment to manage assignments and professional projects.",
      icon: "fa-laptop-code",
    },
    {
      title: "Entrepreneurs & Business Owners",
      description:
        "A convenient place to develop business ideas and manage daily operations.",
      icon: "fa-rocket",
    },
    {
      title: "Consultants",
      description:
        "A professional environment for managing client assignments and independent services.",
      icon: "fa-handshake",
    },
    {
      title: "Remote Employees",
      description:
        "An alternative working environment for employees working remotely.",
      icon: "fa-globe",
    },
    {
      title: "Chartered Accountants & Advocates",
      description:
        "A convenient workspace for independent professional activities.",
      icon: "fa-scale-balanced",
    },
    {
      title: "Startup Professionals",
      description:
        "An accessible working environment for emerging businesses.",
      icon: "fa-chart-line",
    },
    {
      title: "Students & Independent Learners",
      description:
        "A focused environment for academic and professional learning.",
      icon: "fa-graduation-cap",
    },
  ] as TargetAudienceItem[],
} as const;

export const WHY_CHOOSE_CONTENT = {
  sectionLabel: "Why Choose ASP Workstation?",
  heading: "Designed for Your Everyday Productivity.",
  benefits: [
    {
      title: "Affordable Workspace Solutions",
      description:
        "Professional facilities without the financial burden of maintaining an independent office.",
      icon: "fa-wallet",
    },
    {
      title: "Dedicated Workstations",
      description: "Your own designated working space.",
      icon: "fa-laptop",
    },
    {
      title: "Flexible Working Shifts",
      description: "Two dedicated 10-hour working shifts.",
      icon: "fa-clock",
    },
    {
      title: "Essential Office Infrastructure",
      description:
        "Wi-Fi, comfortable seating, air-conditioning and electricity.",
      icon: "fa-building",
    },
    {
      title: "Convenient Location",
      description: "Situated in Aliganj, Sitapur Road, Lucknow.",
      icon: "fa-map-marker-alt",
    },
    {
      title: "Multiple Membership Options",
      description: "Monthly, quarterly and long-duration membership plans.",
      icon: "fa-layer-group",
    },
    {
      title: "Refreshment Facilities",
      description:
        "Complimentary morning tea and night coffee for applicable members.",
      icon: "fa-mug-saucer",
    },
    {
      title: "Professional Environment",
      description:
        "A space designed for focus, convenience and productivity.",
      icon: "fa-award",
    },
  ] as BenefitItem[],
} as const;

export const PARENT_ORG_CONTENT = {
  sectionLabel: "Our Parent Organisation",
  name: "Ajeevan Samarpan Parivaar",
  motto: "समर्पण से बंधे, जीवन भर के लिए एकजुट।",
  intro:
    "ASP Workstation is an initiative and service of Ajeevan Samarpan Parivaar.",
  areasIntro:
    "Ajeevan Samarpan Parivaar is committed to contributing towards social development through initiatives and activities in areas including:",
  areas: [
    "Education",
    "Healthcare",
    "Environmental Sustainability",
    "Youth Development",
    "Entrepreneurship",
    "Skill Development",
    "Women Empowerment",
    "Community Development",
  ],
  paragraphs: [
    "With a broader vision of creating meaningful opportunities and encouraging self-reliance, the organisation believes in building an environment where individuals and communities can progress.",
    "ASP Workstation represents its professional workspace initiative, focusing on accessible office infrastructure and supporting individuals in their professional and entrepreneurial journeys.",
  ],
  closingLine:
    "One Organisation. Multiple Initiatives. A Shared Vision of Growth and Development.",
  linkLabel: "Visit Official Ajeevan Samarpan Parivaar Website",
} as const;

export const LOCATION_CONTACT_CONTENT = {
  sectionLabel: "Location & Contact",
  heading: "Your Professional Workspace in Lucknow.",
  addressLabel: "Address:",
  ctaPrompt:
    "For membership enquiries, shift availability and registration, connect with our team.",
  ctaLabel: "ENQUIRE NOW",
} as const;

export const FAQS: FaqItem[] = [
  {
    id: "q1",
    question: "Q1. What is ASP Workstation?",
    answer:
      "ASP Workstation is a professional workspace initiative and service of Ajeevan Samarpan Parivaar, offering dedicated workstations and essential office amenities.",
  },
  {
    id: "q2",
    question: "Q2. Where is ASP Workstation located?",
    answer:
      "Aliganj, near Prominent Mall, Mohibullapur Station, Sitapur Road, Lucknow.",
  },
  {
    id: "q3",
    question: "Q3. What are the available working shifts?",
    answer:
      "Two dedicated shifts are available: Day Shift and Night Shift, each offering a 10-hour working facility.",
  },
  {
    id: "q4",
    question: "Q4. What facilities are included?",
    answer:
      "Dedicated workstation, comfortable seating, high-speed Wi-Fi, air-conditioning, individual power points and electricity.",
  },
  {
    id: "q5",
    question: "Q5. Is electricity included?",
    answer: "Yes, electricity is included in applicable membership plans.",
  },
  {
    id: "q6",
    question: "Q6. Is Wi-Fi available?",
    answer: "Yes, high-speed Wi-Fi is available.",
  },
  {
    id: "q7",
    question: "Q7. Is there a security deposit?",
    answer: "Yes, a refundable security deposit of ₹1,000 is applicable.",
  },
  {
    id: "q8",
    question: "Q8. Are refreshments available?",
    answer:
      "Yes, complimentary morning tea and complimentary night coffee for night-shift members.",
  },
  {
    id: "q9",
    question: "Q9. Can I choose my preferred shift?",
    answer:
      "Yes, subject to availability and applicable membership conditions.",
  },
  {
    id: "q10",
    question: "Q10. How can I register?",
    answer:
      "Contact our team through phone or WhatsApp for membership enquiries and registration.",
  },
  {
    id: "q11",
    question: "Q11. Is ASP Workstation associated with Ajeevan Samarpan Parivaar?",
    answer:
      "Yes, ASP Workstation is an initiative and service of Ajeevan Samarpan Parivaar.",
  },
];

export const FINAL_CTA_CONTENT = {
  heading: "Give Your Ambitions the Workspace They Deserve.",
  paragraphs: [
    "Your ideas deserve the right environment. Your goals deserve a dedicated space. Your work deserves the right atmosphere.",
    "Whether you are an entrepreneur, freelancer, consultant, working professional or remote employee, ASP Workstation welcomes you to experience a more organised and productive way of working.",
    "Explore our membership plans, select your preferred shift and become part of a professional working environment designed around your needs.",
  ],
  line1: "Your Work. Your Space. Your Growth.",
  brand: "ASP WORKSTATION",
  line2: "Work. Grow. Succeed.",
  attribution: "An Initiative and Service of Ajeevan Samarpan Parivaar.",
} as const;

export const WORKSTATION_FOOTER_LINKS = [
  { label: "Home", href: "#top" },
  { label: "About Us", href: "#about" },
  { label: "Facilities", href: "#facilities" },
  { label: "Membership Plans", href: "#plans" },
  { label: "Working Shifts", href: "#shifts" },
  { label: "FAQs", href: "#faqs" },
  { label: "Contact Us", href: "#contact" },
] as const;

export const WORKSTATION_POLICIES: PolicyItem[] = [
  {
    id: "privacy",
    title: "Privacy Policy",
    summary:
      "ASP Workstation respects member privacy and collects only essential contact and registration details required for workspace administration and communication.",
    points: [
      "Contact information shared via phone, WhatsApp, or enquiry channels is used strictly for membership coordination, shift allocation, and member support.",
      "Member records are maintained responsibly under Ajeevan Samarpan Parivaar governance and are never sold or shared with unauthorised third parties.",
      "For data updates or privacy queries, members may contact the management team on +91 99359 20617.",
    ],
  },
  {
    id: "terms",
    title: "Terms & Conditions",
    summary:
      "Memberships at ASP Workstation are subject to seat availability, selected 10-hour shift schedules, and workspace conduct guidelines.",
    points: [
      "Members are assigned a dedicated individual workstation for their chosen Day Shift or Night Shift (10-hour working facility each; exact timings communicated by management).",
      "All listed membership prices are exclusive of GST. Registration requires a refundable security deposit of ₹1,000.",
      "Members are expected to maintain a quiet, respectful, and professional atmosphere and handle workstation furniture, power points, and shared facilities with care.",
    ],
  },
  {
    id: "refund",
    title: "Refund & Cancellation Policy",
    summary:
      "Clear terms govern membership cancellations and the ₹1,000 refundable security deposit at ASP Workstation.",
    points: [
      "The ₹1,000 security deposit collected at registration is refundable upon membership completion and clearance of workspace handover formalities, subject to applicable terms and conditions.",
      "Membership fees once activated for a billing cycle are non-transferable unless approved in writing by management.",
      "Members wishing to discontinue or modify their shift/plan should notify management in advance via +91 99359 20617.",
    ],
  },
];
