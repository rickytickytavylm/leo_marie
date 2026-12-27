import { seo, Crumbs, Schema, origin } from "@/lib/seo";
import { CenterFrame } from "@/components/center-frame";
import { CenterPage } from "@/components/center-page";
import { skylabCenter } from "@/content/centers/skylab";

export const metadata = seo(
  "/uchrezhdeniya/skylab/",
  "Реабилитационный центр Skylab в Троицке",
  "Социальная реабилитация в Троицке для взрослых. Программа «12 шагов», условия проживания и стоимость от 80 000 ₽ в месяц.",
);

export default function SkylabCenterPage() {
  return (
    <CenterFrame ctaTopic={skylabCenter.title}>
      <Crumbs
        items={[
          ["Каталог", "/uchrezhdeniya/"],
          [skylabCenter.title, "/uchrezhdeniya/skylab/"],
        ]}
      />
      <Schema
        data={{
          "@type": "WebPage",
          url: origin + "/uchrezhdeniya/skylab/",
          name: skylabCenter.title,
          mainEntity: {
            "@type": "Organization",
            name: skylabCenter.title,
            description: skylabCenter.about.lead,
          },
        }}
      />
      <CenterPage center={skylabCenter} />
    </CenterFrame>
  );
}
