import type { Metadata } from "next";
import { Globe2, Mail, MapPin } from "lucide-react";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { ContactForm } from "@/components/site/contact-form";
import { siteConfig } from "@/lib/site";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({
  title: "Contact Us",
  description: `Contact ${siteConfig.name} for event participation, partnerships, press enquiries and general questions.`,
  alternates: { canonical: "/get-involved/contact-us" },
});

const officeAddress = [
  "3/D, Kabbokosh Building",
  "Kawran Bazar, Opposite the Directorate General of Family Planning (DGFP)",
  "Ministry of Health and Family Welfare",
  "Dhaka–1215, Bangladesh",
] as const;

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get Involved"
        title="Start a conversation with GCERF"
        description="Whether you want to collaborate, publish, speak or sponsor, the GCERF team is ready to help."
        showDecorativeCurve={false}
        breadcrumbItems={[
          { label: "Home", href: "/" },
          { label: "Get Involved", href: "/get-involved" },
          { label: "Contact Us" },
        ]}
      />
      <section className="relative overflow-hidden bg-background py-14 sm:py-16">
        <Container className="relative">
          <div className="mx-auto mt-10 grid max-w-5xl gap-8 lg:grid-cols-2">
            <Reveal>
              <aside className="gcerf-glass rounded-[1.5rem] p-6 sm:p-8">
                <h2 className="text-lg font-bold text-foreground">Contact details</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  For event participation, partnerships or press enquiries, email is the fastest way to reach us.
                </p>
                <ul className="mt-5 space-y-5 text-sm leading-relaxed text-muted-foreground">
                  {siteConfig.contact.email ? (
                    <li className="flex items-start gap-3">
                      <Mail className="mt-0.5 size-4 shrink-0 text-[#48875a]" aria-hidden="true" />
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="font-medium text-foreground hover:underline"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </li>
                  ) : null}
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-[#48875a]" aria-hidden="true" />
                    <address className="not-italic">
                      {officeAddress.map((line) => <span key={line} className="block">{line}</span>)}
                    </address>
                  </li>
                  <li className="flex items-start gap-3">
                    <Globe2 className="mt-0.5 size-4 shrink-0 text-[#48875a]" aria-hidden="true" />
                    <a href={siteConfig.url} className="font-medium text-foreground hover:underline">
                      {new URL(siteConfig.url).host}
                    </a>
                  </li>
                </ul>
              </aside>
            </Reveal>
            <Reveal delay={0.08}>
              <ContactForm />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
