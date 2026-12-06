import type { Article } from "@/content/schema";

const articleSeoTitles: Record<string, string> = {
  "3000-trees-for-gopalpur-tangail-growing-green-across-four-unions":
    "3,000 Trees for Gopalpur, Tangail: Across Four Unions",
  "simple-joys-of-childhood-and-the-need-for-a-healthier-environment":
    "A Healthy Environment for Children’s Well-Being",
  "a-changing-climate-a-changing-childhood-how-environmental-change-affects-children":
    "How Climate Change Is Reshaping Childhood",
  "sandha-river-sustainable-fisheries-climate-resilience":
    "Sandha River Fisheries and Climate Resilience",
  "plastic-pollution-in-bangladesh-crisis-beyond-waste-management":
    "Plastic Pollution in Bangladesh: Beyond Waste Management",
  "disappearing-rivers-of-bangladesh-national-environmental-emergency":
    "Bangladesh’s Disappearing Rivers: An Environmental Emergency",
  "prime-minister-tarique-rahmans-25-crore-tree-initiative":
    "Tarique Rahman’s 25 Crore Tree Initiative",
  "healthy-animals-healthy-people-healthy-world-climate-adaptation-matters":
    "Healthy Animals, Healthy People: Climate Adaptation",
};

export function getArticleSeoTitle(article: Article) {
  const mappedTitle = articleSeoTitles[article.slug];
  if (mappedTitle) return mappedTitle;
  if (article.title.length <= 62) return article.title;

  const excerpt = article.title.slice(0, 61);
  const wordEnd = excerpt.lastIndexOf(" ");
  return `${article.title.slice(0, wordEnd >= 45 ? wordEnd : 61).trimEnd()}…`;
}

export function getArticleSeoTags(article: Article) {
  return [...new Set([article.kicker.trim()])];
}

export function getArticleSection(article: Article) {
  if (article.editorialType === "opinion") return "Opinion";
  return article.kicker;
}
