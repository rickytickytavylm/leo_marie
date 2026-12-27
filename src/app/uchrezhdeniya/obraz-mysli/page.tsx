import { seo, Crumbs, Schema, origin } from "@/lib/seo";
import { CenterFrame } from "@/components/center-frame";
import { CenterPage } from "@/components/center-page";
import { obrazMysliCenter } from "@/content/centers/obraz-mysli";

export const metadata = seo(
  "/uchrezhdeniya/obraz-mysli/",
  "Реабилитационный центр для подростков «Образ Мысли» в Троицке",
  "Реабилитация подростков 14–17 лет в Троицке, Новая Москва: наркотическая, алкогольная и игровая зависимость, сложное поведение. Программа «Пифагора», проживание, 200 000 ₽ в месяц.",
);

export default function ObrazMysliPage() {
  return (
    <CenterFrame ctaTopic={obrazMysliCenter.title}>
      <Crumbs
        items={[
          ["Каталог", "/uchrezhdeniya/"],
          [obrazMysliCenter.title, "/uchrezhdeniya/obraz-mysli/"],
        ]}
      />
      <Schema
        data={{
          "@type": "WebPage",
          url: origin + "/uchrezhdeniya/obraz-mysli/",
          name: obrazMysliCenter.title,
          mainEntity: {
            "@type": "Organization",
            name: obrazMysliCenter.title,
            description: obrazMysliCenter.about.lead,
          },
        }}
      />
      <CenterPage center={obrazMysliCenter} />
    </CenterFrame>
  );
}
