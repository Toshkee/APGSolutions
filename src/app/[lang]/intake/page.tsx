import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Cta } from "@/components/apg/Cta";
import { getDictionary } from "@/content";
import { alternates, hasLocale } from "@/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/intake">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { intake } = getDictionary(lang);
  return { title: intake.metaTitle, description: intake.metaDescription, alternates: alternates(lang, "/intake") };
}

// Concept: the home page's form section on its own page, linked from the nav
export default async function IntakePage({ params }: PageProps<"/[lang]/intake">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { cta } = getDictionary(lang);

  return (
    <main id="top" className="pt-(--nav-h) lg:pt-[calc(var(--nav-h)+48px)]">
      <Cta lang={lang} t={cta} />
    </main>
  );
}
