import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Article } from "@/components/Article";
import { projectArticles, projects } from "@/content";
import { largestImageUrl } from "@/content/media";

// Only projects with an article on this site are built
export const dynamicParams = false;

export function generateStaticParams() {
  return projectArticles.map(({ slug }) => ({ slug }));
}

async function getProjectArticle(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  const article = projectArticles.find((entry) => entry.slug === slug);
  const project = projects.find((entry) => entry.slug === slug);
  if (!article || !project) notFound();
  return { article, project };
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { article, project } = await getProjectArticle(params);
  return {
    title: article.title,
    description: project.summary,
    openGraph: { images: [largestImageUrl(project.image)] },
  };
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { article, project } = await getProjectArticle(params);
  return (
    <Article
      {...article}
      description={project.summary}
      tags={project.tags}
      back={{ label: "All projects", href: "/#projects" }}
    />
  );
}
