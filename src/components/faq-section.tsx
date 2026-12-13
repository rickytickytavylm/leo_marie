"use client";

import { useRef, useState } from "react";
import { tie } from "@/lib/tie";

export const faqItems: { q: string; a: string }[] = [
  {
    q: "Как вы подбираете реабилитационный центр?",
    a: "Мы анализируем вашу ситуацию: тип зависимости — алкогольная, наркотическая, игровая, а также ПТСР и двойные диагнозы, состояние человека, регион, бюджет и предпочтения по формату — детокс или реабилитация. На основе этого отбираем несколько учреждений из нашей базы проверенных организаций с квалифицированным персоналом и прозрачными условиями.",
  },
  {
    q: "Консультация действительно бесплатная и анонимная?",
    a: "Да. Консультация бесплатна и полностью анонимна: мы не передаём данные в государственные структуры, пациент не встаёт на наркоучёт. Многие учреждения-партнёры также работают анонимно — без постановки на учёт.",
  },
  {
    q: "В чём разница между детоксом и реабилитацией?",
    a: "Детокс — короткий курс на несколько дней: вывод из запоя, снятие ломки и интоксикации под наблюдением. Реабилитация — длительная программа от нескольких месяцев, которая устраняет психологические причины зависимости и учит жить без вещества.",
  },
  {
    q: "Сколько стоит лечение зависимости?",
    a: "Детокс — от 15 000 ₽ в сутки. Реабилитация — от 80 000 ₽ в месяц, курс обычно длится от 3 до 12 месяцев. Точную стоимость подберём под ваш бюджет на бесплатной консультации.",
  },
  {
    q: "Поможете подобрать центр для подростка?",
    a: "Да. Работаем с реабилитационно-образовательным центром для подростков 12–18 лет в Троицке — программа помогает при наркотической, алкогольной и игровой зависимости, а также при сложном поведении. Родители получают сопровождение на всём пути.",
  },
  {
    q: "Лечат ли игровую зависимость и лудоманию?",
    a: "Да. Несколько наших центров работают с игровой зависимостью — в том числе со ставками и онлайн-играми. Программа строится на 12 шагах и работе с психологом.",
  },
  {
    q: "В каких городах у вас есть центры?",
    a: "Центры расположены в Москве и Московской области: Троицкий район, Химки, Новая Москва. Загородные дома обеспечивают изоляцию и спокойную среду для восстановления.",
  },
  {
    q: "Что такое программа «12 шагов»?",
    a: "Это международно признанная методика реабилитации зависимых: пошаговая работа над признанием проблемы, причинами зависимости и возвращением к нормальной жизни. В наших центрах она дополнена психотерапией, телесной терапией и постлечебным сопровождением.",
  },
  {
    q: "Что происходит после выписки из центра?",
    a: "У большинства наших учреждений есть постлечебная программа: специалисты продолжают сопровождать выпускника, проводят поддерживающие встречи и помогают удержать результат. Это снижает риск срыва.",
  },
];

const items = faqItems;

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className={`shrink-0 ${open ? "" : "rotate-180"}`}
    >
      <path d="M6 15L12 9L18 15" stroke="#27292D" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function trimSpacer(spacer: HTMLDivElement | null) {
  if (!spacer || spacer.offsetHeight === 0) return;
  const slack = document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
  const spare = Math.min(spacer.offsetHeight, Math.max(0, slack));
  if (spare > 0) spacer.style.height = `${spacer.offsetHeight - spare}px`;
}

function holdQuestion(button: HTMLButtonElement, spacer: HTMLDivElement | null, locking: { current: boolean }) {
  if (window.matchMedia("(pointer: coarse)").matches) return;
  const top = button.getBoundingClientRect().top;
  const scroller = document.documentElement;
  let lastHeight = scroller.scrollHeight;
  const started = performance.now();
  locking.current = true;
  const lock = () => {
    const delta = lastHeight - scroller.scrollHeight;
    if (spacer && Math.abs(delta) > 0.5) {
      spacer.style.height = `${Math.max(0, spacer.offsetHeight + delta)}px`;
    }
    lastHeight = scroller.scrollHeight;
    const shift = button.getBoundingClientRect().top - top;
    if (Math.abs(shift) > 0.5) window.scrollBy(0, shift);
    if (performance.now() - started < 360) {
      requestAnimationFrame(lock);
      return;
    }
    trimSpacer(spacer);
    locking.current = false;
  };
  requestAnimationFrame(lock);
}

export function FaqSection() {
  const [open, setOpen] = useState(0);
  const spacer = useRef<HTMLDivElement>(null);
  const locking = useRef(false);

  return (
    <section className="px-[120px] [overflow-anchor:none] max-[1439px]:px-4 max-[1439px]:pt-20 md:max-[1439px]:pt-20 min-[1440px]:mt-[106px] min-[1440px]:pb-[80px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: items.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          }),
        }}
      />
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-8 min-[1440px]:gap-[48px]">
        <div className="flex w-full flex-col items-center gap-[10px] text-center">
          <h2 className="text-40 font-medium max-md:text-28 md:max-[1439px]:text-[32px] md:max-[1439px]:leading-[40px]">Частые вопросы</h2>
          <p className="text-[18px] leading-[24px] text-[#737577]">{tie("Отвечаем на вопросы, которые возникают чаще всего")}</p>
        </div>
        <div className="flex w-full max-w-[823px] flex-col gap-[12px]">
          {items.map((item, index) => {
            const expanded = open === index;
            return (
              <div key={item.q} className="overflow-hidden rounded-[16px] border border-[rgba(17,54,105,0.04)] bg-white">
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={(event) => {
                    holdQuestion(event.currentTarget, spacer.current, locking);
                    setOpen(expanded ? -1 : index);
                  }}
                  className="flex min-h-[76px] w-full items-center justify-between gap-4 py-4 pr-4 pl-5 text-left min-[1440px]:py-[24px] min-[1440px]:pr-[24px] min-[1440px]:pl-[28px]"
                >
                  <span className="text-18 leading-[28px] font-medium">{tie(item.q)}</span>
                  <Chevron open={expanded} />
                </button>
                {item.a ? (
                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-[28px] pb-[24px]">
                        <div className="h-px bg-[#dedede] opacity-60" />
                        <p className="pt-[20px] text-16 text-black">{item.a ? tie(item.a) : null}</p>
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
      <div ref={spacer} aria-hidden />
    </section>
  );
}
