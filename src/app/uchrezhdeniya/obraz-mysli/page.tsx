import type { Metadata } from "next";
import { CenterFrame } from "@/components/center-frame";
import { CenterPage } from "@/components/center-page";
import { obrazMysliCenter } from "@/content/centers/obraz-mysli";

export const metadata: Metadata = {
  title: "Реабилитационный центр для подростков «Образ Мысли» в Троицке",
  description:
    "Реабилитация подростков 14–17 лет в Троицке, Новая Москва: наркотическая, алкогольная и игровая зависимость, сложное поведение. Программа «Пифагора», проживание, 200 000 ₽ в месяц.",
};

export default function ObrazMysliPage() {
  return (
    <CenterFrame ctaTopic={obrazMysliCenter.title}>
      <CenterPage center={obrazMysliCenter} />
    </CenterFrame>
  );
}
