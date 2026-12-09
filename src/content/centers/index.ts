import { klyuchiCenter } from "@/content/centers/klyuchi";
import { obrazMysliCenter } from "@/content/centers/obraz-mysli";
import { profmedCenter } from "@/content/centers/profmed";
import { skylabCenter } from "@/content/centers/skylab";
import type { CenterPageData } from "@/content/centers/types";

export const centers = {
  klyuchi: klyuchiCenter,
  "obraz-mysli": obrazMysliCenter,
  profmed: profmedCenter,
  skylab: skylabCenter,
} satisfies Record<string, CenterPageData>;

export type CenterSlug = keyof typeof centers;
