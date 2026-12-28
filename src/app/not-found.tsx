import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
export default function MissingPage(){
  return <main className="min-h-screen bg-[linear-gradient(#d2def3,#fdfdfd_490px)] text-[#27292d]">
    <SiteHeader/>
    <section className="mx-auto mt-32 max-w-[660px] px-5 text-center">
      <h1 className="text-28 font-medium md:text-40">Страница недоступна</h1>
      <p className="mt-4 text-18">Выберите программу в каталоге или оставьте заявку на бесплатный подбор.</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
        <Link className="lime-control rounded-xl px-6 py-4" href="/uchrezhdeniya/">Открыть каталог</Link>
        <Link className="underline underline-offset-4" href="/#zayavka">Подобрать центр</Link>
      </div>
    </section>
  </main>
}
