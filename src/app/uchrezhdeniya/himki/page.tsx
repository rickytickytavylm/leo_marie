import { seo, Crumbs, Schema, origin } from "@/lib/seo";
import { CenterFrame } from "@/components/center-frame";
import { CenterPage } from "@/components/center-page";
import { himkiCenter } from "@/content/centers/himki";

export const metadata = seo(
  "/uchrezhdeniya/himki/",
  "Детокс-клиника в Химках — вывод из запоя и снятие ломки",
  "Клиника в Химках. Стационар, выезд врача, состав команды и условия обращения при алкогольной и наркотической зависимости.",
);

export default function HimkiPage() {
  return (
    <CenterFrame ctaTopic={himkiCenter.title}>
      <Crumbs
        items={[
          ["Каталог", "/uchrezhdeniya/"],
          [himkiCenter.title, "/uchrezhdeniya/himki/"],
        ]}
      />
      <Schema
        data={{
          "@type": "WebPage",
          url: origin + "/uchrezhdeniya/himki/",
          name: himkiCenter.title,
          mainEntity: {
            "@type": "Organization",
            name: himkiCenter.title,
            description: himkiCenter.about.lead,
          },
        }}
      />
      <CenterPage center={himkiCenter} />
    </CenterFrame>
  );
}
