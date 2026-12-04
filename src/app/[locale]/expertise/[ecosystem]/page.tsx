import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ecosystemCopy, ecosystems, getEcosystem } from "@/content/expertise";
import { getProduct } from "@/content/products";
import { site } from "@/content/site";
import { alternateLanguages, isLocale, localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export function generateStaticParams() {
  return ecosystems.map((e) => ({ ecosystem: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; ecosystem: string }>;
}): Promise<Metadata> {
  const { locale: raw, ecosystem } = await params;
  const item = getEcosystem(ecosystem);
  if (!item || !isLocale(raw)) return {};
  const locale = raw as Locale;
  const copy = ecosystemCopy(item, locale);
  return {
    title: copy.seoTitle,
    description: copy.seoDescription,
    alternates: {
      canonical: `https://msulemanhussain.com/${locale}/expertise/${ecosystem}`,
      languages: alternateLanguages(`/expertise/${ecosystem}`),
    },
    openGraph: {
      title: copy.seoTitle,
      description: copy.seoDescription,
      url: `https://msulemanhussain.com/${locale}/expertise/${ecosystem}`,
    },
  };
}

export default async function EcosystemPage({
  params,
}: {
  params: Promise<{ locale: string; ecosystem: string }>;
}) {
  const { locale: raw, ecosystem } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = getDictionary(locale);
  const item = getEcosystem(ecosystem);
  if (!item) notFound();
  const copy = ecosystemCopy(item, locale);
  const lp = (path: string) => localePath(locale, path);
  const shippedLabel = locale === "es" ? "Dónde se ve" : "Where this shows up";
  const skillsLabel = locale === "es" ? "Qué entra aquí" : "What sits in this practice";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: copy.seoTitle,
    description: copy.seoDescription,
    url: `${site.url}/${locale}/expertise/${item.slug}`,
    inLanguage: locale,
    isPartOf: { "@type": "WebSite", name: site.name, url: site.url },
    author: { "@type": "Person", name: site.name, url: site.url },
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href={lp("/expertise")} className="text-sm text-bone-dim hover:text-phosphor">
        ← {dict.expertise.eyebrow}
      </Link>
      <h1 className="mt-4 font-display text-4xl font-bold md:text-5xl" style={{ color: item.accent }}>
        {copy.name}
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-bone-dim">{copy.lead}</p>
      <ul className="mt-8 max-w-3xl space-y-3 text-sm text-bone-dim">
        {copy.points.map((point) => (
          <li key={point} className="border-l-2 pl-3" style={{ borderColor: item.accent }}>
            {point}
          </li>
        ))}
      </ul>
      <h2 className="mt-12 font-display text-2xl font-semibold">{shippedLabel}</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {copy.shipped.map((work) => {
          const product = getProduct(work.slug);
          if (!product) return null;
          return (
            <li key={work.slug}>
              <Link
                href={lp(`/products/${work.slug}`)}
                className="block border border-white/10 bg-ink-3 px-4 py-4 hover:border-phosphor"
                style={{ borderLeftColor: item.accent, borderLeftWidth: 3 }}
              >
                <span className="font-display text-lg font-semibold text-bone">{product.name}</span>
                <p className="mt-1 text-sm text-bone-dim">{work.note}</p>
              </Link>
            </li>
          );
        })}
      </ul>
      <h2 className="mt-12 font-display text-2xl font-semibold">{skillsLabel}</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {copy.skills.map((skill) => (
          <li
            key={skill}
            className="border border-white/10 bg-ink-3 px-4 py-4 text-bone"
            style={{ borderLeftColor: item.accent, borderLeftWidth: 3 }}
          >
            {skill}
          </li>
        ))}
      </ul>
      <ul className="mt-10 flex flex-wrap gap-4 text-sm">
        {copy.related.map((link) => (
          <li key={link.href}>
            <Link href={lp(link.href)} className="text-phosphor hover:underline">
              {link.label} →
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
