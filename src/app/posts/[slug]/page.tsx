import { Redirect, redirectMetadata } from "@/components/Redirect";
import { reflections } from "@/content";

export const metadata = redirectMetadata;
export const dynamicParams = false;

export function generateStaticParams() {
  return reflections.map((reflection) => ({ slug: reflection.slug }));
}

export default async function PostRedirect({
  params,
}: PageProps<"/posts/[slug]">) {
  const { slug } = await params;
  return <Redirect to={`/reflections/${slug}/`} />;
}
