import { DecorativeCurve, ReferencePageHero } from "@/components/site/reference-page-hero";
import type { BreadcrumbItem } from "@/components/site/breadcrumbs";
import { siteConfig } from "@/lib/site";

export function PageHeader({
  eyebrow,
  title,
  description,
  showDecorativeCurve = true,
  breadcrumbItems,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  showDecorativeCurve?: boolean;
  breadcrumbItems?: BreadcrumbItem[];
}) {
  const breadcrumbs: BreadcrumbItem[] = breadcrumbItems ?? [
    { label: "Home", href: "/" },
    ...(eyebrow !== title && eyebrow !== siteConfig.name
      ? [{ label: eyebrow }]
      : []),
    { label: title },
  ];

  return (
    <>
      <ReferencePageHero
        title={title}
        description={description}
        breadcrumbs={breadcrumbs}
        className="site-reference-page-hero"
      />
      {showDecorativeCurve ? (
        <div className="overflow-x-clip bg-white pt-4 md:pt-6">
          <DecorativeCurve className="mb-4 h-8 md:mb-6 md:h-12" />
        </div>
      ) : null}
    </>
  );
}
