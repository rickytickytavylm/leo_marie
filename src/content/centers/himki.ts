import type { CenterPageData } from "@/content/centers/types";

const cover = "absolute inset-0";

export const himkiCenter: CenterPageData = {
  title: "Детокс-клиника в Химках",
  region: "Московская область",
  facts: [
    { label: "Направления:", value: "алкоголизм, наркомания", extra: "ещё 2", extraHint: "Игромания и психические расстройства" },
    { label: "Формат:", value: "стационар и на дому" },
    { label: "Выезд:", value: "около 30 минут" },
  ],
  about: {
    lead: "Частная медицинская клиника работает с 1999 года и специализируется на наркологии, психиатрии и психотерапии. Здесь оказывают помощь при алкогольной и наркотической зависимости, а также различных психических расстройствах.",
    rest: "\n\nЛечение строится с учётом состояния пациента и включает медицинскую диагностику, детоксикацию, медикаментозную терапию и психологическую поддержку. При работе с зависимостями применяется комплексный подход, объединяющий медицинскую помощь, психотерапию и последующую социальную адаптацию.\n\nВ команде работают психиатры-наркологи, психотерапевты, клинические психологи и консультанты по зависимости. Клиника также проводит консультации для родственников и оказывает помощь при созависимости.\n\nПредусмотрены амбулаторное лечение, стационарная помощь, реабилитационные программы и выезд врача на дом.",
  },
  amenities: [
    { icon: "rooms", label: "Палаты на 1, 2 и 4" },
    { icon: "therapy", label: "Психотерапия" },
    { icon: "living", label: "Зона отдыха" },
    { icon: "group", label: "Мед. персонал" },
  ],
  schedule: [],
  staff: {
    kind: "people",
    summary: "В команде психиатры\u2011наркологи, психотерапевты, клинические психологи, консультанты по зависимости и врач\u2011реаниматолог.",
    people: [
      {
        name: "Невматулина Румия Захарьяновна",
        role: "Главный врач, психиатр-нарколог, психотерапевт",
        photo: "/centers/himki/staff/nevmatulina.webp",
      },
      {
        name: "Рацко Алексей Андреевич",
        role: "Заместитель президента клиники, клинический психолог, аддиктолог",
        photo: "/centers/himki/staff/ratsko.webp",
      },
      {
        name: "Назаров Иван Дмитриевич",
        role: "Аддиктолог, консультант по химической зависимости",
        photo: "/centers/himki/staff/nazarov.webp",
      },
      {
        name: "Крылова Анна Владимировна",
        role: "Реаниматолог, нарколог, анестезиолог, токсиколог, трансфузиолог",
        photo: "/centers/himki/staff/krylova.webp",
      },
      {
        name: "Бондарева Рита Сергеевна",
        role: "Заместитель главного врача",
        photo: "/centers/himki/staff/bondareva.webp",
      },
      {
        name: "Корхов Марк Сергеевич",
        role: "Руководитель реабилитационного центра, клинический психолог",
        photo: "/centers/himki/staff/korkhov.webp",
      },
    ],
  },
  features: [
    "Анонимно, без учёта",
    "Выезд за 30 минут",
    "Круглосуточно",
    "Медицинская лицензия",
  ],
  gallery: {
    main: { src: "/centers/himki/ward.webp", alt: "Палата стационара", frameClassName: cover },
    topMiddle: { src: "/centers/himki/consult.webp", alt: "Приём врача", frameClassName: cover },
    topRight: { src: "/centers/himki/procedure.webp", alt: "Процедура", frameClassName: cover },
    bottomMiddle: { src: "/centers/himki/dining.webp", alt: "Столовая", frameClassName: cover },
    more: { src: "/centers/himki/lounge.webp", alt: "Зона отдыха", frameClassName: cover },
    moreLabel: "+ 1 фотография",
    photos: [
      { src: "/centers/himki/ward.webp", alt: "Палата стационара" },
      { src: "/centers/himki/ward-single.webp", alt: "Палата" },
      { src: "/centers/himki/consult.webp", alt: "Приём врача" },
      { src: "/centers/himki/procedure.webp", alt: "Процедура" },
      { src: "/centers/himki/dining.webp", alt: "Столовая" },
      { src: "/centers/himki/lounge.webp", alt: "Зона отдыха" },
    ],
  },
};
