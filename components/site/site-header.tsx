import { SiteHeaderClient } from "@/components/site/site-header-client";
import { getNavigation } from "@/lib/content";

export async function SiteHeader() {
  const sections = (await getNavigation()).filter(
    (section) => section.id !== "more" && section.id !== "advisory-council",
  );
  const stayInformed = sections.find((section) => section.id === "stay-informed");
  const getInvolved = sections.find((section) => section.id === "get-involved");
  const navbarSections = [
    ...sections.filter(
      (section) => section.id !== "stay-informed" && section.id !== "get-involved",
    ),
    ...(stayInformed ? [stayInformed] : []),
    ...(getInvolved ? [getInvolved] : []),
  ];

  return <SiteHeaderClient sections={navbarSections} />;
}
