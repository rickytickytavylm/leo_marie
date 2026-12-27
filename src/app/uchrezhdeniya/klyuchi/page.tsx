import { seo, Crumbs, Schema, origin } from "@/lib/seo";
import { CenterFrame } from "@/components/center-frame";
import { CenterPage } from "@/components/center-page";
import { klyuchiCenter } from "@/content/centers/klyuchi";

export const metadata = seo(
  "/uchrezhdeniya/klyuchi/",
  "Реабилитационный центр «Ключи» в Подмосковье",
  "Загородный реабилитационный центр «Ключи» в Подмосковье. Лечение алкогольной, наркотической и игровой зависимости, авторская программа, от 120 000 ₽ в месяц.",
);

export default function KlyuchiCenterPage() {
  return (
    <CenterFrame ctaTopic={klyuchiCenter.title}>
      <Crumbs
        items={[
          ["Каталог", "/uchrezhdeniya/"],
          [klyuchiCenter.title, "/uchrezhdeniya/klyuchi/"],
        ]}
      />
      <Schema
        data={{
          "@type": "WebPage",
          url: origin + "/uchrezhdeniya/klyuchi/",
          name: klyuchiCenter.title,
          mainEntity: {
            "@type": "Organization",
            name: klyuchiCenter.title,
            description: klyuchiCenter.about.lead,
          },
        }}
      />
      <CenterPage center={klyuchiCenter} />
    </CenterFrame>
  );
}
