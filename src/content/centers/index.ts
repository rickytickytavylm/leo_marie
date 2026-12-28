import { podmoskoveCenter } from "@/content/centers/podmoskove";
import { teenCenter } from "@/content/centers/podrostki";
import { himkiCenter } from "@/content/centers/himki";
import { troitskCenter } from "@/content/centers/troitsk";
import type { CenterPageData } from "@/content/centers/types";

export const centers = {
  podmoskove: podmoskoveCenter,
  "podrostki": teenCenter,
  himki: himkiCenter,
  troitsk: troitskCenter,
} satisfies Record<string, CenterPageData>;

export type CenterSlug = keyof typeof centers;
