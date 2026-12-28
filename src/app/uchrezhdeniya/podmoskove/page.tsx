import { seo, Crumbs, Schema, origin } from "@/lib/seo";
import { CenterFrame } from "@/components/center-frame";
import { CenterPage } from "@/components/center-page";
import { podmoskoveCenter } from "@/content/centers/podmoskove";

export const metadata = seo(
  "/uchrezhdeniya/podmoskove/",
  "Реабилитационный центр в Подмосковье",
  "Загородный реабилитационный центр в Подмосковье. Лечение алкогольной, наркотической и игровой зависимости, авторская программа, от 120 000 ₽ в месяц.",
);

export default function RegionalCenterPage() {
  return (
    <CenterFrame ctaTopic={podmoskoveCenter.title}>
      <Crumbs
        items={[
          ["Каталог", "/uchrezhdeniya/"],
          [podmoskoveCenter.title, "/uchrezhdeniya/podmoskove/"],
        ]}
      />
      <Schema
        data={{
          "@type": "WebPage",
          url: origin + "/uchrezhdeniya/podmoskove/",
          name: podmoskoveCenter.title,
          mainEntity: {
            "@type": "Organization",
            name: podmoskoveCenter.title,
            description: podmoskoveCenter.about.lead,
          },
        }}
      />
      <CenterPage center={podmoskoveCenter} />
    </CenterFrame>
  );
}
