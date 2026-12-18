import dims from "./image-dims.json";

const D = dims as unknown as Record<string, [number, number]>;

export interface WorkImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  featured?: string;
  description: string;
  details: string[];
  images: WorkImage[];
}

function imgs(key: string, count: number, title: string): WorkImage[] {
  return Array.from({ length: count }, (_, i) => {
    const name = `${key}-${i + 1}`;
    const [width, height] = D[name] ?? [1600, 1000];
    return { src: `/assets/work/${name}.webp`, width, height, alt: `${title}, image ${i + 1}` };
  });
}

export const projects: Project[] = [
  {
    slug: "inside-the-arc",
    title: "Inside The Arc",
    category: "Web Design",
    featured: "Silver ADDY Award, 2026",
    description:
      "An interactive website built by our class for Jason Dixon, founder of Inspired 2 Reach Higher, a program that teaches young male students to be respectful gentlemen. I designed the motion graphics and the interactive login page, and the organization uses the site to motivate people. The project won a Silver ADDY Award.",
    details: [
      "Web Design",
      "Motion graphics, interactive login page",
      "Inspired 2 Reach Higher",
      "Silver ADDY Award, March 2026",
      "2025",
    ],
    images: imgs("inside-the-arc", 4, "Inside The Arc"),
  },
  {
    slug: "haven",
    title: "Haven",
    category: "App Design",
    featured: "UX/UI case study",
    description:
      "Developed an app designed to support social causes by connecting users with opportunities to take meaningful action. I co-designed it with one teammate and created the UX/UI, wireframes, and promotional posters in Figma and Adobe Illustrator, from the style guide and color system to a bus-shelter ad campaign.",
    details: [
      "App Design",
      "UX/UI, wireframes, promotional posters",
      "Figma, Adobe Illustrator",
      "Co-designed with one teammate",
      "2025",
    ],
    images: imgs("haven", 4, "Haven"),
  },
  {
    slug: "human-icons",
    title: "Human Icons",
    category: "Icon Design",
    description:
      "A three-part emblem system where each symbol stands for a value: Mind + Value (a dollar sign over a brain), Momentum + Freedom (a winged mark), and Heart + Purpose (a faceted heart). Each icon works in color, solid black, and outline, and I tested the set across enamel pins, embroidered patches, metal medallions, embossed seals, stickers, and fabric badges, plus gold, black enamel, and silver coin finishes and a boxed collector set.",
    details: ["Icon & Emblem Design", "3 icon families", "Coins, pins, patches, packaging mockups"],
    images: imgs("human-icons", 3, "Human Icons"),
  },
  {
    slug: "ways-of-meaning",
    title: "Ways of Meaning",
    category: "Typography",
    description:
      "An experimental typeface made by hand. I formed every letter from A to Z out of a loose, grainy material, photographed each one, and cleaned the set up into a complete display alphabet with an organic, textured edge. I then put the type to work in a \"Drink Green Tea\" poster, pairing the lettering with tea-cup illustrations, curved supporting copy, and a rough black-and-white border, shown in a poster mockup.",
    details: ["Typography & Poster Design", "Custom A to Z alphabet", "Poster and mockup"],
    images: imgs("ways-of-meaning", 4, "Ways of Meaning"),
  },
  {
    slug: "primera",
    title: "Primera",
    category: "Web Design",
    description:
      "A luggage brand and shopping website for travelers who refuse to choose between looking good, traveling smart, and staying on budget. The site moves through About Us, History, Problems, Improvement, and Prototype sections, with a clean product grid, a color picker, and customization options so shoppers can build their own suitcase. The identity pairs a minimal suitcase mark with a black, wireframe-cube landing screen, shown on desktop and laptop mockups.",
    details: ["Web & Brand Design", "E-commerce website, logo, landing screen", "Desktop and laptop mockups"],
    images: imgs("primera", 5, "Primera"),
  },
  {
    slug: "monster-blast",
    title: "Monster Blast",
    category: "Product Design",
    description:
      "An energy drink line built around the time of day: Morning, Midday, Evening, and Midnight. Each flavor gets its own monster mascot on a bold, colorful label: a coffee cup, a skull, a berry, and a pink horned creature. The project includes the Monster Blast logo in three colorways, the full character set in color, solid, and outline versions, two ad posters (\"Good Morning, Energy Loading!\" and \"Burst With Energy, Boost Your Mood All Day!\"), and photographed bottles in a gift box set.",
    details: ["Packaging & Branding", "4 flavors, 4 characters", "Labels, logo, ad posters, gift box"],
    images: imgs("monster-blast", 6, "Monster Blast"),
  },
  {
    slug: "debtbusters",
    title: "Debtbusters",
    category: "Brand Design",
    description:
      "A brand for student financial freedom that helps college students make sense of student loans. The Debtbusters logo puts a graduation cap on the dollar sign inside the wordmark, and the system carries across a T-shirt, a printed card, a mailer envelope, an \"A Guide to Student Loans\" rack card, and a branded box with a hand-lettered \"Thank you!\" inside the lid. Everything was printed, packed, and photographed as a real unboxing kit.",
    details: ["Product & Brand Design", "Logo, apparel, print, packaging", "Physical unboxing kit"],
    images: imgs("debtbusters", 5, "Debtbusters"),
  },
  {
    slug: "beyond-viet-nam",
    title: "Beyond Viet Nam",
    category: "Senior Thesis",
    description:
      "My senior thesis: an interactive tour book that helps travelers in Vietnam connect more deeply with people, culture, and shared experiences. The book moves region by region, starting with Northern Viet Nam, through photo-led spreads on places and food, and it comes with a city poster series for Ha Noi, Da Nang, and more, shown printed and on the wall.",
    details: ["Senior Thesis", "Tour book and city poster series", "Editorial layout", "2025"],
    images: imgs("beyond-viet-nam", 2, "Beyond Viet Nam"),
  },
];

export function findProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) return null;
  const n = projects.length;
  return { project: projects[i], prev: projects[(i - 1 + n) % n], next: projects[(i + 1) % n] };
}

export const portrait: WorkImage = {
  src: "/assets/work/portrait.webp",
  width: D.portrait?.[0] ?? 1067,
  height: D.portrait?.[1] ?? 1600,
  alt: "Portrait of Minh Tran",
};

export const experience = [
  {
    role: "Volunteer",
    org: "ACM | Commute",
    when: "Summer 2023",
    points: [
      "Collaborated with a University of Houston-Downtown student team to turn a business partner's needs into a clear, usable website.",
      "Designed 15+ web and mobile screens and a reusable design system, improving layout consistency and navigation.",
    ],
  },
  {
    role: "Graphic Design Intern",
    org: "DnR Lab, Hanoi, Viet Nam",
    when: "Summer 2022",
    points: [
      "Designed 10+ digital assets for client-facing crypto projects, including app screens, websites, logos, and posters.",
      "Partnered with developers to turn client needs into clean UI layouts, improving design handoff and communication.",
    ],
  },
  {
    role: "Volunteer",
    org: "STEAM for VietNam, New York, NY",
    when: "July 2020 to December 2020",
    points: [
      "Supported livestream operations alongside 50+ professionals so online coding lessons ran smoothly for Vietnamese students.",
      "Streamed Zoom lessons to YouTube with StreamLabs, and designed thumbnails and edited videos to improve accessibility.",
    ],
  },
];

export const education = {
  school: "Bowling Green State University",
  place: "Bowling Green, OH",
  degree: "Bachelor of Fine Arts in Graphic Design",
  when: "May 2026",
};

export const awards = [
  { title: "Silver Winner, ADDY Award", note: "Inside the Arc", when: "March 2026" },
  { title: "Web Development Certification", note: "The Global Career Accelerator", when: "March 2026" },
];

export const skills = [
  "UX/UI Design",
  "Web Design",
  "Design Systems",
  "Motion Graphics",
  "Logo & Branding",
  "Video Editing",
];

export const tools = [
  "Figma",
  "Adobe Illustrator",
  "Adobe InDesign",
  "Adobe Photoshop",
  "Adobe Premiere Pro",
  "Canva",
  "Maya (3D)",
  "Python",
  "Java",
  "Microsoft Office",
  "Google Workspace",
];

export const resumeUrl = "/Minh-Tran-Resume.pdf";

export const languages = ["English (Fluent)", "Vietnamese (Native)"];

export const contact = {
  email: "tranminh2002015@gmail.com",
  phone: "(646) 920-3496",
  phoneHref: "tel:+16469203496",
  linkedin: "https://www.linkedin.com/in/minh-tran2002",
  instagram: "https://www.instagram.com/minhdzyeuem/",
};
