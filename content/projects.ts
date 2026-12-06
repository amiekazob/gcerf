import { Leaf, Waves } from "lucide-react";

export const currentProjects = [
  {
    name: "Community Climate Resilience Initiative",
    programme: "Climate Action & Resilience",
    subProgramme: "Community Adaptation & Resilience",
    status: "Ongoing",
    tint: "#0b3922",
    description:
      "Supports community-led planning and practical action to strengthen resilience to climate risks.",
  },
  {
    name: "Renewable Energy Research Initiative",
    programme: "Renewable Energy & Green Technology",
    subProgramme: "Renewable Energy Research",
    status: "Ongoing",
    tint: "#16434a",
    description:
      "Explores renewable energy and green technology pathways for a lower-carbon future.",
  },
  {
    name: "Forest Restoration Initiative",
    programme: "Biodiversity & Ecosystem Conservation",
    subProgramme: "Forest & Habitat Restoration",
    status: "Ongoing",
    tint: "#304324",
    description:
      "Focuses on forest recovery, habitat protection and biodiversity conservation.",
  },
  {
    name: "Clean Rivers Initiative",
    programme: "Water Security & Blue Ecosystems",
    subProgramme: "River & Waterway Restoration",
    status: "Ongoing",
    tint: "#123f53",
    description:
      "Supports cleaner rivers and the long-term health of waterways and blue ecosystems.",
  },
  {
    name: "Climate-Smart Farming Initiative",
    programme: "Climate-Smart Land & Agriculture",
    subProgramme: "Climate-Smart Agriculture",
    status: "Ongoing",
    tint: "#455027",
    description:
      "Promotes agricultural practices that help farming communities adapt to changing climate conditions.",
  },
  {
    name: "Community Disaster Preparedness Initiative",
    programme: "Disaster Risk Reduction & Preparedness",
    subProgramme: "Local Disaster Preparedness",
    status: "Ongoing",
    tint: "#39422a",
    description:
      "Helps communities prepare for climate-related hazards and strengthen local disaster readiness.",
  },
  {
    name: "Zero Waste Communities Initiative",
    programme: "Sustainable Cities & Circular Economy",
    subProgramme: "Community Waste Reduction",
    status: "Ongoing",
    tint: "#17484a",
    description:
      "Encourages waste reduction, reuse and circular practices in communities.",
  },
  {
    name: "Climate Data & Analytics Initiative",
    programme: "Climate Research & Innovation",
    subProgramme: "Climate Data & Analytics",
    status: "Ongoing",
    tint: "#183b56",
    description:
      "Uses climate data and analysis to support research, planning and evidence-based decisions.",
  },
  {
    name: "Climate Literacy for Everyone",
    programme: "Climate & Environmental Education",
    subProgramme: "Climate & Environmental Education",
    status: "Ongoing",
    tint: "#16434a",
    description:
      "Makes climate and environmental learning more accessible to communities and young people.",
  },
  {
    name: "Climate Policy Research Initiative",
    programme: "Climate Policy & Governance",
    subProgramme: "Climate Policy & Governance",
    status: "Ongoing",
    tint: "#123d30",
    description:
      "Examines climate policy and governance to inform effective environmental action.",
  },
  {
    name: "Climate-Resilient Livelihoods Project",
    programme: "Community Resilience & Sustainable Livelihoods",
    subProgramme: "Resilient Livelihoods",
    status: "Ongoing",
    tint: "#45402a",
    description:
      "Explores livelihood approaches that help communities adapt to climate impacts.",
  },
  {
    name: "Global Climate Partnership Initiative",
    programme: "International Cooperation & Sustainable Development",
    subProgramme: "Global Climate Partnerships",
    status: "Ongoing",
    tint: "#19434a",
    description:
      "Builds collaboration around climate resilience and sustainable development.",
  },
] as const;

export const completedProjects = [
  {
    name: "From One Sapling to 3,000 Trees: Cumilla's Green Story",
    programme: "Biodiversity & Ecosystem Conservation",
    location: "Cumilla",
    image: "/images/comilla-tree-plantation.jpg",
    imageAlt: "A green, tree-filled landscape in Bangladesh",
    description:
      "A tree-planting effort in Cumilla grew into a wider commitment to a greener landscape, with 3,000 trees planted.",
  },
  {
    name: "Ashulia Plants 3,000 Trees for a Greener Future",
    programme: "Climate Action & Resilience",
    location: "Ashulia",
    image: "/images/ashulia-tree-planting.jpg",
    imageAlt: "Community members planting a young tree together",
    description:
      "GCERF members planted 3,000 trees in the Ashulia area to support local greenery and encourage care for the environment.",
  },
  {
    name: "A Cleaner Pond for Everyday Life in Fazilpur",
    programme: "Water Security & Blue Ecosystems",
    location: "Fazilpur",
    image: "/images/fazilpur-pond-cleanup-community-photo.png",
    imageAlt: "Children standing in the cleaned pond in Fazilpur, Jamalpur",
    description:
      "The pond clean-up helped restore access for bathing and washing clothes, while water for cooking should be treated before use.",
  },
  {
    name: "Restoring the Teghuria Canal",
    programme: "Water Security & Blue Ecosystems",
    location: "Teghuria, Char Pakerdah Union, Madarganj, Jamalpur",
    image: "/images/teghuria-canal-cleanup.png",
    imageAlt: "A canal covered with floating aquatic plants in Teghuria, Jamalpur",
    description:
      "GCERF cleaned the canal in Teghuria, clearing dense aquatic plants as part of local waterway restoration.",
  },
  {
    name: "Cleaning the Ghughumari Canal",
    programme: "Water Security & Blue Ecosystems",
    location: "Ghughumari, Char Pakerdah Union, Madarganj, Jamalpur",
    image: "/images/ghughumari-waterway-cleanup.png",
    imageAlt: "A waterway covered with floating aquatic plants beneath a bridge in Ghughumari",
    description:
      "GCERF carried out a canal clean-up in Ghughumari, helping restore open water and support a cleaner shared environment.",
  },
  {
    name: "A Fresh Start for the Darishya Canal",
    programme: "Water Security & Blue Ecosystems",
    location: "Darishya, Tangail",
    image: "/images/darishya-canal-cleanup.jpg",
    imageAlt: "A canal bordered by trees and green vegetation in Darishya",
    description:
      "GCERF carried out a canal clean-up in Darishya village to support a healthier local waterway.",
  },
  {
    name: "1,500 Trees for Balijuri Union, Starting in Sukhnagari",
    programme: "Biodiversity & Ecosystem Conservation",
    location: "Balijuri Union, Madarganj, Jamalpur",
    image: "/images/jamalpur-sukhnagari-tree-planting.png",
    imageAlt: "Young saplings supported by bamboo stakes along a grassy path in Sukhnagari, Jamalpur",
    description:
      "GCERF planted 1,500 trees in Balijuri Union, beginning the effort in Sukhnagari village.",
  },
  {
    name: "1,500 Trees for Koraichara Union, Starting in Binodtongi",
    programme: "Biodiversity & Ecosystem Conservation",
    location: "Koraichara Union, Madarganj, Jamalpur",
    image: "/images/jamalpur-madarganj-tree-planting.png",
    imageAlt: "Young trees planted along a village path beside farmland in Binodtongi, Jamalpur",
    description:
      "GCERF planted 1,500 trees in Koraichara Union, starting in Binodtongi village along a rural path beside farmland.",
  },
  {
    name: "From Darishya to Four Unions: 3,000 Trees for Gopalpur",
    programme: "Biodiversity & Ecosystem Conservation",
    location: "Gopalpur Upazila, Tangail",
    image: "/images/tangail-gopalpur-tree-planting.png",
    imageAlt: "Green trees and vegetation at a tree-planting site in Gopalpur, Tangail",
    description:
      "GCERF planted 3,000 trees across Jhawail, Hemnagar, Nagdashimla and Hadira Unions, beginning in Darishya village in Jhawail Union.",
  },
] as const;

export const initiatives = [
  {
    label: "Tree Plantation",
    title: "Plant Trees, Grow a Greener Future",
    description:
      "Community-led tree planting expands local green cover and supports healthier, more resilient places.",
    icon: Leaf,
    artwork: "from-emerald-950 via-green-800 to-lime-600",
  },
  {
    label: "Canal Clean-Up",
    title: "Clear Canals, Restore Local Waterways",
    description:
      "Clearing aquatic plants helps reopen waterways and supports cleaner environments for nearby communities.",
    icon: Waves,
    artwork: "from-sky-950 via-teal-800 to-emerald-600",
  },
] as const;
