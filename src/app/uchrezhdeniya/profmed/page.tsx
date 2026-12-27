import { seo, Crumbs, Schema, origin } from "@/lib/seo";
import { CenterFrame } from "@/components/center-frame";
import { CenterPage } from "@/components/center-page";
import { profmedCenter } from "@/content/centers/profmed";

export const metadata = seo(
  "/uchrezhdeniya/profmed/",
  "Детокс-клиника «Профмед» в Химках — вывод из запоя и снятие ломки",
  "Клиника «Профмед» в Химках. Стационар, выезд врача, состав команды и условия обращения при алкогольной и наркотической зависимости.",
);

export default function ProfmedPage() {
  return (
    <CenterFrame ctaTopic={profmedCenter.title}>
      <Crumbs
        items={[
          ["Каталог", "/uchrezhdeniya/"],
          [profmedCenter.title, "/uchrezhdeniya/profmed/"],
        ]}
      />
      <Schema
        data={{
          "@type": "WebPage",
          url: origin + "/uchrezhdeniya/profmed/",
          name: profmedCenter.title,
          mainEntity: {
            "@type": "Organization",
            name: profmedCenter.title,
            description: profmedCenter.about.lead,
          },
        }}
      />
      <CenterPage center={profmedCenter} />
    </CenterFrame>
  );
}
