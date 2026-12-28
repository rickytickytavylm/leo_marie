import { picture } from "@/content/covers";
import { notFound } from "next/navigation";
import { posts as entries, route } from "@/content/guides";
import { GuidePage } from "@/components/guides";
import { seo } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return entries.map(({ slug }) => ({ slug }));
}
async function getGuide({ params }: Props) {
  const { slug } = await params;
  return entries.find((g) => g.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const g = await getGuide(props);
  return seo(route(g), g.title, g.description, g.article, picture(g)[0]);
}
export default async function Page(props: Props) {
  return <GuidePage guide={await getGuide(props)} />;
}
