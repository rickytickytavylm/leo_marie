import Link from "next/link";
import { CenterPhoto, type CenterSlide } from "@/components/center-photo";
import { tie } from "@/lib/tie";

export type CenterKind = "rehab" | "detox";
export type CenterDependency = "alco" | "narco" | "game";

export type CatalogCenter = {
  title: string;
  titleLines: [string, string];
  course: string;
  price?: string;
  slides: CenterSlide[];
  kind: CenterKind;
  dependencies: CenterDependency[];
  teen: boolean;
  aftercare: boolean;
  badge?: { label: string; className: string };
  href?: string;
  place?: string;
};

export const catalogCenters: CatalogCenter[] = [
  {
    title: "Реабилитационный центр в Троицке",
    titleLines: ["Реабилитационный центр", "в Троицке"],
    course: "Курс от 3 до 12 месяцев",
    place: "Новая Москва",
    slides: [
      { src: "/centers/troitsk/house.webp", className: "cover" },
      { src: "/centers/troitsk/pool.webp", className: "cover" },
      { src: "/centers/troitsk/dining.webp", className: "cover" },
      { src: "/centers/troitsk/bedroom.webp", className: "cover" },
    ],
    kind: "rehab",
    dependencies: ["alco", "narco", "game"],
    teen: false,
    aftercare: true,
    href: "/uchrezhdeniya/troitsk",
  },
  {
    title: "Реабилитационный центр для подростков в Троицке",
    titleLines: ["Реабилитационный центр", "для подростков в Троицке"],
    course: "Курс от 1 месяца",
    place: "Новая Москва",
    slides: [
      { src: "/centers/podrostki/house.webp", className: "cover" },
      { src: "/centers/podrostki/attic.webp", className: "cover" },
      { src: "/centers/podrostki/room.webp", className: "cover" },
      { src: "/centers/podrostki/living.webp", className: "cover" },
    ],
    kind: "rehab",
    dependencies: ["alco", "narco", "game"],
    teen: true,
    aftercare: true,
    badge: { label: "Подходит для подростков", className: "bg-[#e1f300]" },
    href: "/uchrezhdeniya/podrostki",
  },
  {
    title: "Реабилитационный центр в Подмосковье",
    titleLines: ["Реабилитационный центр", "в Подмосковье"],
    course: "Курс от 3 до 9 месяцев",
    price: "от 120 000 ₽ / мес",
    place: "Подмосковье",
    slides: [
      { src: "/centers/podmoskove/single.webp", className: "cover" },
      { src: "/centers/podmoskove/pool.webp", className: "cover" },
      { src: "/centers/podmoskove/group.webp", className: "cover" },
      { src: "/centers/podmoskove/dining.webp", className: "cover" },
    ],
    kind: "rehab",
    dependencies: ["alco", "narco", "game"],
    teen: false,
    aftercare: true,
    href: "/uchrezhdeniya/podmoskove",
  },
  {
    title: "Детокс-клиника в Химках",
    titleLines: ["Детокс-клиника", "в Химках"],
    course: "Курс от 3 до 5 дней",
    price: "от 15 000 ₽ / сутки",
    place: "Московская область",
    slides: [
      { src: "/centers/himki/ward.webp", className: "cover" },
      { src: "/centers/himki/consult.webp", className: "cover" },
      { src: "/centers/himki/procedure.webp", className: "cover" },
      { src: "/centers/himki/dining.webp", className: "cover" },
    ],
    kind: "detox",
    dependencies: ["alco", "narco", "game"],
    teen: false,
    aftercare: false,
    badge: { label: "Медицинское наблюдение 24/7", className: "bg-[#deeaff]" },
    href: "/uchrezhdeniya/himki",
  },
];

export function CenterCard({ center }: { center: CatalogCenter }) {
  const className = "relative block w-full drop-shadow-[0px_8px_10px_rgba(91,90,90,0.08)]";
  const card = (
    <div className="relative h-[494px] w-full md:h-[534px]">
      <div className="absolute top-0 right-0 left-0 h-[360px] overflow-hidden rounded-tl-[14px] rounded-tr-[14px] bg-white md:h-[400px]">
        <CenterPhoto
          slides={center.slides}
          frameClassName="bottom-0"
          badge={
            center.badge ? (
              <span
                className={`absolute bottom-0 left-0 z-30 flex h-[28px] items-center rounded-tr-[14px] pt-[6px] pr-[10px] pb-[2px] pl-[12px] text-[13px] leading-[20px] whitespace-nowrap text-[#27292d] ${center.badge.className}`}
              >
                {center.badge.label}
              </span>
            ) : null
          }
        />
      </div>
      <div className="absolute top-[332px] right-0 left-0 z-20 md:top-[372px]">
        <div className="h-[28px]" />
        <div className="flex flex-col gap-[8px] rounded-bl-[14px] rounded-br-[14px] bg-white px-[12px] pt-[8px] pb-[14px] text-[#27292d]">
          <h2 className="w-[283px] max-w-full text-[22px] leading-[28px] font-medium">
            <span className="block">{tie(center.titleLines[0])}</span>
            <span className="block">{tie(center.titleLines[1])}</span>
          </h2>
          <div className="flex w-full flex-col text-[16px] leading-[24px]">
            <p>{center.place ?? "Московская область"}</p>
            <p className="opacity-50">{tie(center.course)}</p>
          </div>
        </div>
      </div>
    </div>
  );

  if (!center.href) return <article className={className}>{card}</article>;
  return (
    <Link href={center.href} className={className}>
      {card}
    </Link>
  );
}
