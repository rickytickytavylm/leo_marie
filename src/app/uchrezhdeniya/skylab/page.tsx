import type { Metadata } from "next";
import { CenterFrame } from "@/components/center-frame";
import { CenterPage } from "@/components/center-page";
import { skylabCenter } from "@/content/centers/skylab";

export const metadata: Metadata = {
  title: "Реабилитационный центр Skylab в Троицке — анонимная реабилитация",
  description:
    "Анонимная социальная реабилитация Skylab в Троицком районе, Московская область. Программа 12 шагов при наркотической, алкогольной и игровой зависимости, от 80 000 ₽ в месяц.",
};

export default function SkylabCenterPage() {
  return (
    <CenterFrame ctaTopic={skylabCenter.title}>
      <CenterPage center={skylabCenter} />
    </CenterFrame>
  );
}
