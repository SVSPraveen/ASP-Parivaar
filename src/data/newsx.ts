export interface NewsxCategoryItem {
  title: string;
  description: string;
  icon: string;
}

export interface NewsxPlatformItem {
  name: string;
  description: string;
  icon: string;
  accentClass: string;
  parentChannelLabel?: string;
  parentChannelUrl?: string;
}

export const NEWSX_HEADER = {
  brand: "ASP NEWSX",
  displayName: "ASP NewsX",
  tagline: "सत्य • तथ्य • समाज के लिए",
  subtitle: "A Digital Media Initiative of Ajeevan Samarpan Parivaar",
  logoSrc: "/images/asp-newsx.jpeg",
  logoAlt: "ASP NewsX Logo",
} as const;

export const NEWSX_ABOUT = {
  sectionNumber: "1",
  title: "About ASP NewsX",
  paragraphs: [
    "ASP NewsX is a digital media initiative of Ajeevan Samarpan Parivaar, established with the vision of creating awareness, sharing meaningful information and bringing important social issues into public discussion.",
    "In today's digital era, social media has become a powerful medium for communication, awareness and public engagement. ASP NewsX aims to utilise this medium responsibly by creating and publishing informative, engaging and socially relevant digital content.",
    "Our platform primarily operates through social media channels, including Instagram, YouTube and Facebook, reaching audiences through digital news updates, ground-level stories, interviews, public opinions and awareness-based content.",
  ],
  principleLabel: "Our guiding principle is simple:",
  principleText: "सत्य • तथ्य • समाज के लिए",
} as const;

export const NEWSX_VISION = {
  sectionNumber: "2",
  title: "Our Vision",
  paragraphs: [
    "To develop a responsible digital media platform that encourages awareness, informed discussions and positive social participation.",
    "We envision a society where information empowers people, voices are heard and important issues receive the attention they deserve.",
  ],
} as const;

export const NEWSX_MISSION = {
  sectionNumber: "3",
  title: "Our Mission",
  bullets: [
    "To share informative and socially relevant digital content.",
    "To highlight important public issues and community concerns.",
    "To bring forward stories of people, communities and positive initiatives.",
    "To encourage youth participation in digital journalism and media communication.",
    "To promote awareness about education, healthcare, environment and social development.",
    "To create a platform for meaningful conversations and constructive public engagement.",
  ],
} as const;

export const NEWSX_COVERAGE = {
  sectionNumber: "4",
  title: "What We Cover",
  categories: [
    {
      title: "News & Current Affairs",
      description:
        "Important developments, public updates and socially relevant happenings.",
      icon: "fa-newspaper",
    },
    {
      title: "Ground Reports",
      description:
        "Stories from local communities, public places and grassroots initiatives.",
      icon: "fa-microphone-lines",
    },
    {
      title: "Social Issues",
      description:
        "Coverage of education, healthcare, environment, public awareness and community development.",
      icon: "fa-hands-holding-circle",
    },
    {
      title: "Youth & Education",
      description:
        "Student voices, youth achievements, educational initiatives and opportunities.",
      icon: "fa-graduation-cap",
    },
    {
      title: "Interviews & Public Voices",
      description:
        "Conversations with professionals, social workers, educators, public representatives and individuals making a difference.",
      icon: "fa-comments",
    },
    {
      title: "Positive Stories",
      description:
        "Highlighting inspiring individuals, community initiatives and meaningful contributions to society.",
      icon: "fa-sun",
    },
    {
      title: "Digital Awareness",
      description:
        "Informative videos, explainers and awareness campaigns designed for digital audiences.",
      icon: "fa-bullhorn",
    },
  ] as NewsxCategoryItem[],
} as const;

export const NEWSX_PLATFORMS = {
  sectionNumber: "5",
  title: "Our Digital Platforms",
  intro: "ASP NewsX primarily connects with its audience through social media.",
  platforms: [
    {
      name: "Instagram",
      description: "Short-form videos, reels, updates and visual stories.",
      icon: "fa-instagram",
      accentClass: "text-pink-600 bg-pink-50 border-pink-200",
      parentChannelLabel: "Parent ASP Parivaar Instagram",
      parentChannelUrl: "https://www.instagram.com/asp_parivar",
    },
    {
      name: "YouTube",
      description:
        "Interviews, detailed reports, discussions, ground stories and informative videos.",
      icon: "fa-youtube",
      accentClass: "text-red-600 bg-red-50 border-red-200",
      parentChannelLabel: "Parent ASP Parivaar YouTube",
      parentChannelUrl: "https://www.youtube.com/@aspparivaar",
    },
    {
      name: "Facebook",
      description:
        "Community updates, digital stories, awareness campaigns and audience engagement.",
      icon: "fa-facebook-f",
      accentClass: "text-blue-600 bg-blue-50 border-blue-200",
    },
  ] as NewsxPlatformItem[],
  closingLine:
    "Follow our official social media platforms to stay informed and connected.",
  launchNotice:
    "Official ASP NewsX social handles are launching soon — stay connected via aspparivaar@gmail.com or parent Ajeevan Samarpan Parivaar channels.",
} as const;

export const NEWSX_APPROACH = {
  sectionNumber: "6",
  title: "Our Approach",
  intro:
    "At ASP NewsX, we believe that responsible communication is as important as the information being communicated.",
  principlesIntro: "We aim to follow these principles:",
  principles: [
    "Accuracy and factual responsibility.",
    "Fairness and balanced presentation.",
    "Respect for individual dignity and privacy.",
    "Responsible use of photographs, videos and digital information.",
    "Avoidance of misleading headlines and unverified claims.",
    "Correction of factual errors when identified.",
  ],
  closingLine:
    "Our objective is to inform, create awareness and encourage constructive conversations.",
} as const;

export const NEWSX_ASSOCIATION = {
  sectionNumber: "7",
  title: "Our Association",
  paragraphs: [
    "ASP NewsX is a digital media initiative under Ajeevan Samarpan Parivaar, a registered non-profit organisation working towards social development.",
    "Through this initiative, the organisation seeks to utilise digital media as a tool for awareness, communication, youth engagement and positive social change.",
    "ASP NewsX maintains its own media identity while remaining connected to the broader social vision of Ajeevan Samarpan Parivaar.",
  ],
  linkLabel: "Explore Ajeevan Samarpan Parivaar",
} as const;

export const NEWSX_NETWORK = {
  sectionNumber: "8",
  title: "Join Our Network",
  paragraphs: [
    "We welcome aspiring content creators, video journalists, photographers, social media enthusiasts, writers and young individuals interested in digital media.",
    "If you believe in responsible communication and want to contribute to meaningful stories, connect with ASP NewsX.",
  ],
  highlightLine: "Be a Voice. Share a Story. Create an Impact.",
} as const;

export const NEWSX_CONTACT = {
  sectionNumber: "9",
  title: "Contact Us",
  intro:
    "For media-related queries, collaborations, interviews, story suggestions and professional associations:",
  name: "ASP NewsX",
  subtitle: "A Digital Media Initiative of Ajeevan Samarpan Parivaar",
  email: "aspparivaar@gmail.com",
  emailHref: "mailto:aspparivaar@gmail.com",
  websiteDisplay: "www.aspparivaar.in",
  websiteHref: "https://www.aspparivaar.in",
  socialPrompt: "Follow us on Instagram, YouTube and Facebook.",
} as const;

export const NEWSX_FOOTER = {
  brand: "ASP NewsX",
  tagline: "सत्य • तथ्य • समाज के लिए",
  subtitle: "A Digital Media Initiative of Ajeevan Samarpan Parivaar",
  copyright: "© 2026 ASP NewsX. All Rights Reserved.",
  disclaimer:
    "Disclaimer: ASP NewsX is a social-media-focused digital content and media initiative. Information published on its platforms is intended for public awareness and informational purposes. Content is published with an aim to maintain accuracy and responsible communication.",
} as const;
