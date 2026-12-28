import { seo, Crumbs, Schema, origin } from "@/lib/seo";
import { CenterFrame } from "@/components/center-frame";
import { CenterPage } from "@/components/center-page";
import { troitskCenter } from "@/content/centers/troitsk";

export const metadata = seo(
  "/uchrezhdeniya/troitsk/",
  "Реабилитационный центр в Троицке",
  "Социальная реабилитация в Троицке для взрослых. Программа «12 шагов», условия проживания и стоимость от 80 000 ₽ в месяц.",
);

export default function TroitskCenterPage() {
  return (
    <CenterFrame ctaTopic={troitskCenter.title}>
      <Crumbs
        items={[
          ["Каталог", "/uchrezhdeniya/"],
          [troitskCenter.title, "/uchrezhdeniya/troitsk/"],
        ]}
      />
      <Schema
        data={{
          "@type": "WebPage",
          url: origin + "/uchrezhdeniya/troitsk/",
          name: troitskCenter.title,
          mainEntity: {
            "@type": "Organization",
            name: troitskCenter.title,
            description: troitskCenter.about.lead,
          },
        }}
      />
      <CenterPage center={troitskCenter} />
    </CenterFrame>
  );
}
