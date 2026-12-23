# Flex — frontend

Мобильное и веб-приложение учебного криптобанка **Flex**: фиатные счета, виртуальные и привязанные карты, переводы, криптопортфель, чат в реальном времени и профиль с верификацией.

- **Рабочая версия (веб):** https://flexbank.online
- **Проверка связки с API и БД:** https://flexbank.online/status
- **Backend и Swagger:** https://flexbank.online/api/v1/docs · [flex-be](https://github.com/dsaveliy/flex-be)

![Frontend CI](https://github.com/dsaveliy/flex-fe/actions/workflows/ci.yml/badge.svg)

## Стек

React 19 · React Native 0.86 · Expo 57 (Expo Router, dev-client + web) · TypeScript 6 · TanStack Query · i18next.

## Основные возможности

- **Счета и карты:** баланс в нескольких валютах, выпуск и управление виртуальными картами, привязка внешних карт (`linked-cards`), история операций и фильтры.
- **Поиск:** полнотекстовый и расширенный поиск по операциям, картам, крипте, новостям и чатам (`/search`, `/find`).
- **Криптораздел:** портфель, обмен, симуляция пополнений и выводы, продукты Earn, настраиваемая сетка виджетов.
- **Чат (WebSocket):** общий канал Lobby, личные сообщения (direct), догрузка истории после переподключения, вложения (фото, PDF) и переводы в чате.
- **Профиль и безопасность:** регистрация, подтверждение email по ссылке, смена email, загрузка аватарки, двухуровневая аутентификация (access/refresh + crypto-сессия), биометрия.
- **Языки интерфейса (i18n):** русский (`ru`), английский (`en`), белорусский (`be`).
- **Онбординг и UI Kit:** интерактивный туториал (`/tutorial`), тёмная и светлая темы, переиспользуемые компоненты (`src/ui/`).

## Структура проекта

| Путь | Назначение |
|---|---|
| `app/` | Экраны и маршрутизация Expo Router (`(auth)`, `(tabs)`, `account`, `profile`, `linked-cards`, `messages`, `search`, `tutorial`, `status`) |
| `src/features/` | Функциональные модули: `auth`, `cards`, `chat`, `crypto`, `home`, `operations`, `search`, `status`, `tutorial` |
| `src/api/` | HTTP- и WebSocket-клиент, типы контракта, TanStack Query-хуки и mock-режим |
| `src/ui/`, `src/theme/` | UI Kit, иконки, токены цветов и типографики |
| `src/i18n/` | Локализация (`ru`, `en`, `be`) и переключатель языка |
| `src/providers/` | Провайдеры аутентификации, чата, валюты отображения и приватности баланса |
| `docs/` | Спецификации экранов и клиентских протоколов |

## Локальная разработка

Нужны Node.js 22 и npm:

```bash
npm ci
cp .env.example .env
npm run web
```

- Без `EXPO_PUBLIC_API_URL` приложение работает на встроенных mock-данных.
- Для подключения к серверу укажите `EXPO_PUBLIC_API_URL=https://flexbank.online/api/v1` (или `http://localhost:8080/api/v1` при локальном запуске Docker) и перезапустите Expo.
- Полный запуск стека (БД + backend + frontend) через Docker описан в [README backend](https://github.com/dsaveliy/flex-be#быстрый-старт).
- Нативная разработка: `npx expo run:ios` / `npx expo run:android`, затем `npx expo start --dev-client` (Expo Go не поддерживается).

## Проверки и сборка

```bash
npm run typecheck
npm test                 # Vitest: валидация, суммы, JWT, словари ru/be/en, веб-сессия (tests/)
node scripts/npm-audit-check.mjs
npm run doctor
npx expo export --platform web --output-dir dist
```

В CI ([ci.yml](.github/workflows/ci.yml)) на каждом PR проверяются `npm run typecheck`, `npm test`, `npm audit` с реестром принятых рисков, Gitleaks и сборка Docker-образа (`flex-web:ci`). Как показать тесты и журналы на защите — [flex-be/docs/demo-tests-and-logs.md](https://github.com/dsaveliy/flex-be/blob/main/docs/demo-tests-and-logs.md).

## Документация

Единая документация проекта ведётся в **`flex-be/docs/`**:

- [Оглавление документации](https://github.com/dsaveliy/flex-be/blob/main/docs/README.md)
- [OpenAPI-контракт](https://github.com/dsaveliy/flex-be/blob/main/api/openapi.yaml)
- [CONTRIBUTING — ветки, PR и ревью](https://github.com/dsaveliy/flex-be/blob/main/CONTRIBUTING.md)
- [Развёртывание и сеть](https://github.com/dsaveliy/flex-be/blob/main/docs/deployment.md)
- [Локальные спецификации экранов и протоколов](docs/README.md)

## Команда

- **Савелий Давыдович** — Team Lead / Product Owner, frontend и интеграция
- **Максим Камыно** — frontend и Technical Writer
- **Родион Храмцов** — backend и DevOps
- **Александр Кукулянский** — backend и QA
