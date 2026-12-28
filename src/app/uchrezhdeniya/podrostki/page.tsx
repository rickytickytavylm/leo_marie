import { seo, Crumbs, Schema, origin } from "@/lib/seo";
import { CenterFrame } from "@/components/center-frame";
import { CenterPage } from "@/components/center-page";
import { teenCenter } from "@/content/centers/podrostki";

export const metadata = seo(
  "/uchrezhdeniya/podrostki/",
  "Реабилитационный центр для подростков в Троицке",
  "Реабилитация подростков 14–17 лет в Троицке, Новая Москва: наркотическая, алкогольная и игровая зависимость, сложное поведение. Учебное сопровождение, проживание, 200 000 ₽ в месяц.",
);

export default function TeenPage() {
  return (
    <CenterFrame ctaTopic={teenCenter.title}>
      <Crumbs
        items={[
          ["Каталог", "/uchrezhdeniya/"],
          [teenCenter.title, "/uchrezhdeniya/podrostki/"],
        ]}
      />
      <Schema
        data={{
          "@type": "WebPage",
          url: origin + "/uchrezhdeniya/podrostki/",
          name: teenCenter.title,
          mainEntity: {
            "@type": "Organization",
            name: teenCenter.title,
            description: teenCenter.about.lead,
          },
        }}
      />
      <CenterPage center={teenCenter} />
    </CenterFrame>
  );
}
