import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Article } from "@/components/Article";
import { reflections } from "@/content";
import { largestImageUrl } from "@/content/media";

// Only the reflections that exist are built
export const dynamicParams = false;

export function generateStaticParams() {
  return reflections.map(({ slug }) => ({ slug }));
}

async function getReflection(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  const reflection = reflections.find((entry) => entry.slug === slug);
  if (!reflection) notFound();
  return reflection;
}

export async function generateMetadata({
  params,
}: PageProps<"/reflections/[slug]">): Promise<Metadata> {
  const reflection = await getReflection(params);
  return {
    title: reflection.title,
    description: reflection.description,
    openGraph: { images: [largestImageUrl(reflection.hero)] },
  };
}

export default async function ReflectionPage({
  params,
}: PageProps<"/reflections/[slug]">) {
  const reflection = await getReflection(params);
  return (
    <Article
      {...reflection}
      hero={{ media: reflection.hero, alt: reflection.heroAlt }}
      back={{ label: "All reflections", href: "/#reflections" }}
    />
  );
}
