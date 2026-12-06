import { newsSchema } from "@/content/schema";

export type PressReleaseRecord = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  category: string;
  href: string;
  featured: boolean;
  releaseNumber: string;
  dateline: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
};

export const pressReleaseContent: PressReleaseRecord[] = [
  {
    id: "gcerf-community-led-climate-resilience",
    slug: "gcerf-community-led-climate-resilience",
    title: "GCERF Sets Out Its Commitment to Community-Led Climate Resilience",
    excerpt:
      "The Global Climate and Environmental Resilience Foundation will advance climate and environmental resilience through research, education, collaboration and practical solutions that protect ecosystems and strengthen communities.",
    publishedAt: "2026-12-05",
    category: "Foundation Announcement",
    href: "/stay-informed/press-releases/gcerf-community-led-climate-resilience",
    featured: true,
    releaseNumber: "GCERF-PR-2026-001",
    dateline: "Dhaka, Bangladesh",
    sections: [
      {
        heading: "A mission rooted in resilience",
        paragraphs: [
          "Dhaka, 5 December 2026 — The Global Climate and Environmental Resilience Foundation (GCERF) today reaffirmed its commitment to advancing climate and environmental resilience through scientific research, innovation, education, collaboration and sustainable solutions.",
          "The Foundation’s mission is to support approaches that protect ecosystems, strengthen communities and promote sustainable development. It recognises that climate risks, biodiversity loss, water insecurity and pressure on food systems are interconnected challenges that call for coordinated, long-term responses.",
        ],
      },
      {
        heading: "Connecting knowledge with practical action",
        paragraphs: [
          "GCERF will work to connect evidence and research with practical environmental action. Its areas of focus include climate adaptation and mitigation, ecosystem restoration, biodiversity conservation, water security, sustainable agri-food systems, renewable energy, environmental education and disaster risk reduction.",
          "The Foundation believes solutions are stronger when local knowledge, scientific evidence and inclusive partnerships inform decisions. Collaboration among communities, researchers, educational institutions, civil society, public bodies and responsible businesses can help turn shared priorities into lasting progress.",
        ],
      },
      {
        heading: "Working together for a sustainable future",
        paragraphs: [
          "GCERF welcomes constructive collaboration with organisations and individuals working toward climate resilience and environmental sustainability. Through research, learning and locally grounded initiatives, the Foundation aims to contribute to communities that are better prepared for environmental change and to ecosystems that are better protected.",
          "The Foundation will continue to share updates on its work, priorities and opportunities to engage through its official website.",
        ],
      },
      {
        heading: "About GCERF",
        paragraphs: [
          "The Global Climate and Environmental Resilience Foundation is dedicated to advancing climate and environmental resilience through scientific research, innovation, education, collaboration and sustainable solutions.",
        ],
      },
    ],
  },
  {
    id: "gcerf-community-tree-planting-waterway-restoration",
    slug: "gcerf-community-tree-planting-waterway-restoration",
    title: "GCERF Highlights Community Tree Planting and Waterway Cleanups",
    excerpt:
      "Local planting and cleanup activities in Jamalpur and Tangail show how community participation can support greener neighbourhoods, healthier waterways and environmental stewardship.",
    publishedAt: "2026-12-05",
    category: "Community Action",
    href: "/stay-informed/press-releases/gcerf-community-tree-planting-waterway-restoration",
    featured: false,
    releaseNumber: "GCERF-PR-2026-002",
    dateline: "Dhaka, Bangladesh",
    sections: [
      {
        heading: "Local action for healthier environments",
        paragraphs: [
          "Dhaka, 5 December 2026 — The Global Climate and Environmental Resilience Foundation (GCERF) is highlighting community-led tree planting and waterway cleanup activities as practical ways to care for local environments and build a stronger culture of environmental stewardship.",
          "In Jamalpur and Tangail, Foundation-supported community action has included planting trees along village paths and helping clear ponds and waterways. These efforts bring attention to the role of local participation in caring for shared natural spaces.",
        ],
      },
      {
        heading: "Planting trees where people live and travel",
        paragraphs: [
          "Tree planting along village roads and community spaces can add shade and greenery while encouraging residents to take shared responsibility for saplings and the places around them. In Gopalpur Upazila of Tangail, planting work has extended across several unions, beginning in Darishya village in Jhawail Union.",
          "In Madarganj Upazila of Jamalpur, local planting activities have also taken place in Binodtongi village in Koraichara Union and Sukhnagari village in Balijuri Union.",
        ],
      },
      {
        heading: "Restoring ponds and waterways",
        paragraphs: [
          "Cleanup activities in Jamalpur have focused on community water spaces, including a pond in Fazilpur village and a canal in Teghuria village, both in Char Pakerdah Union. Removing obstructive vegetation and accumulated material can help reopen waterways and make shared spaces more accessible to nearby residents.",
          "GCERF recognises that lasting environmental improvements depend on continued community care. The Foundation encourages residents, local groups and partners to work together to protect planted areas and keep ponds and canals clean over time.",
        ],
      },
      {
        heading: "About GCERF",
        paragraphs: [
          "The Global Climate and Environmental Resilience Foundation works to advance climate and environmental resilience through research, education, collaboration and sustainable solutions that protect ecosystems and strengthen communities.",
        ],
      },
    ],
  },
];

export const news = newsSchema.array().parse([]);
