import type { Guide } from "./guides";
const pictures: Record<string, [string,string]> = {
  "tyaga-posle-vozvrashcheniya":["/journal/route.webp","Вечерняя улица с фонарями на закате"],
  "kak-razgovarivat-posle-reabilitacii":["/journal/talk.webp","Рука у освещённой солнцем занавески"],
  "podrostok-i-videoigry":["/journal/games.webp","Силуэт за ноутбуком в тёмной комнате"],
  "kak-vybrat-reabilitacionnyj-centr":["/journal/choice.webp","Дом за ветвями деревьев в вечернем свете"],
  "stoimost-reabilitacii":["/journal/price.webp","Платёжный терминал с длинным чеком на жёлтом фоне"],
  "detoks-i-reabilitaciya":["/journal/morning.webp","Открытая дверь с видом на море"],
};
export const picture=(g:Guide)=>pictures[g.slug]??["/brand/og-image.png","Журнал Leo"];
