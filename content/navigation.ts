import { sectionSchema, navigationLinkSchema } from "@/content/schema";

const link = (id: string, title: string, href: string, description?: string) => ({
  id,
  title,
  href,
  ...(description ? { description } : {}),
});

export const navigationSections = sectionSchema.array().parse([
  {
    id: "about",
    title: "About Us",
    href: "/about",
    description: "Learn about the Global Climate and Environmental Resilience Foundation, its climate mission, objectives and governance.",
    items: [],
    groups: [
      {
        title: "The Foundation",
        items: [
          link("about-the-foundation", "About the Foundation", "/about/society"),
          link("our-founder", "A Vision for a Resilient Planet: Our Founder", "/about/founder"),
          link("vision-mission", "Vision & Mission", "/about/vision-mission"),
          link("objectives", "Objectives", "/about/objectives"),
        ],
      },
      {
        title: "Boards & Governance",
        items: [
          link("governing-body", "Governing Body", "/about/governing-body"),
          link("governance", "Governance", "/about/governance"),
        ],
      },
    ],
  },
  {
    id: "programmes",
    title: "Programmes",
    href: "/programmes",
    description: "Explore the Foundation’s programmes for climate action, environmental protection, resilience, education and sustainable development.",
    items: [],
  },
  {
    id: "projects-initiatives",
    title: "Projects & Initiatives",
    href: "/projects",
    description: "Explore the Foundation’s climate and environmental projects, completed work and ongoing initiatives.",
    items: [],
    groups: [
      {
        title: "Project Portfolio",
        items: [
          link("current-projects", "Current Projects", "/projects/current-projects"),
          link("completed-projects", "Completed Projects", "/projects/completed-projects"),
          link("initiatives", "Initiatives", "/projects/initiatives"),
        ],
      },
    ],
  },
  {
    id: "research-areas",
    title: "Research Areas",
    href: "/research/research-areas",
    description: "Explore GCERF’s research priorities in climate resilience, environmental protection and sustainable development.",
    items: [],
  },
  {
    id: "stay-informed",
    title: "Stay Informed",
    href: "/stay-informed",
    description: "News, press releases and media updates from the Global Climate and Environmental Resilience Foundation.",
    items: [],
    groups: [
      {
        title: "News",
        items: [
          link("news", "News", "/stay-informed/news-updates"),
          link("the-good-feed", "The Good Feed", "/stay-informed/the-good-feed"),
          link("voices", "Voices", "/stay-informed/voices"),
          link("opinion", "Opinion", "/stay-informed/opinion"),
        ],
      },
      {
        title: "Press Releases",
        items: [
          link("press-release", "Press Release", "/stay-informed/press-releases"),
        ],
      },
      {
        title: "Media",
        items: [
          link("publications", "Publications", "/stay-informed/publications", "Explore GCERF publications, research and media resources on climate and environmental resilience."),
        ],
      },
    ],
  },
  {
    id: "get-involved",
    title: "Get Involved",
    href: "/get-involved",
    description: "Explore career, internship and partnership information from the Global Climate and Environmental Resilience Foundation.",
    items: [],
    groups: [
      {
        title: "Contribute",
        items: [
          link("career", "Career", "/get-involved/careers", "Explore career information and ways to contribute to climate and environmental resilience."),
          link("internship", "Internship", "/get-involved/internship", "Explore practical learning pathways for students and early-career professionals."),
          link("partner-with-us", "Partner with Us", "/get-involved/partner-with-us", "Connect with GCERF about collaboration on climate and environmental resilience."),
        ],
      },
      {
        title: "Get in Touch",
        items: [link("contact-us", "Contact Us", "/get-involved/contact-us", "Contact GCERF about partnerships, events or general enquiries.")],
      },
    ],
  },
  {
    id: "more",
    title: "More",
    href: "/more",
    description: "Climate and environmental policy, international cooperation and related resources.",
    items: [],
    groups: [
      {
        title: "Policy & Standards",
        items: [link("policy-standards-international-affairs", "Policy, Standards & International Affairs", "/more/policy-standards-international-affairs")],
      },
    ],
  },
]);

export const utilityNavigation = navigationLinkSchema.array().parse([
  link("search", "Search", "/search"),
]);
