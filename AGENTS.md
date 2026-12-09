<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Задачи проекта (актуально на 2025-12)

- **Домен подключён:** `leohelp.ru` (записан в `public/CNAME`). Workflow `pages.yml` при наличии CNAME собирает без basePath. Проверено — сайт отдаётся со стилями по HTTPS. Осталось: `robots.txt`/`sitemap` при желании.
- **Заявки с форм никуда не отправляются** — `submit()` в `src/components/consult-form.tsx` и `src/components/call-request-modal.tsx` только ставит `sent`. Решение: Telegram-бот через бесплатный Cloudflare Worker (прокси POST → Bot API). Делать ПОСЛЕ подключения домена и тестирования.
- **Формулировки про лицензию:** учреждения в основном немедицинские (соцреабилитация, 12 шагов). Партнёр указал на риск — проверить `selection-criteria.tsx` («Медицинская лицензия»), `faq-section.tsx`, `site-footer.tsx`, `metadata` в `layout.tsx`.
- **Новые учреждения:** взрослый центр в Троицке добавлен — карточка + страница `/uchrezhdeniya/skylab` (контент `src/content/centers/skylab.ts`, фото `public/centers/skylab/`). ВНИМАНИЕ: `schedule` там примерный — заменить на настоящий из PDF «ПОНЕДЕЛЬНИК» (файла в репо нет). Осталось добавить: Skylab как отдельный центр со skylabrehab.ru (фото в `skylab-photos/` у заказчика, имена персонала: Челноков, Анисимов, Тихонова, Попова, Устиновский, Данилов, Головин, Иванов, Капустин, Ляхов, Науменко).
