import { GuidePage } from "@/components/guides";
import { seo } from "@/lib/seo";
export const metadata = seo(
  "/blog/",
  "Журнал Leo о выборе реабилитации и помощи близким",
  "Статьи о тяге, доверии в семье, подростках и видеоиграх. Практические разборы программ и стоимости реабилитации в Москве и области.",
);
export default function Blog() {
  return <GuidePage />;
}
