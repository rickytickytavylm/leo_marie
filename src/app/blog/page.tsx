import { GuidePage } from "@/components/guides";
import { seo } from "@/lib/seo";
export const metadata = seo(
  "/blog/",
  "Блог о выборе реабилитации и помощи близким",
  "Разбор расходов, проверка договоров и подготовка к выписке. Практические материалы Leo для семей в Москве и области.",
);
export default function Blog() {
  return <GuidePage />;
}
