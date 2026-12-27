import Link from "next/link";
import { type Guide, posts, route, sources, topics } from "@/content/guides";
import { centers } from "@/content/centers";
import { Crumbs, origin, Schema } from "@/lib/seo";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";

export function GuideLinks({
  items = topics,
  heading = "По какой теме нужна помощь?",
}: {
  items?: Guide[];
  heading?: string;
}) {
  return (
    <section className="mx-auto mt-20 max-w-[1232px] px-4">
      <h2 className="text-28 font-medium md:text-40">{heading}</h2>
      <div className="mt-7 grid gap-3 md:grid-cols-2">
        {items.map((g) => (
          <Link
            key={g.slug}
            href={route(g)}
            className="flex items-center justify-between gap-5 rounded-2xl bg-[#eef2f9] px-5 py-5 text-18 font-medium transition-colors hover:bg-[#dce7fa] md:px-7 md:text-24"
          >
            {g.article ? g.title : g.label}
            <span aria-hidden>↗</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
export function GuidePage({ guide: g }: { guide?: Guide }) {
  const title = g?.title ?? "Блог Leo для семей";
  const path = g ? route(g) : "/blog/";
  const url = origin + path;
  const blog: [string, string] = ["Блог", "/blog/"];
  const list = g
    ? g.centers.map((k) => [centers[k].title, "/uchrezhdeniya/" + k + "/"])
    : posts.map((p) => [p.title, route(p)]);
  return (
    <>
      <main className="mx-auto max-w-[1440px] bg-[linear-gradient(#d2def3,#fdfdfd_420px)] pb-12 text-[#27292d]">
        <SiteHeader />
        <Crumbs
          items={
            g
              ? g.article
                ? [blog, [g.label, path]]
                : [[g.label, path]]
              : [blog]
          }
        />
        <Schema
          data={{
            "@type": g ? (g.article ? "Article" : "WebPage") : "CollectionPage",
            "@id": url + "#page",
            url,
            name: title,
            ...(g?.article
              ? {
                  headline: title,
                  author: { "@id": origin + "/#org" },
                  mainEntityOfPage: url,
                }
              : {}),
            publisher: { "@id": origin + "/#org" },
            isPartOf: { "@id": origin + "/#site" },
            inLanguage: "ru",
            description: g?.description,
          }}
        />
        <Schema
          data={{
            "@type": "ItemList",
            itemListElement: list.map(([name, href], i) => ({
              "@type": "ListItem",
              position: i + 1,
              name,
              url: origin + href,
            })),
          }}
        />
        <div className="mx-auto mt-10 max-w-[1232px] px-4 md:mt-16">
          <h1 className="max-w-[930px] text-[32px] leading-[1.1] font-medium tracking-[-0.025em] md:text-[54px]">
            {title}
          </h1>
          <p className="mt-6 max-w-[760px] text-[18px] leading-[1.55] text-[#414c60] md:text-[21px]">
            {g?.intro ??
              "Как сравнить программы, рассчитать расходы и подготовиться к разговору со специалистом. Материалы редакции Leo для тех, кто ищет помощь себе или близкому."}
          </p>
          {g ? (
            <div className="mt-12 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_356px] lg:gap-16">
              <article className="max-w-[745px] space-y-9">
                {g.sections.map(([h, p]) => (
                  <section key={h}>
                    <h2 className="text-24 font-medium md:text-28">{h}</h2>
                    <p className="mt-3 text-[18px] leading-[1.65]">{p}</p>
                  </section>
                ))}
                <section className="rounded-[20px] bg-[#eef2f9] p-6 md:p-8">
                  <h2 className="text-24 font-medium">
                    Три вопроса для первого звонка
                  </h2>
                  <ol className="mt-4 list-decimal space-y-3 pl-5 text-18">
                    {g.questions.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ol>
                </section>
                {g.sources.length > 0 && (
                  <section>
                    <h2 className="text-18 font-medium">
                      Источники и проверка сведений
                    </h2>
                    {g.sources.map((k) => (
                      <a
                        key={k}
                        className="mt-2 block text-16 text-[#34568e] underline underline-offset-4"
                        href={sources[k][1]}
                      >
                        {sources[k][0]}
                      </a>
                    ))}
                  </section>
                )}
                <p className="text-16 text-[#596379]">
                  Материал подготовила редакция Leo. Сервис помогает сравнить
                  учреждения и не оказывает медицинскую помощь.{" "}
                  <Link className="underline" href="/#recovery">
                    О приложении Leo Recovery
                  </Link>
                </p>
              </article>
              <aside className="rounded-[20px] border border-[#d6deea] bg-white p-6">
                <h2 className="text-24 font-medium">В каталоге Leo</h2>
                {g.centers.map((k) => (
                  <Link
                    className="mt-4 block border-t border-[#e1e6ef] pt-4 text-18 font-medium hover:underline"
                    key={k}
                    href={"/uchrezhdeniya/" + k + "/"}
                  >
                    {centers[k].title} ↗
                    <span className="mt-1 block text-16 font-normal text-[#55627a]">
                      {centers[k].facts.find((f) => f.label === "Стоимость:")
                        ?.value ?? "Уточнить стоимость в клинике"}
                    </span>
                  </Link>
                ))}
                <p className="my-5 text-[15px] leading-5 text-[#52617a]">
                  Цены указаны по данным каталога. Подбор для семьи бесплатный.
                </p>
                <Link
                  href="/#zayavka"
                  className="lime-control flex min-h-12 items-center justify-center rounded-xl p-3 font-medium"
                >
                  Подобрать центр
                </Link>
                <Link
                  href="/uchrezhdeniya/"
                  className="mt-4 block text-center text-16 underline"
                >
                  Все учреждения
                </Link>
              </aside>
            </div>
          ) : (
            <div className="mt-10 divide-y divide-[#d4deed]">
              {posts.map((p) => (
                <Link
                  key={p.slug}
                  href={route(p)}
                  className="block max-w-[860px] py-7"
                >
                  <h2 className="text-28 font-medium hover:underline">
                    {p.title} ↗
                  </h2>
                  <p className="mt-3 text-18 text-[#516079]">{p.description}</p>
                </Link>
              ))}
            </div>
          )}
        </div>
        <GuideLinks
          items={g && !g.article ? posts : topics}
          heading={g && !g.article ? "Материалы для семьи" : "Выбор программы"}
        />
      </main>
      <SiteFooter />
    </>
  );
}
