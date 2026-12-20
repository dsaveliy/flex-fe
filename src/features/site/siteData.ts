export type TeamMember = {
  id: string;
  name: string;
  short: string;
  role: string;
  area: string;
  gradient: string;
  quote: string;
  bio: string;
  modules: string[];
  stack: string[];
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'saveliy',
    name: 'Савелий Давыдович',
    short: 'СД',
    role: 'Team Lead / Product Owner',
    area: 'Frontend & Интеграция',
    gradient: 'linear-gradient(135deg, #39C693 0%, #1C6E52 100%)',
    quote:
      'Отвечает за архитектуру продукта, единый клиентский опыт и связку всех сервисов в цельный банк.',
    bio: 'Руководит разработкой Flex, проектирует клиентскую архитектуру на Expo / React Native, дизайн-систему, навигацию и полную интеграцию фронтенда с FastAPI-бэкендом и WebSocket-чатом.',
    modules: [
      'Архитектура клиента flex-fe и маршрутизация Expo Router',
      'Дизайн-система, анимации Reanimated и 3D-механики банковских карт',
      'Интеграция двухуровневой авторизации и TanStack Query',
      'Координация спринтов, ревью PR и продуктовое видение',
    ],
    stack: ['TypeScript', 'React Native', 'Expo 57', 'Reanimated 4', 'TanStack Query', 'WebSocket'],
  },
  {
    id: 'maksim',
    name: 'Максим Камыно',
    short: 'МК',
    role: 'Frontend & Technical Writer',
    area: 'UI-модули & Документация',
    gradient: 'linear-gradient(135deg, #6FA8F0 0%, #2C5E9E 100%)',
    quote: 'Делает сложные сценарии простыми для пользователя и прозрачными в спецификациях.',
    bio: 'Разрабатывает ключевые пользовательские модули интерфейса (расширенный поиск, привязанные карты, фильтрацию истории операций), ведёт технические спецификации экранов и проектную документацию.',
    modules: [
      'Модуль расширенного поиска и фильтрации истории операций',
      'Экран привязанных сторонних карт и детализация выписок',
      'Локализация интерфейса (RU · EN · BE) и UX-состояния',
      'Спецификации клиентских протоколов и отчётная документация',
    ],
    stack: ['TypeScript', 'React Native', 'i18next', 'REST API', 'Technical Writing', 'Markdown'],
  },
  {
    id: 'rodion',
    name: 'Родион Храмцов',
    short: 'РХ',
    role: 'Backend & DevOps',
    area: 'FastAPI · PostgreSQL · Infra',
    gradient: 'linear-gradient(135deg, #2FB5B0 0%, #196869 100%)',
    quote: 'Обеспечивает атомарность каждой проводки и бесперебойную работу flexbank.online.',
    bio: 'Проектирует серверную часть Flex на Python / FastAPI и PostgreSQL 16 без ORM, настраивает движок проводок, контейнеризацию Docker Compose, HTTPS через Caddy и CI/CD-пайплайны.',
    modules: [
      'Модульный монолит FastAPI + asyncpg и SQL-миграции',
      'Движок двойной записи (Double-Entry Ledger) и блокировки FOR UPDATE',
      'Двухуровневая криптография (Argon2id, JWS kid, Fernet)',
      'Деплой flexbank.online: Docker Compose, Caddy HTTPS, GitHub Actions',
    ],
    stack: ['Python 3.12', 'FastAPI', 'PostgreSQL 16', 'asyncpg', 'Docker', 'Caddy'],
  },
  {
    id: 'alexander',
    name: 'Александр Кукулянский',
    short: 'АК',
    role: 'Backend & QA Engineer',
    area: 'Сервисы · Автотесты · Качество',
    gradient: 'linear-gradient(135deg, #B0A0F0 0%, #6351A8 100%)',
    quote:
      'Проверяет систему на граничных сценариях, чтобы в релиз доходили только надёжные решения.',
    bio: 'Разрабатывает серверные бизнес-сервисы и интеграционные сценарии, пишет модульные и интеграционные тесты против реальной PostgreSQL, контролирует соответствие OpenAPI-контракту и матрице требований.',
    modules: [
      'Бизнес-сервисы API, валидация Pydantic v2 и обработка ошибок',
      'Интеграционные тесты HTTP, БД и WebSocket (pytest)',
      'Проверка контракта OpenAPI и трассируемости требований',
      'Тестирование ролевой модели (Guest / Basic / Pro / Admin)',
    ],
    stack: ['Python 3.12', 'FastAPI', 'Pydantic 2', 'pytest', 'OpenAPI', 'QA'],
  },
];

export const RATES_TICKER = [
  { pair: 'BTC / USD', price: '$94 280', change: '+3.4%', up: true },
  { pair: 'ETH / USD', price: '$3 410', change: '+1.9%', up: true },
  { pair: 'USD / BYN', price: '3.2450', change: '+0.12%', up: true },
  { pair: 'EUR / BYN', price: '3.5120', change: '-0.08%', up: false },
  { pair: 'SOL / USD', price: '$214.80', change: '+5.1%', up: true },
  { pair: 'Fear & Greed', price: '68 · Greed', change: 'Live API', up: true },
];

export type SearchDemoKey = 'Coffee' | 'BTC' | '7421';

export const SEARCH_SAMPLES: Record<
  SearchDemoKey,
  Array<{ tag: string; title: string; meta: string; val: string }>
> = {
  Coffee: [
    { tag: 'Операция', title: 'Surf Coffee · Карта •• 7421', meta: 'Сегодня, 14:20', val: '-12.50 BYN' },
    {
      tag: 'Чат',
      title: 'Анна К.: «Пошли в Coffee после пары?»',
      meta: 'Flex Chat · Личный',
      val: 'Открыть',
    },
  ],
  BTC: [
    { tag: 'Крипто', title: 'Bitcoin (BTC) · Спот и портфель', meta: '$94 280 · +3.4%', val: '0.042 BTC' },
    {
      tag: 'Новость',
      title: 'BTC обновил месячный максимум на фоне спроса',
      meta: 'RSS · CryptoNews',
      val: 'Читать',
    },
  ],
  '7421': [
    {
      tag: 'Карта',
      title: 'Flex Mint Virtual · •••• 7421',
      meta: 'Активна · Лимит 5 000 BYN',
      val: '14 820.50 BYN',
    },
    { tag: 'Выписка', title: 'Отчёт по карте •• 7421 (PDF)', meta: 'Вложение в чате', val: '240 KB' },
  ],
};

export const FAQ_ITEMS: Array<{ q: string; a: string }> = [
  {
    q: 'Как попасть в интернет-банк и создать аккаунт?',
    a: 'Нажмите «Интернет-банк» в шапке сайта — откроется экран входа и регистрации. После подтверждения контактов вы сразу получаете доступ к счетам, виртуальным картам, переводам и чату Flex.',
  },
  {
    q: 'Как открыть крипто-раздел и Flex Earn?',
    a: 'Сразу после регистрации доступен тариф Basic со всеми фиатными операциями. Чтобы активировать Pro, криптопортфель, настраиваемые виджеты и Earn-размещения, достаточно отправить заявку KYC в профиле — после одобрения выдаётся изолированный CryptoToken 2-го уровня.',
  },
  {
    q: 'Насколько безопасны токены, карты и переводы?',
    a: 'В основе — двухуровневая JWS-аутентификация с раздельными ключами подписи (kid), одноразовой ротацией refresh-токенов и автоматическим отзывом всей сессии при обнаружении кражи. Все проводки выполняются атомарно в PostgreSQL 16 с блокировками FOR UPDATE, а реквизиты карт шифруются Fernet.',
  },
  {
    q: 'Чем мобильное приложение отличается от веб-версии?',
    a: 'Мобильное приложение удобно для повседневного использования на ходу — с биометрией Face ID / Touch ID и быстрым доступом с экрана телефона. Веб-версия запускается в любом браузере на ПК и смартфоне без установки и синхронизируется с приложением в реальном времени.',
  },
  {
    q: 'Можно ли протестировать банк с демо-данными?',
    a: 'Да! В проекте предусмотрен готовый демо-аккаунт Pro (pro@flex.by) с историей операций, картами, криптопортфелем и активными чатами. Подробности также можно спросить у Flex AI-помощника в правом нижнем углу.',
  },
];

export type PlatformGuideKey = 'ios' | 'android' | 'web';

export const DOWNLOAD_GUIDES: Record<
  PlatformGuideKey,
  {
    tabLabel: string;
    badge: string;
    title: string;
    subtitle: string;
    cta: string;
    steps: Array<{ num: string; title: string; desc: string }>;
  }
> = {
  ios: {
    tabLabel: 'iOS (iPhone)',
    badge: 'iPhone · iOS 26+',
    title: 'Flex для iPhone',
    subtitle:
      'Нативное мобильное приложение с быстрой биометрией Face ID, тактильным откликом Haptics и полным набором банковских и крипто-сценариев.',
    cta: 'Открыть репозиторий GitHub',
    steps: [
      {
        num: '01',
        title: 'Установка сборки',
        desc: 'Откройте приглашение TestFlight или соберите dev-client локально на macOS командой npx expo run:ios.',
      },
      {
        num: '02',
        title: 'Подключение сервера',
        desc: 'Укажите EXPO_PUBLIC_API_URL=https://flexbank.online/api/v1 для работы с сервером или оставьте пустым для автономного демо-режима.',
      },
      {
        num: '03',
        title: 'Биометрия Face ID',
        desc: 'После входа включите биометрию в профиле — она защитит второй уровень доступа к крипто-разделу.',
      },
    ],
  },
  android: {
    tabLabel: 'Android',
    badge: 'Android 12+ · APK / Dev Build',
    title: 'Flex для Android',
    subtitle:
      'Мобильный клиент для смартфонов Android с виртуальными картами, переводами, крипто-виджетами и WebSocket-чатом.',
    cta: 'Открыть репозиторий GitHub',
    steps: [
      {
        num: '01',
        title: 'Загрузка APK',
        desc: 'Скачайте актуальный APK из релизов GitHub или соберите dev-client командой npx expo run:android.',
      },
      {
        num: '02',
        title: 'Разрешение установки',
        desc: 'В настройках Android разрешите установку из браузера или файлового менеджера и подтвердите установку Flex.',
      },
      {
        num: '03',
        title: 'Авторизация',
        desc: 'Создайте аккаунт или войдите под тестовым pro@flex.by для демонстрации всех возможностей банка.',
      },
    ],
  },
  web: {
    tabLabel: 'Web / PWA',
    badge: 'Без установки · Desktop & Mobile Web',
    title: 'Веб-банк и установка как PWA',
    subtitle:
      'Полноценный объёмный веб-кабинет для ПК и мобильных браузеров — работает мгновенно и синхронизируется с мобильным приложением.',
    cta: 'Перейти в Интернет-банк →',
    steps: [
      {
        num: '01',
        title: 'Откройте веб-кабинет',
        desc: 'Нажмите «Интернет-банк» в шапке сайта — откроется вход в кабинет flexbank.online.',
      },
      {
        num: '02',
        title: 'Добавьте на экран (PWA)',
        desc: 'В Safari («Поделиться» → «На экран Домой») или в Chrome («Установить приложение») закрепите Flex как отдельное окно.',
      },
      {
        num: '03',
        title: 'Единый аккаунт',
        desc: 'Все карты, переводы, заморозка, виджеты и сообщения в чате обновляются в реальном времени.',
      },
    ],
  },
};

export const TECH_STACK = [
  'React Native 0.86',
  'Expo Router 57',
  'Reanimated 4',
  'TypeScript 6',
  'TanStack Query',
  'Python 3.12',
  'FastAPI',
  'PostgreSQL 16',
  'asyncpg (SQL)',
  'Argon2id + Fernet',
  'WebSocket',
  'Docker + Caddy',
];
