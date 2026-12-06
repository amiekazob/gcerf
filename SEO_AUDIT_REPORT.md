# GCERF SEO Audit & Implementation Report

- **Site:** Global Climate and Environmental Resilience Foundation (GCERF)
- **Canonical domain:** https://gcerf-int.org
- **Contact:** info@gcerf-int.org
- **Audit date:** 6 December 2026
- **Scope:** Local source, generated metadata and production-build artifacts. No deployment was performed.

## Executive summary

The site now presents GCERF as an organization focused on climate and environmental resilience. SEO work standardizes page titles and descriptions, canonical URLs, social metadata, organization/site structured data, crawl directives and sitemap coverage. The generated sitemap contains **55 canonical public URLs**. 55 page records were checked for title, description and canonical metadata; all checked records have unique titles, descriptions and canonical URLs within the configured length limits.

The site was not deployed. External production crawling, Google Search Console, PageSpeed Insights and rich-result validation were unavailable in this environment. Opening the configured production domain from the browsing tool was not possible, and the local loopback HTTP crawl was blocked; the page-by-page metadata below is taken from built HTML or the same metadata helpers and source records used by generated article routes. This report does not claim Google indexing or live performance scores.

## Initial source audit findings

- The source tree still contained unused Bangladesh Semiconductor Society material, including a chip-style logo component, semiconductor-era image assets and a disabled Semiconductor Insights route.
- The website had already been adapted to GCERF, but technical identity checks needed to be consolidated across shared metadata, page-level SEO, structured data, social previews and crawl files.
- Public editorial content is maintained in static source records, so article metadata and publication dates can be checked against those records without inventing `lastmod` values.
- Several routes intentionally remain disabled or placeholders for future use. They need to stay out of the index until they contain publishable content.
- The implementation preserves the established layouts and page URLs; the SEO work does not replace the site design.

## Audit findings and implementation

### Resolved

- Replaced the former Bangladesh Semiconductor Society identity in the active site configuration and user-facing pages with GCERF’s official name, short name, domain, email and current organizational description.
- Added consistent canonical, Open Graph and Twitter metadata using the configured official domain; descriptions are normalized and capped at 160 characters and titles at 70 characters.
- Added Organization and WebSite JSON-LD in the root layout, including the official logo, foundation email, founder reference and English language.
- Added article-focused metadata and structured data, author information, publication dates, image text/credits where available, social previews and breadcrumbs to article and press-release routes.
- Generated a sitemap from public content and excluded disabled, placeholder, search, newsletter and editorial archive routes that are not currently meant to be indexed.
- Added a robots file that permits public crawling, disallows the API path and points crawlers to the canonical sitemap.
- Removed unused semiconductor-era articles, assets and components from the active source tree. Disabled legacy routes remain unavailable and are not listed in the sitemap.
- Kept sitemap entries free of fabricated lastmod values because the content model has no trustworthy modified timestamps.

### Institutional identity cleanup

- The active UI, SEO metadata, JSON-LD, social metadata, canonical URLs and sitemap use GCERF identity and the official gcerf-int.org domain.
- No semiconductorsociety-bd.org reference remains in active pages, content, SEO configuration, canonicals, redirects or sitemap output.
- Repository text search found no remaining Bangladesh Semiconductor Society branding or semiconductor content in active pages after removing an unused chip-style logo component and the disabled legacy Semiconductor Insights route.
- One external Bangladesh Sangbad Sangstha citation remains in the disappearing-rivers opinion source list. It is an unrelated publisher citation, not the former Bangladesh Semiconductor Society identity, and is preserved as editorial sourcing.
- Old semiconductor articles, BSS-specific images and unused components were removed; no replacement logo or unverified organizational claims were introduced.

### Remaining checks

- No Google Search Console or Bing Webmaster Tools account was available, so ownership, sitemap submission and indexing status were not checked.
- No external keyword-volume research was performed. Topic focus in the page table is an editorial summary, not a search-volume forecast.
- External image and source links were not exhaustively checked for status or rights; retain/verify attribution for externally sourced visuals before publication.
- Only the English site language is declared; no hreflang alternates are configured.
- A phone/tablet viewport-by-viewport visual pass was not performed during this SEO audit. The local source build and generated markup were checked, but mobile usability screenshots still need a browser review.
- The configured production domain did not open in the browsing environment, so domain DNS, TLS, redirects and deployed response headers remain unverified.

## Technical SEO checks

| Check | Result |
|---|---|
| Sitemap | 55 URLs on the configured canonical domain; no disabled routes in sitemap |
| Excluded routes | Search, disabled About pages, organization list, newsletter, articles/events placeholders, publications placeholder and the legacy press/media alias are not indexed; the publications placeholder is explicitly noindex |
| Robots | User-Agent: *; Allow: /; Disallow: /api/; ; Sitemap: https://gcerf-int.org/sitemap.xml |
| Page metadata | 55 sitemap records inspected; 0 title/description/canonical/length/duplicate issues |
| Open Graph and Twitter | All 29 emitted HTML pages include title, description and image/card fields; dynamic articles use the same shared metadata helper |
| Structured data | JSON-LD parsed without errors in 29 emitted HTML pages; semantic validation was not run externally |
| Internal links | 717 local HTML link targets checked against built routes; 0 unresolved targets |
| Image alt text | All image elements in 29 emitted HTML pages include an alt attribute; empty alt is retained for decorative images |
| Image delivery | AVIF/WebP output is configured; remote Unsplash and Wikimedia images now use the Next image optimizer, with a host/path allowlist |
| H1 coverage | 29 prerendered HTML pages have exactly one H1; dynamic article templates are not included in the static H1 count |
| Heading hierarchy | No H1-to-H2/H3 level jumps found in the 29 emitted HTML pages |
| Sitemap modified dates | Omitted because reliable update timestamps are not present in content records |
| Build | pnpm exec next build --webpack passed and generated 51 static pages; default Turbopack build hit an internal PostCSS worker panic in this environment |
| TypeScript | pnpm exec tsc --noEmit passed after regenerating Next build artifacts |
| Lint | pnpm lint passed |
| Deployment | Not performed |

## GCERF keyword strategy

Strategic topic clusters to guide relevant pages and internal links:

- Brand: Global Climate and Environmental Resilience Foundation; GCERF; climate and environmental resilience foundation.
- Climate action: climate resilience, climate adaptation, climate mitigation, climate risk reduction and community-based adaptation.
- Environment and sustainability: environmental protection, environmental sustainability, ecosystem protection and sustainable development.
- Food systems: sustainable agriculture, climate-smart agriculture, sustainable fisheries, resilient food systems and food security.
- Biodiversity and water: biodiversity conservation, ecosystem restoration, nature-based solutions, water security and natural resource management.
- Community resilience and policy: disaster risk reduction, climate vulnerability, climate finance, climate justice and international environmental cooperation.

These are strategic suggestions rather than verified search-volume data. The page table maps each phrase to its actual route and avoids creating artificial keyword pages.

## Page-by-page SEO inventory

The primary and secondary keyword suggestions below are editorial intent mappings from the approved page content. They are not keyword-volume research; avoid applying them outside the pages where the subject is actually covered. Titles, descriptions and canonicals reflect generated build HTML for prerendered pages and the route’s shared metadata helper plus current content record for dynamic article pages.

| Route | SEO title | Meta description | Primary keyword | Secondary keywords | Canonical URL | Indexing |
|---|---|---|---|---|---|---|
| / | Global Climate and Environmental Resilience Foundation \| GCERF | GCERF advances climate and environmental resilience through research, innovation, education, collaboration and sustainable solutions. | Global Climate and Environmental Resilience Foundation | GCERF; climate resilience; environmental sustainability | https://gcerf-int.org | Index, follow |
| /about | About Us \| GCERF | Explore GCERF’s vision, mission, leadership, governance and objectives for climate and environmental resilience. | About GCERF | foundation background; climate and environmental resilience; GCERF mission | https://gcerf-int.org/about | Index, follow |
| /about/governance | Governance \| GCERF | Learn how the Global Climate and Environmental Resilience Foundation brings leadership, expertise and accountability together to support its climate and… | Climate and environmental foundation governance | accountability; institutional leadership; GCERF governance | https://gcerf-int.org/about/governance | Index, follow |
| /projects | Projects & Initiatives \| GCERF | Explore the Global Climate and Environmental Resilience Foundation’s climate and environmental projects and initiatives. | Climate and environmental projects | community action; ecosystem restoration; GCERF initiatives | https://gcerf-int.org/projects | Index, follow |
| /projects/current-projects | Current Projects \| GCERF | Explore current climate and environmental projects and the Foundation programmes they support. | Current community environmental projects | local climate action; environmental protection; GCERF projects | https://gcerf-int.org/projects/current-projects | Index, follow |
| /projects/completed-projects | Completed Projects \| GCERF | Review completed climate and environmental projects, their outcomes and lessons learned. | Completed environmental projects | community environmental action; tree planting; waterway restoration | https://gcerf-int.org/projects/completed-projects | Index, follow |
| /projects/initiatives | Initiatives \| GCERF | Explore GCERF's tree-planting and canal clean-up initiatives supporting greener communities and healthier local waterways. | GCERF climate and environmental initiatives | tree planting; canal clean-up; community resilience | https://gcerf-int.org/projects/initiatives | Index, follow |
| /stay-informed/press-releases | Press Releases \| GCERF | Official announcements, statements and updates from the Global Climate and Environmental Resilience Foundation. | GCERF press releases | official statements; climate action; environmental updates | https://gcerf-int.org/stay-informed/press-releases | Index, follow |
| /get-involved/contact-us | Contact Us \| GCERF | Contact Global Climate and Environmental Resilience Foundation for event participation, partnerships, press enquiries and general questions. | Contact GCERF | GCERF email; foundation enquiries; climate partnerships | https://gcerf-int.org/get-involved/contact-us | Index, follow |
| /about/society | About the Foundation \| GCERF | The Global Climate and Environmental Resilience Foundation is dedicated to addressing climate change, strengthening environmental resilience and advancing… | Environmental resilience foundation | GCERF; environmental sustainability; climate action | https://gcerf-int.org/about/society | Index, follow |
| /about/founder | Our Founder and Chairman \| GCERF | Samiul Alam Shajal, Founder and Chairman of the Global Climate and Environmental Resilience Foundation, on the vision behind GCERF. | Samiul Alam Shajal, GCERF Founder and Chairman | foundation founder; climate resilience vision; environmental sustainability | https://gcerf-int.org/about/founder | Index, follow |
| /about/vision-mission | Vision & Mission \| GCERF | A resilient planet where people and nature thrive together in a sustainable future. | GCERF vision and mission | environmental resilience; sustainable future; GCERF values | https://gcerf-int.org/about/vision-mission | Index, follow |
| /about/objectives | Objectives \| GCERF | The Foundation’s objectives cover climate mitigation and adaptation, environmental protection, community resilience, clean energy, ecosystem restoration,… | GCERF environmental objectives | climate adaptation; ecosystem restoration; sustainable development | https://gcerf-int.org/about/objectives | Index, follow |
| /about/governing-body | Governing Body \| GCERF | The Governing Body of the Global Climate and Environmental Resilience Foundation. | GCERF Governing Body | foundation leadership; accountability; GCERF | https://gcerf-int.org/about/governing-body | Index, follow |
| /programmes | Programmes \| GCERF | Explore GCERF programmes in climate resilience, renewable energy, biodiversity, water security, sustainable cities, research, education, policy and… | Climate resilience programmes | climate adaptation; biodiversity; water security | https://gcerf-int.org/programmes | Index, follow |
| /research/research-areas | Research Areas \| GCERF | Explore the Foundation’s climate and environmental research areas, from climate science and ecosystem restoration to renewable energy, resilience, education… | Climate and environmental research areas | climate science; ecosystem restoration; environmental education | https://gcerf-int.org/research/research-areas | Index, follow |
| /stay-informed | Stay Informed \| GCERF | News and public updates from the Global Climate and Environmental Resilience Foundation. | GCERF news and updates | GCERF updates; climate action; environmental protection | https://gcerf-int.org/stay-informed | Index, follow |
| /stay-informed/news-updates | News \| GCERF | Climate and environmental news from the Global Climate and Environmental Resilience Foundation, covering resilience, sustainability, nature and community… | Climate and environmental news | GCERF updates; climate resilience; environmental protection | https://gcerf-int.org/stay-informed/news-updates | Index, follow |
| /stay-informed/the-good-feed | The Good Feed \| GCERF | Positive, practical stories about climate solutions, environmental learning and cooperation for a more resilient future. | Positive climate and environmental stories | climate solutions; environmental education; community action | https://gcerf-int.org/stay-informed/the-good-feed | Index, follow |
| /stay-informed/voices | Voices \| GCERF | Perspectives on climate resilience and environmental action, grounded in the knowledge and priorities of communities. | Climate resilience voices | climate adaptation; environmental justice; community perspectives | https://gcerf-int.org/stay-informed/voices | Index, follow |
| /stay-informed/opinion | Opinion \| GCERF | Ideas and analysis on climate resilience, environmental justice and sustainable development. | Climate and environmental opinion | climate justice; environmental policy; sustainable development | https://gcerf-int.org/stay-informed/opinion | Index, follow |
| /get-involved | Get Involved \| GCERF | Explore career, internship and partnership information from the Global Climate and Environmental Resilience Foundation. | Get involved in climate action | GCERF careers; internships; partnerships | https://gcerf-int.org/get-involved | Index, follow |
| /get-involved/careers | Careers \| GCERF | Explore career opportunities with the Global Climate and Environmental Resilience Foundation, advancing climate action and environmental sustainability. | Climate and environmental careers | GCERF jobs; climate action; environmental sustainability | https://gcerf-int.org/get-involved/careers | Index, follow |
| /get-involved/internship | Internship Opportunities \| GCERF | Explore internship opportunities with the Global Climate and Environmental Resilience Foundation in climate research, environmental action and sustainable… | Climate and environmental internships | GCERF internship; climate research; environmental action | https://gcerf-int.org/get-involved/internship | Index, follow |
| /get-involved/partner-with-us | Partner with Us \| GCERF | Explore partnerships with the Global Climate and Environmental Resilience Foundation in climate action, environmental research and sustainable development. | Climate and environmental partnerships | GCERF collaboration; climate research; sustainable development | https://gcerf-int.org/get-involved/partner-with-us | Index, follow |
| /more | More \| GCERF | Explore GCERF resources on climate and environmental policy, international cooperation and ways to connect with the Foundation. | GCERF policy and international cooperation | climate policy; environmental governance; international cooperation | https://gcerf-int.org/more | Index, follow |
| /more/policy-standards-international-affairs | Policy, Standards & International Affairs \| GCERF | Explore GCERF’s climate and environmental policy priorities, sustainable development perspectives and international cooperation. | Climate and environmental policy | climate governance; international environmental cooperation; sustainable development | https://gcerf-int.org/more/policy-standards-international-affairs | Index, follow |
| /news/tree-planting-sukhnagari-balijuri-madarganj-jamalpur | 1,500 Trees Planted in Balijuri Union \| GCERF | The Global Climate and Environmental Resilience Foundation planted 1,500 trees in Balijuri Union, beginning the effort in Sukhnagari village. | Tree planting in Sukhnagari, Jamalpur | 1,500 trees; Balijuri Union; community greening | https://gcerf-int.org/news/tree-planting-sukhnagari-balijuri-madarganj-jamalpur | Index, follow |
| /news/tree-planting-binodtongi-madarganj-jamalpur | 1,500 Trees for Koraichara Union, Starting in Binodtongi \| GCERF | The Global Climate and Environmental Resilience Foundation planted 1,500 trees in Koraichara Union, starting in Binodtongi village. | 1,500 trees in Binodtongi, Jamalpur | Koraichara Union; rural tree plantation; Jamalpur greening | https://gcerf-int.org/news/tree-planting-binodtongi-madarganj-jamalpur | Index, follow |
| /news/3000-trees-for-gopalpur-tangail-growing-green-across-four-unions | 3,000 Trees for Gopalpur, Tangail: Across Four Unions \| GCERF | GCERF planted 3,000 trees across Jhawail, Hemnagar, Nagdashimla and Hadira Unions in Gopalpur, starting in Darishya village. | 3,000 trees in Gopalpur, Tangail | tree plantation; Gopalpur unions; community climate action | https://gcerf-int.org/news/3000-trees-for-gopalpur-tangail-growing-green-across-four-unions | Index, follow |
| /news/fazilpur-community-pond-cleanup | Restoring Fazilpur’s Shared Pond \| GCERF | GCERF cleaned the community pond in Fazilpur village, Char Pakerdah Union, Madarganj Upazila, Jamalpur District. | Fazilpur community pond clean-up | community water resources; pond restoration; Jamalpur | https://gcerf-int.org/news/fazilpur-community-pond-cleanup | Index, follow |
| /news/fazilpur-pond-clean-up | Cleaned Pond Supports Daily Needs in Fazilpur \| GCERF | The Foundation cleaned the pond in Fazilpur village, Char Pakerdah Union, Madarganj Upazila, Jamalpur District, supporting local daily needs. | Cleaned pond in Fazilpur, Jamalpur | waterbody restoration; community action; Jamalpur | https://gcerf-int.org/news/fazilpur-pond-clean-up | Index, follow |
| /news/teghuria-canal-clean-up | GCERF Cleans Canal in Teghuria \| GCERF | The Global Climate and Environmental Resilience Foundation cleaned a canal in Teghuria village, Char Pakerdah Union, Madarganj Upazila, Jamalpur District. | Canal clean-up in Teghuria | canal restoration; aquatic plant removal; Jamalpur | https://gcerf-int.org/news/teghuria-canal-clean-up | Index, follow |
| /news/ghughumari-waterway-clean-up | Canal Clean-Up in Ghughumari \| GCERF | GCERF cleaned a canal in Ghughumari village, Char Pakerdah Union, Madarganj Upazila, Jamalpur District, clearing dense aquatic plants from the waterway. | Canal clean-up in Ghughumari | waterway restoration; community clean-up; Jamalpur | https://gcerf-int.org/news/ghughumari-waterway-clean-up | Index, follow |
| /news/darishya-canal-clean-up | Canal Clean-Up in Darishya, Tangail \| GCERF | The Global Climate and Environmental Resilience Foundation carried out a canal clean-up in Darishya, Gopalpur, Tangail. | Canal clean-up in Darishya, Tangail | canal restoration; Gopalpur; community environment | https://gcerf-int.org/news/darishya-canal-clean-up | Index, follow |
| /news/tree-planting-ashulia | GCERF Plants 3,000 Trees in Ashulia \| GCERF | The Global Climate and Environmental Resilience Foundation planted 3,000 trees in the Ashulia area to support local greenery. | Tree planting in Ashulia | community tree planting; urban greenery; climate action | https://gcerf-int.org/news/tree-planting-ashulia | Index, follow |
| /news/comilla-tree-plantation | Tree Planting Is Helping Comilla Grow Greener \| GCERF | The Foundation's tree-planting efforts are helping make Comilla greener and support healthier surroundings for local communities. | Tree plantation in Cumilla | tree planting; Cumilla greening; ecosystem conservation | https://gcerf-int.org/news/comilla-tree-plantation | Index, follow |
| /news/simple-joys-of-childhood-and-the-need-for-a-healthier-environment | A Healthy Environment for Children’s Well-Being \| GCERF | Why protecting the environment also means protecting the spaces where children grow, play and dream. | Healthy environment and children | children’s well-being; environmental health; climate education | https://gcerf-int.org/news/simple-joys-of-childhood-and-the-need-for-a-healthier-environment | Index, follow |
| /news/a-changing-climate-a-changing-childhood-how-environmental-change-affects-children | How Climate Change Is Reshaping Childhood \| GCERF | As climate change reshapes the environments in which children live, play and grow, protecting childhood must become an essential part of building a… | Climate change and childhood | child well-being; climate impacts; environmental education | https://gcerf-int.org/news/a-changing-climate-a-changing-childhood-how-environmental-change-affects-children | Index, follow |
| /news/sandha-river-sustainable-fisheries-climate-resilience | Sandha River Fisheries and Climate Resilience \| GCERF | A field visit to the Sandha River in Banaripara, Barishal, highlights how freshwater ecosystems, fisheries, local livelihoods and climate resilience are… | Sandha River sustainable fisheries | fisheries resilience; river ecosystems; climate adaptation | https://gcerf-int.org/news/sandha-river-sustainable-fisheries-climate-resilience | Index, follow |
| /news/plastic-pollution-in-bangladesh-crisis-beyond-waste-management | Plastic Pollution in Bangladesh: Beyond Waste Management \| GCERF | From clogged urban drains and polluted rivers to threatened coastal ecosystems and emerging microplastic contamination, Bangladesh's plastic crisis demands… | Plastic pollution in Bangladesh | plastic waste; pollution prevention; sustainable waste management | https://gcerf-int.org/news/plastic-pollution-in-bangladesh-crisis-beyond-waste-management | Index, follow |
| /news/disappearing-rivers-of-bangladesh-national-environmental-emergency | Bangladesh’s Disappearing Rivers: An Environmental Emergency \| GCERF | Once celebrated as one of the world’s great riverine nations, Bangladesh is watching its rivers narrow and disappear under pollution, encroachment,… | Disappearing rivers of Bangladesh | river conservation; water governance; Bangladesh environment | https://gcerf-int.org/news/disappearing-rivers-of-bangladesh-national-environmental-emergency | Index, follow |
| /news/cop31-broken-promise-of-climate-justice | COP31 and the Broken Promise of Climate Justice \| GCERF | As the world struggles to confront the escalating climate crisis, the failure to reach a comprehensive political agreement at COP31 has renewed questions about… | COP31 and climate justice | climate negotiations; loss and damage; climate finance | https://gcerf-int.org/news/cop31-broken-promise-of-climate-justice | Index, follow |
| /news/prime-minister-tarique-rahmans-25-crore-tree-initiative | Tarique Rahman’s 25 Crore Tree Initiative \| GCERF | An ambitious national commitment to environmental restoration, biodiversity conservation and a sustainable future for generations to come. | 25 crore tree initiative | tree planting; climate mitigation; environmental policy | https://gcerf-int.org/news/prime-minister-tarique-rahmans-25-crore-tree-initiative | Index, follow |
| /news/hatirjheel-water-quality-how-healthy-is-its-water | Hatirjheel Looks Beautiful, But How Healthy Is Its Water? \| GCERF | Looking beyond the scenic beauty of Dhaka’s iconic urban lake to examine its water quality, ecological health and contribution to the city’s environmental… | Hatirjheel water quality | urban water quality; pollution; water governance | https://gcerf-int.org/news/hatirjheel-water-quality-how-healthy-is-its-water | Index, follow |
| /news/climate-finance-bridging-the-gap-between-commitments-and-action | Climate Finance: Bridging the Gap Between Commitments and… \| GCERF | Climate finance should be judged by whether it reaches vulnerable countries, reflects their priorities and delivers measurable results—not only by the amount… | Climate finance commitments and action | adaptation funding; climate justice; vulnerable countries | https://gcerf-int.org/news/climate-finance-bridging-the-gap-between-commitments-and-action | Index, follow |
| /news/impact-of-climate-change-on-global-fisheries | The Impact of Climate Change on Global Fisheries \| GCERF | Climate change is reshaping marine and freshwater fisheries and aquaculture, putting biodiversity, food security and fishing livelihoods at risk. | Climate change impact on global fisheries | sustainable fisheries; food security; marine ecosystems | https://gcerf-int.org/news/impact-of-climate-change-on-global-fisheries | Index, follow |
| /news/nature-based-solutions-working-with-nature-to-build-resilience | Nature-Based Solutions: Working with Nature to Build… \| GCERF | Nature-Based Solutions can strengthen climate resilience and biodiversity when they are grounded in science, sustained financing and meaningful community… | Nature-based solutions for resilience | ecosystem restoration; community resilience; climate adaptation | https://gcerf-int.org/news/nature-based-solutions-working-with-nature-to-build-resilience | Index, follow |
| /news/the-global-water-crisis-and-the-need-for-water-security | The Global Water Crisis and the Need for Water Security \| GCERF | From the global water crisis to Bangladesh’s rivers, coastlines and communities, securing water is one of our generation’s most urgent responsibilities. | Global water crisis and water security | water security; water resource management; climate resilience | https://gcerf-int.org/news/the-global-water-crisis-and-the-need-for-water-security | Index, follow |
| /news/biodiversity-loss-an-overlooked-global-crisis | Biodiversity Loss: An Overlooked Global Crisis \| GCERF | Biodiversity loss puts food, livelihoods and community safety at risk. Protecting nature also means supporting the people who depend on healthy ecosystems. | Biodiversity loss and conservation | biodiversity conservation; ecosystem resilience; habitat protection | https://gcerf-int.org/news/biodiversity-loss-an-overlooked-global-crisis | Index, follow |
| /news/the-future-of-global-food-security-in-a-changing-climate | The Future of Global Food Security in a Changing Climate \| GCERF | Climate change is reshaping food production and deepening food insecurity. Resilient food systems depend on adaptation, fair financing and support that reaches… | Climate change and global food security | resilient food systems; sustainable agriculture; climate adaptation | https://gcerf-int.org/news/the-future-of-global-food-security-in-a-changing-climate | Index, follow |
| /news/environmental-justice-who-bears-the-cost-of-climate-change | Environmental Justice: Who Bears the Cost of Climate Change? \| GCERF | Climate change affects everyone, but its costs fall unevenly. Environmental justice means accountability, fair climate finance and a meaningful voice for… | Environmental justice and climate change | climate justice; vulnerability; equitable adaptation | https://gcerf-int.org/news/environmental-justice-who-bears-the-cost-of-climate-change | Index, follow |
| /news/healthy-animals-healthy-people-healthy-world-climate-adaptation-matters | Healthy Animals, Healthy People: Climate Adaptation \| GCERF | The banner’s call for healthy animals, healthy people and a healthy world reflects a connected climate challenge. Adaptation protects lives and livelihoods… | Climate adaptation and One Health | animal health; climate resilience; One Health | https://gcerf-int.org/news/healthy-animals-healthy-people-healthy-world-climate-adaptation-matters | Index, follow |
| /stay-informed/press-releases/gcerf-community-led-climate-resilience | GCERF Sets Out Its Commitment to Community-Led Climate… \| GCERF | The Global Climate and Environmental Resilience Foundation will advance climate and environmental resilience through research, education, collaboration and… | GCERF community-led climate resilience | community adaptation; local leadership; environmental resilience | https://gcerf-int.org/stay-informed/press-releases/gcerf-community-led-climate-resilience | Index, follow |
| /stay-informed/press-releases/gcerf-community-tree-planting-waterway-restoration | GCERF Highlights Community Tree Planting and Waterway Cleanups \| GCERF | Local planting and cleanup activities in Jamalpur and Tangail show how community participation can support greener neighbourhoods, healthier waterways and… | GCERF tree planting and waterway restoration | tree plantation; waterway restoration; GCERF community action | https://gcerf-int.org/stay-informed/press-releases/gcerf-community-tree-planting-waterway-restoration | Index, follow |

## Image and performance findings

Static HTML inspection covered 103 image elements: all have alt attributes, 96 are lazy-loaded, 4 are explicitly eager, and 3 use browser-default loading behavior. All 103 now emit responsive optimized source sets. 102 use fill sizing inside their existing layout containers; those containers must keep a fixed height or aspect ratio so space is reserved before the image loads. One image declares intrinsic width and height. The existing Unsplash and attributed Wikimedia photos are unchanged; they now use Next’s optimizer with responsive source sizes and AVIF/WebP formats. The Unsplash and Wikimedia hosts are restricted to the needed source paths. Image payload sizes, LCP, INP, CLS and PageSpeed scores were not measured, so no Core Web Vitals result is claimed.

Two single-hop redirects remain configured for previously used page URLs: the rewritten climate-adaptation article path and the legacy press/media alias. No old BSS-domain redirect or canonical was found in active source. HSTS and other security headers are configured in Next, but their production delivery still needs confirmation at the hosting layer.

## Key implementation files

- lib/site.ts: official GCERF site identity, canonical domain, contact and descriptive copy.
- lib/seo.ts: shared title/description limits, canonical and social metadata fallbacks.
- lib/article-seo.ts: article-specific title and topic handling.
- app/layout.tsx: site-wide metadata and Organization/WebSite structured data.
- app/news/[slug]/page.tsx: article metadata, structured data, canonical, social image, author and breadcrumb context.
- app/stay-informed/press-releases/[slug]/page.tsx: press-release metadata and structured data.
- app/sitemap.ts and app/robots.ts: crawl discovery and indexable route selection.
- next.config.ts: AVIF/WebP output, restricted remote image hosts, URL redirects and security headers.
- components/home/home-hero.tsx, components/home/unlocking-potential-section.tsx, components/home/opinions-preview.tsx, components/site/news-updates-filter.tsx: responsive image delivery without changing the existing photographs or layout.
- content/articles.ts, content/voice-articles.ts, content/news.ts: current article and press-release records.

No dependency was added for this SEO implementation.

## Recommended follow-up

1. Deploy only after review, then confirm HTTPS, canonical host redirects, robots and sitemap from the live domain.
2. Verify ownership and submit https://gcerf-int.org/sitemap.xml in Google Search Console and Bing Webmaster Tools.
3. Crawl the live site for response status, redirect chains, broken links, image alt text, structured-data parsing and mobile rendering.
4. Add reliable content updatedAt fields if accurate lastmod values are desired.
5. Review analytics and query data before expanding the editorial keyword plan.
