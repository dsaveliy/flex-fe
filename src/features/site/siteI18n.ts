import { useTranslation } from 'react-i18next';

import { type AppLanguage, getCurrentLanguage } from '@/i18n';
import type { HeroCardSkinId } from './InteractiveCard3D';
import type { SearchDemoKey } from './siteData';

export type SiteCopy = {
  chrome: {
    nav: { home: string; tariffs: string; tech: string; download: string };
    ctaDesktop: string;
    ctaMobile: string;
    disclaimer: string;
    apiStatus: string;
    footerMeta: string;
  };
  card3d: {
    moreAboutTariffs: string;
    tierLabels: Record<HeroCardSkinId, string>;
  };
  home: {
    badge: string;
    heroTitleLead: string;
    heroTitleAccent: string;
    heroDesc: string;
    ctaBank: string;
    ctaDownload: string;
    metrics: Array<[string, string]>;
    ecoEyebrow: string;
    ecoTitle: string;
    ecoLink: string;
    cardsBadge: string;
    cardsTitle: string;
    cardsDesc: string;
    cardsTags: string[];
    cryptoBadge: string;
    cryptoTitle: string;
    cryptoDesc: string;
    btcPortfolioLabel: string;
    earnLabel: string;
    earnValue: string;
    chatBadge: string;
    chatTitle: string;
    chatDesc: string;
    chatEnvelopeTitle: string;
    chatEnvelopeMeta: string;
    searchBadge: string;
    searchTry: string;
    searchTitle: string;
    searchDesc: string;
    searchSamples: Record<SearchDemoKey, Array<{ tag: string; title: string; meta: string; val: string }>>;
    aiSection: {
      eyebrow: string;
      title: string;
      subtitle: string;
      ctaTry: string;
      previewBadge: string;
      previewDelta: string;
      previewSpent: string;
      previewInsight: string;
      previewCats: Array<{ label: string; pct: number }>;
      previewChatLink: string;
      cards: Array<{ tag: string; title: string; desc: string }>;
    };
    faqEyebrow: string;
    faqTitle: string;
    faqAskAi: string;
    faqs: Array<{ q: string; a: string }>;
  };
  tariffs: {
    eyebrow: string;
    title: string;
    subtitle: string;
    openPrefix: string;
    cards: Array<{
      skinId: HeroCardSkinId;
      name: string;
      badge: string;
      price: string;
      subtitle: string;
      accent?: boolean;
      features: string[];
    }>;
    compareEyebrow: string;
    compareTitle: string;
    paramCol: string;
    rows: Array<{ label: string; mint: string; graphite: string; obsidian: string }>;
  };
  tech: {
    eyebrow: string;
    title: string;
    subtitle: string;
    authEyebrow: string;
    authTitle: string;
    level1Tab: string;
    level2Tab: string;
    level1Nodes: Array<{ step: string; title: string; desc: string }>;
    level2Nodes: Array<{ step: string; title: string; desc: string }>;
    pillarsEyebrow: string;
    pillarsTitle: string;
    pillars: Array<{ eyebrow: string; metric: string; title: string; points: string[] }>;
    stackEyebrow: string;
    stackTitle: string;
    stackGroups: Array<{ title: string; subtitle: string; items: string[] }>;
    teamEyebrow: string;
    teamTitle: string;
    teamMeta: string;
    team: Array<{ id: string; name: string; short: string; role: string; area: string; gradient: string }>;
  };
  download: {
    title: string;
    subtitle: string;
    iosEyebrow: string;
    iosTitle: string;
    iosDesc: string;
    iosSteps: Array<{ label: string; detail: string }>;
    iosCta: string;
    androidEyebrow: string;
    androidTitle: string;
    androidDesc: string;
    androidSteps: Array<{ label: string; detail: string }>;
    androidCta: string;
    webEyebrow: string;
    webTitle: string;
    webCta: string;
    webCol1Title: string;
    webCol1Desc: string;
    webCol2Title: string;
    webCol2Desc: string;
    mockups: {
      greeting: string;
      userName: string;
      totalBalance: string;
      quickActions: [string, string, string, string];
      tabs: [string, string, string];
      cryptoPortfolio: string;
      greed: string;
      chatOnline: string;
      chatNote: string;
      monthDelta: string;
      available: string;
      messagesTab: string;
      chatTransfer: string;
    };
  };
  ai: {
    fabLabel: string;
    botBadge: string;
    onlineLabel: string;
    welcome: string;
    placeholder: string;
    quickPrompts: string[];
    replies: {
      tariffs: { text: string; action: string };
      pro: { text: string; action: string };
      download: { text: string; action: string };
      security: { text: string; action: string };
      demo: { text: string; action: string };
      team: { text: string; action: string };
      fallback: { text: string; action: string };
    };
  };
};

export function useSiteCopy(): { copy: SiteCopy; lang: AppLanguage } {
  // Подписка на смену языка i18next
  useTranslation();
  const lang = getCurrentLanguage();
  return { copy: SITE_COPY[lang], lang };
}

export const SITE_COPY: Record<AppLanguage, SiteCopy> = {
  ru: {
    chrome: {
      nav: { home: 'О банке', tariffs: 'Тарифы', tech: 'Технологии и команда', download: 'Скачать' },
      ctaDesktop: 'Интернет-банк →',
      ctaMobile: 'Установить',
      disclaimer:
        'Учебный финтех-проект · Денежные операции и внешние платежи в проекте симулируются. Рыночные данные синхронизируются по API.',
      apiStatus: 'Статус API',
      footerMeta: '© 2026 Flex · Версия 1.0 · HTTPS / WSS · JWS Auth',
    },
    card3d: {
      moreAboutTariffs: 'Подробнее о тарифах →',
      tierLabels: { mint: 'Basic · 0 BYN', dark: 'Pro · Crypto', emerald: 'Pro + Earn' },
    },
    home: {
      badge: 'Фиат · Крипто · P2P-чат · Мгновенные переводы',
      heroTitleLead: 'Банк, в котором деньги ',
      heroTitleAccent: 'двигаются в одном потоке',
      heroDesc:
        'Flex объединяет мультивалютные счета, умные виртуальные карты, криптопортфель с настраиваемыми виджетами и защищённый чат с переводами прямо в переписке. Один аккаунт — мгновенная синхронизация на телефоне и в браузере.',
      ctaBank: 'Открыть интернет-банк →',
      ctaDownload: 'Скачать приложение',
      metrics: [
        ['2 уровня', 'JWS + CryptoToken'],
        ['< 120 мс', 'WebSocket-чат'],
        ['3 языка', 'RU · EN · BE'],
      ],
      ecoEyebrow: 'ЭКОСИСТЕМА FLEX',
      ecoTitle: 'Всё для ежедневных финансов и крипто',
      ecoLink: 'Технологии и команда →',
      cardsBadge: 'Карты и фиат',
      cardsTitle: 'Умные виртуальные карты и мультивалюта',
      cardsDesc:
        'Мгновенный выпуск карт в 4 валютах, защищённый 3D-переворот с реквизитами, заморозка одним касанием, персональные лимиты, привязка сторонних карт и выписки за любой период.',
      cardsTags: ['BYN · USD · EUR · RUB', 'Заморозка льдом', 'Double-Entry Ledger', 'Выписки и лимиты'],
      cryptoBadge: 'Pro + KYC',
      cryptoTitle: 'Крипто-рабочий стол',
      cryptoDesc:
        'Настраиваемый стол из виджетов: портфель, индекс Fear & Greed, лидеры рынка, конвертер, новости и Earn-размещения за изолированным CryptoToken.',
      btcPortfolioLabel: 'BTC Портфель',
      earnLabel: 'Flex Earn',
      earnValue: 'до 8.5% APY',
      chatBadge: 'Flex Chat · WebSocket',
      chatTitle: 'Деньги прямо в переписке',
      chatDesc:
        'Общий Flex Lobby, личные диалоги, поддержка с оценкой, фото и PDF-вложения, а также переводы, запросы денег и крипто-конверты прямо в чате.',
      chatEnvelopeTitle: '🎁 Крипто-конверт в чате',
      chatEnvelopeMeta: 'Отправлено Анне К. · мгновенно',
      searchBadge: 'Единый поиск · ⌘K',
      searchTry: 'Попробуй:',
      searchTitle: 'Умный поиск по всему банку за миллисекунды',
      searchDesc:
        'Один запрос находит операции, карты по последним цифрам, криптовалюты, новости, сообщения и PDF-выписки из чатов с фильтрами по периодам и категориям.',
      searchSamples: {
        Coffee: [
          { tag: 'Операция', title: 'Surf Coffee · Карта •• 7421', meta: 'Сегодня, 14:20', val: '-12.50 BYN' },
          { tag: 'Чат', title: 'Анна К.: «Пошли в Coffee после пары?»', meta: 'Flex Chat · Личный', val: 'Открыть' },
        ],
        BTC: [
          { tag: 'Крипто', title: 'Bitcoin (BTC) · Спот и портфель', meta: '$94 280 · +3.4%', val: '0.042 BTC' },
          { tag: 'Новость', title: 'BTC обновил месячный максимум на фоне спроса', meta: 'RSS · CryptoNews', val: 'Читать' },
        ],
        '7421': [
          { tag: 'Карта', title: 'Flex Mint Virtual · •••• 7421', meta: 'Активна · Лимит 5 000 BYN', val: '14 820.50 BYN' },
          { tag: 'Выписка', title: 'Отчёт по карте •• 7421 (PDF)', meta: 'Вложение в чате', val: '240 KB' },
        ],
      },
      aiSection: {
        eyebrow: 'FLEX AI · READ-ONLY АССИСТЕНТ',
        title: 'Встроенный ИИ, который знает ваш бюджет — и ничего не может сломать',
        subtitle:
          'Flex AI работает на быстрой LLM (Groq) поверх точных SQL-агрегатов PostgreSQL. Он помогает понимать траты, отвечает на вопросы в закреплённом чате и на сайте — строго в режиме «только чтение», без доступа к переводам и чужим счетам.',
        ctaTry: 'Попробовать Flex AI сейчас →',
        previewBadge: 'Сводка за 30 дней',
        previewDelta: '↓ 14% к прошл. мес.',
        previewSpent: 'Траты: 684.50 BYN',
        previewInsight:
          'За последние 30 дней вы потратили на 14% меньше, чем месяцем ранее. Главная категория — Покупки (52%), на втором месте Кафе и кофе (27%).',
        previewCats: [
          { label: 'Покупки', pct: 52 },
          { label: 'Кафе и кофе', pct: 27 },
          { label: 'Транспорт', pct: 21 },
        ],
        previewChatLink: 'Перейти в чат с Flex AI',
        cards: [
          {
            tag: 'НА ГЛАВНОЙ',
            title: 'Сводка расходов за 30 дней',
            desc: 'Футуристичный виджет прямо под балансом: динамика к прошлому месяцу, топ-3 категории и сворачивание в одну компактную строку.',
          },
          {
            tag: 'В ЧАТАХ',
            title: 'Закреплённый чат с Flex AI',
            desc: 'Всегда сверху рядом с Поддержкой и Сообществом. Можно спросить про свои траты, курсы BTC/USD или выбор карты Flex.',
          },
          {
            tag: 'НА САЙТЕ',
            title: 'Живой консультант 24/7',
            desc: 'Помогает разобраться с тарифами Mint / Graphite / Obsidian, установкой PWA на iOS/Android и актуальными курсами.',
          },
          {
            tag: 'БЕЗОПАСНОСТЬ',
            title: 'Строго Read-Only и изоляция',
            desc: 'Вся математика считается в PostgreSQL по вашему user_id, в модель уходят только обезличенные цифры, без инструментов записи и изменения баланса.',
          },
        ],
      },
      faqEyebrow: 'FAQ',
      faqTitle: 'Частые вопросы',
      faqAskAi: '✦ Спросить у Flex AI',
      faqs: [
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
      ],
    },
    tariffs: {
      eyebrow: 'КАРТЫ И ТАРИФЫ FLEX',
      title: 'Три фирменные карты Flex',
      subtitle:
        'От ежедневного мультивалютного счёта до криптопортфеля и Flex Earn — выберите карту под ваш сценарий.',
      openPrefix: 'Открыть',
      cards: [
        {
          skinId: 'mint',
          name: 'Flex Mint',
          badge: 'Базовый · Basic',
          price: '0 BYN / мес',
          subtitle: 'Ежедневный банкинг, мультивалютные счета и переводы без комиссий внутри Flex.',
          features: [
            'Счета в 4 валютах: BYN, USD, EUR, RUB',
            'Мгновенный выпуск виртуальных карт и лимиты',
            'Flex Chat с переводами и запросами денег',
            'История операций, выписки и умный поиск',
          ],
        },
        {
          skinId: 'dark',
          name: 'Flex Graphite',
          badge: 'Продвинутый · Pro',
          price: 'После KYC',
          subtitle: 'Фиат и крипто в одном приложении: настраиваемый стол виджетов и мгновенный обмен.',
          features: [
            'Всё из тарифа Mint без ограничений',
            'Крипто-рабочий стол: курсы, портфель, Fear & Greed',
            'Двухуровневая защита CryptoToken + биометрия',
            'Крипто-конверты в чате и привязка внешних карт',
          ],
        },
        {
          skinId: 'emerald',
          name: 'Flex Obsidian',
          badge: 'Флагман · Pro + Earn',
          price: 'Максимум Flex',
          subtitle: 'Флагманская карта для активного управления капиталом и пассивной доходности.',
          accent: true,
          features: [
            'Всё из тарифа Graphite + приоритет операций',
            'Flex Earn-размещения с доходностью до 8.5% APY',
            'Повышенные дневные лимиты и кэшбэк-аналитика',
            'Приоритетная поддержка Flex с оценкой обращений',
          ],
        },
      ],
      compareEyebrow: 'СРАВНЕНИЕ УСЛОВИЙ',
      compareTitle: 'Mint · Graphite · Obsidian',
      paramCol: 'Параметр',
      rows: [
        { label: 'Уровень доступа', mint: 'Basic', graphite: 'Pro (KYC)', obsidian: 'Pro + Earn' },
        { label: 'Обслуживание', mint: '0 BYN / мес', graphite: '0 BYN после KYC', obsidian: '0 BYN в проекте Flex' },
        { label: 'Фиатные счета', mint: 'BYN · USD · EUR · RUB', graphite: 'BYN · USD · EUR · RUB', obsidian: 'BYN · USD · EUR · RUB' },
        { label: 'Виртуальные карты и заморозка', mint: 'Да', graphite: 'Да + привязанные карты', obsidian: 'Да + расширенные лимиты' },
        { label: 'Крипто-рабочий стол и виджеты', mint: '—', graphite: 'Полный доступ', obsidian: 'Полный доступ' },
        { label: 'Защита CryptoToken + биометрия', mint: 'Уровень 1 (JWS)', graphite: 'Уровни 1 и 2', obsidian: 'Уровни 1 и 2' },
        { label: 'Flex Earn (доходность)', mint: '—', graphite: 'Базовые пулы', obsidian: 'До 8.5% APY' },
        { label: 'Переводы и конверты в Flex Chat', mint: 'Фиат-переводы', graphite: 'Фиат + крипто-конверты', obsidian: 'Фиат + крипто-конверты' },
      ],
    },
    tech: {
      eyebrow: 'АРХИТЕКТУРА И БЕЗОПАСНОСТЬ',
      title: 'Как устроен Flex',
      subtitle:
        'Модульный монолит FastAPI + PostgreSQL 16 со слоями routers → services → repositories, созданный ради атомарности денег и предсказуемой безопасности.',
      authEyebrow: 'ДВУХУРОВНЕВАЯ МОДЕЛЬ ДОСТУПА',
      authTitle: 'Интерактивная схема токенов',
      level1Tab: 'Уровень 1 · Банк',
      level2Tab: 'Уровень 2 · Крипто',
      level1Nodes: [
        { step: '01', title: 'Access Token · 15 мин', desc: 'Подписан ключом kid уровня 1. Открывает счета, карты, историю операций и WebSocket-чат.' },
        { step: '02', title: 'Refresh Rotation · 30 дн', desc: 'Одноразовая ротация с привязкой к device_id и семейству сессии sid (в браузере — httpOnly cookie).' },
        { step: '03', title: 'Детект кражи токена', desc: 'Повторное предъявление старого refresh мгновенно отзывает весь sid на сервере (403 TOKEN_REVOKED).' },
      ],
      level2Nodes: [
        { step: '01', title: 'Изолированный CryptoToken', desc: 'Отдельный ключ подписи kid и аудитория aud: crypto-api. Работает без refresh-механизма.' },
        { step: '02', title: 'Жёсткий TTL · 10 / 30 мин', desc: 'Сгорает через 10 минут бездействия или максимум через 30 минут активной работы в крипторазделе.' },
        { step: '03', title: 'Pro + KYC + Биометрия', desc: 'Требует одобренного статуса KYC и, при включении в профиле, аппаратный секрет устройства.' },
      ],
      pillarsEyebrow: 'ИНЖЕНЕРНЫЕ РЕШЕНИЯ',
      pillarsTitle: 'Принципы надёжности Flex',
      pillars: [
        {
          eyebrow: 'БАНКОВСКАЯ ТОЧНОСТЬ',
          metric: '39 таблиц · 9 миграций',
          title: 'Леджер двойной записи без float',
          points: [
            'Все суммы хранятся строго в bigint (минорные единицы: 2 знака для фиата, 8 для крипты) — без ошибок округления.',
            'Каждая транзакция балансируется в ноль через ledger_entries и системные клиринговые счета.',
            'Целостность гарантируют отложенные триггеры PostgreSQL 16 и блокировки FOR UPDATE без ORM.',
          ],
        },
        {
          eyebrow: 'КРИПТОГРАФИЯ И АНТИФРОД',
          metric: 'Argon2id · Fernet · HMAC',
          title: 'Защита данных на уровне хранилища',
          points: [
            'Пароли, PIN и биометрия хешируются Argon2id в отдельном пуле потоков, чтобы не тормозить event loop.',
            'Номера карт (PAN) и CVV шифруются Fernet (AES-128-CBC + HMAC) — в открытом виде лежит только pan_last4.',
            'Журнал auth_events, окно 15 минут против брутфорса и автоблокировка биометрии после 3 / 10 ошибок.',
          ],
        },
        {
          eyebrow: 'ИНФРАСТРУКТУРА И ДЕПЛОЙ',
          metric: 'Caddy 2 · FastAPI · Docker',
          title: 'Единый origin и изоляция сети',
          points: [
            'Caddy раздаёт клиент и проксирует HTTPS/WSS на /api/* с одного домена без лишних CORS-проходов.',
            'PostgreSQL 16 работает только во внутренней сети Docker без внешнего порта; вложения вынесены в том chat_files.',
            'Фоновый планировщик котировок и очистки токенов выбирает лидера через pg_try_advisory_xact_lock.',
          ],
        },
      ],
      stackEyebrow: 'СТЕК РАЗРАБОТКИ',
      stackTitle: 'Технологии проекта',
      stackGroups: [
        { title: 'Клиент и UI', subtitle: 'Мобильное приложение и веб-кабинет', items: ['React Native 0.86', 'Expo Router 57', 'TypeScript 6', 'Reanimated 4', 'TanStack Query', 'i18next (RU/EN/BE)'] },
        { title: 'Сервер и данные', subtitle: 'Модульный монолит и SQL-слой', items: ['Python 3.12', 'FastAPI', 'Pydantic v2', 'PostgreSQL 16', 'asyncpg (SQL)', 'WebSocket'] },
        { title: 'Безопасность и DevOps', subtitle: 'Криптография, тесты и прод', items: ['JWS (PyJWT)', 'Argon2id', 'Fernet AES-128', 'Docker Compose', 'Caddy 2 HTTPS', 'pytest · OpenAPI'] },
      ],
      teamEyebrow: 'КОМАНДА РАЗРАБОТКИ',
      teamTitle: 'Кто создаёт Flex',
      teamMeta: '4 инженера · OpenAPI-контракт · CI/CD',
      team: [
        { id: 'saveliy', name: 'Савелий Давыдович', short: 'СД', role: 'Team Lead / Product Owner', area: 'Frontend & Интеграция', gradient: 'linear-gradient(135deg, #39C693 0%, #1C6E52 100%)' },
        { id: 'maksim', name: 'Максим Камыно', short: 'МК', role: 'Frontend & Technical Writer', area: 'UI-модули & Документация', gradient: 'linear-gradient(135deg, #6FA8F0 0%, #2C5E9E 100%)' },
        { id: 'rodion', name: 'Родион Храмцов', short: 'РХ', role: 'Backend & DevOps', area: 'FastAPI · PostgreSQL · Infra', gradient: 'linear-gradient(135deg, #2FB5B0 0%, #196869 100%)' },
        { id: 'alexander', name: 'Александр Кукулянский', short: 'АК', role: 'Backend & QA Engineer', area: 'Сервисы · Автотесты · Качество', gradient: 'linear-gradient(135deg, #B0A0F0 0%, #6351A8 100%)' },
      ],
    },
    download: {
      title: 'Flex на каждом вашем устройстве',
      subtitle:
        'Собрали инструкции для iPhone, Android и запуска прямо в браузере с мгновенной синхронизацией счетов, карт и переписок.',
      iosEyebrow: '01 · IPHONE И IOS 26+',
      iosTitle: 'Flex для iPhone',
      iosDesc:
        'Нативное приложение с аппаратной биометрией Face ID, тактильным откликом Haptics и защитой криптосессии на уровне устройства.',
      iosSteps: [
        { label: 'TestFlight или локальная сборка на macOS', detail: 'Откройте приглашение TestFlight либо выполните npx expo run:ios для сборки dev-client напрямую на iPhone.' },
        { label: 'Подключение к серверу flexbank.online', detail: 'Укажите EXPO_PUBLIC_API_URL=https://flexbank.online/api/v1 (или оставьте пустым для автономного демо-режима).' },
        { label: 'Активация Face ID в профиле', detail: 'После первого входа включите биометрию — она защитит второй уровень доступа к криптопортфелю и Flex Earn.' },
      ],
      iosCta: 'Инструкция сборки на GitHub →',
      androidEyebrow: '02 · ANDROID 12+',
      androidTitle: 'Flex для Android',
      androidDesc:
        'Полноценный клиент с виртуальными картами, крипто-виджетами, полнотекстовым поиском и мгновенным WebSocket-чатом с переводами.',
      androidSteps: [
        { label: 'Загрузка APK или сборка dev-client', detail: 'Скачайте актуальный APK из релизов репозитория flex-fe или соберите локально командой npx expo run:android.' },
        { label: 'Установка на смартфон', detail: 'Разрешите установку из браузера или файлового менеджера в настройках безопасности Android и запустите файл.' },
        { label: 'Быстрый старт с демо-аккаунтом', detail: 'Войдите под своим аккаунтом или тестовым pro@flex.by / FlexDemo2026! — все разделы откроются сразу.' },
      ],
      androidCta: 'Скачать релиз на GitHub →',
      webEyebrow: '03 · WEB И PWA · WINDOWS · MACOS · LINUX · МОБИЛЬНЫЙ БРАУЗЕР',
      webTitle: 'Интернет-банк прямо в браузере',
      webCta: 'Открыть интернет-банк →',
      webCol1Title: 'Работает без установки',
      webCol1Desc:
        'На компьютере открывается просторный кабинет с левым сайдбаром и 2-колоночными дашбордами, а на смартфоне автоматически перестраивается под мобильный экран.',
      webCol2Title: 'Закрепите как приложение (PWA)',
      webCol2Desc:
        'В Safari нажмите «Поделиться → На экран Домой», а в Chrome — значок «Установить приложение» в адресной строке. Flex откроется в отдельном окне без панели браузера.',
      mockups: {
        greeting: 'Добрый день ☀️',
        userName: 'Савелий',
        totalBalance: 'ОБЩИЙ БАЛАНС',
        quickActions: ['Перевод', 'Пополнить', 'Обмен', 'Оплатить'],
        tabs: ['Главная', 'Крипто', 'Карты'],
        cryptoPortfolio: 'КРИПТОПОРТФЕЛЬ',
        greed: 'Жадность',
        chatOnline: '● онлайн',
        chatNote: 'Перевод в переписке · зачислено ✓✓',
        monthDelta: '+4.2% за месяц',
        available: 'Доступно',
        messagesTab: 'Сообщения',
        chatTransfer: '🎁 Анна К. · Чат',
      },
    },
    ai: {
      fabLabel: 'Flex AI · Поддержка',
      botBadge: 'ИИ-бот',
      onlineLabel: 'Онлайн · отвечает мгновенно',
      welcome:
        'Привет! Я Flex AI — виртуальный помощник банка. Расскажу про карты, крипто-раздел, безопасность, установку на телефон или подскажу демо-доступ.',
      placeholder: 'Задайте вопрос про Flex...',
      quickPrompts: ['Какие есть тарифы?', 'Как открыть Pro и KYC?', 'Как защищены деньги?', 'Подскажи демо-доступ'],
      replies: {
        tariffs: {
          text: 'У Flex три фирменные карты-тарифа: Mint (базовый фиат 0 BYN), Graphite (Pro + крипто-рабочий стол после KYC) и Obsidian (флагман + Flex Earn до 8.5% APY).',
          action: 'Сравнить тарифы',
        },
        pro: {
          text: 'Чтобы открыть крипто-раздел, портфель и Flex Earn, перейдите в профиль внутри интернет-банка и отправьте заявку KYC. После одобрения выдаётся изолированный CryptoToken 2-го уровня.',
          action: 'Схема токенов',
        },
        download: {
          text: 'На странице «Скачать» собраны пошаговые гайды для iOS (TestFlight / dev-сборка), Android (APK) и Web/PWA.',
          action: 'Открыть гайды установки',
        },
        security: {
          text: 'Flex использует двухуровневые JWS-токены с ротацией и детектом кражи, шифрование реквизитов карт (Fernet), Argon2id для паролей и атомарный Double-Entry Ledger в PostgreSQL 16.',
          action: 'Подробнее о безопасности',
        },
        demo: {
          text: 'Для проверки всех функций в проекте доступен демо-аккаунт Pro: логин pro@flex.by, пароль FlexDemo2026! (код подтверждения в локальном dev — 000000).',
          action: 'Открыть Интернет-банк',
        },
        team: {
          text: 'Flex разрабатывает команда из 4 инженеров: Савелий Давыдович, Максим Камыно, Родион Храмцов и Александр Кукулянский.',
          action: 'Смотреть команду',
        },
        fallback: {
          text: 'В Flex доступны мультивалютные счета, виртуальные карты, крипто-виджеты, чат с переводами и умный поиск. Что именно показать подробнее?',
          action: 'Технологии и команда',
        },
      },
    },
  },

  en: {
    chrome: {
      nav: { home: 'Overview', tariffs: 'Plans', tech: 'Tech & Team', download: 'Download' },
      ctaDesktop: 'Web Banking →',
      ctaMobile: 'Install',
      disclaimer:
        'Educational fintech project · Money transfers and external payments are simulated. Market feeds sync via live APIs.',
      apiStatus: 'API Status',
      footerMeta: '© 2026 Flex · Version 1.0 · HTTPS / WSS · JWS Auth',
    },
    card3d: {
      moreAboutTariffs: 'Explore plans & cards →',
      tierLabels: { mint: 'Basic · 0 BYN', dark: 'Pro · Crypto', emerald: 'Pro + Earn' },
    },
    home: {
      badge: 'Fiat · Crypto · P2P Chat · Instant Transfers',
      heroTitleLead: 'Banking where money ',
      heroTitleAccent: 'moves in one seamless flow',
      heroDesc:
        'Flex brings multi-currency accounts, virtual cards, a customizable crypto workspace, and an encrypted chat with in-thread money transfers together. One account — instant sync across mobile and browser.',
      ctaBank: 'Open Web Banking →',
      ctaDownload: 'Download App',
      metrics: [
        ['2 Levels', 'JWS + CryptoToken'],
        ['< 120 ms', 'WebSocket Chat'],
        ['3 Languages', 'RU · EN · BE'],
      ],
      ecoEyebrow: 'FLEX ECOSYSTEM',
      ecoTitle: 'Everything for everyday finance & crypto',
      ecoLink: 'Tech & Team →',
      cardsBadge: 'Cards & Fiat',
      cardsTitle: 'Smart virtual cards & multi-currency',
      cardsDesc:
        'Instant card issuance in 4 currencies, secure 3D card flip for details, one-tap freeze, custom spending limits, external card linking, and date-range statements.',
      cardsTags: ['BYN · USD · EUR · RUB', 'Instant Freeze', 'Double-Entry Ledger', 'Statements & Limits'],
      cryptoBadge: 'Pro + KYC',
      cryptoTitle: 'Crypto Workspace',
      cryptoDesc:
        'Build your own widget board: portfolio allocation, Fear & Greed index, market movers, instant converter, RSS news, and Earn pools behind an isolated CryptoToken.',
      btcPortfolioLabel: 'BTC Portfolio',
      earnLabel: 'Flex Earn',
      earnValue: 'up to 8.5% APY',
      chatBadge: 'Flex Chat · WebSocket',
      chatTitle: 'Money right inside your messages',
      chatDesc:
        'Public Flex Lobby, private DMs, rated support tickets, photo & PDF attachments, plus live transfers, payment requests, and crypto envelopes in chat.',
      chatEnvelopeTitle: '🎁 Crypto envelope in chat',
      chatEnvelopeMeta: 'Sent to Anna K. · instant',
      searchBadge: 'Unified Search · ⌘K',
      searchTry: 'Try:',
      searchTitle: 'Smart bank-wide search in milliseconds',
      searchDesc:
        'One query searches transactions, cards by last 4 digits, crypto assets, news, chat messages, and PDF statements with date and category filters.',
      searchSamples: {
        Coffee: [
          { tag: 'Operation', title: 'Surf Coffee · Card •• 7421', meta: 'Today, 14:20', val: '-12.50 BYN' },
          { tag: 'Chat', title: 'Anna K.: "Coffee after class?"', meta: 'Flex Chat · Direct', val: 'Open' },
        ],
        BTC: [
          { tag: 'Crypto', title: 'Bitcoin (BTC) · Spot & portfolio', meta: '$94 280 · +3.4%', val: '0.042 BTC' },
          { tag: 'News', title: 'BTC hits monthly high amid rising demand', meta: 'RSS · CryptoNews', val: 'Read' },
        ],
        '7421': [
          { tag: 'Card', title: 'Flex Mint Virtual · •••• 7421', meta: 'Active · Limit 5 000 BYN', val: '14 820.50 BYN' },
          { tag: 'Statement', title: 'Card •• 7421 Statement (PDF)', meta: 'Chat attachment', val: '240 KB' },
        ],
      },
      aiSection: {
        eyebrow: 'FLEX AI · READ-ONLY ASSISTANT',
        title: 'Built-in AI that understands your spending — with zero write access',
        subtitle:
          'Flex AI runs on fast Groq inference over exact PostgreSQL aggregates. It summarizes your month, answers questions in a pinned chat and on the website — strictly read-only, with no ability to move money or touch other accounts.',
        ctaTry: 'Try Flex AI right now →',
        previewBadge: '30-day overview',
        previewDelta: '↓ 14% vs prev',
        previewSpent: 'Spent: 684.50 BYN',
        previewInsight:
          'Over the last 30 days you spent 14% less than the previous month. Top category is Shopping (52%), followed by Cafes (27%).',
        previewCats: [
          { label: 'Shopping', pct: 52 },
          { label: 'Cafes', pct: 27 },
          { label: 'Transport', pct: 21 },
        ],
        previewChatLink: 'Open Flex AI chat',
        cards: [
          {
            tag: 'HOME WIDGET',
            title: '30-day spending overview',
            desc: 'A futuristic card right below your balance: month-over-month delta, top 3 categories, and a 1-line collapsed pill mode.',
          },
          {
            tag: 'IN CHATS',
            title: 'Pinned Flex AI chat',
            desc: 'Always pinned at the top alongside Support and Community. Ask about your spending, live BTC/USD rates, or card tiers.',
          },
          {
            tag: 'ON THE SITE',
            title: '24/7 live consultant',
            desc: 'Explains Mint, Graphite, and Obsidian cards, iOS/Android PWA installation, and current market quotes.',
          },
          {
            tag: 'SECURITY',
            title: 'Strict Read-Only isolation',
            desc: 'All math runs in PostgreSQL scoped to your user_id; only anonymized aggregates reach the LLM, with zero mutation tools.',
          },
        ],
      },
      faqEyebrow: 'FAQ',
      faqTitle: 'Frequently asked questions',
      faqAskAi: '✦ Ask Flex AI',
      faqs: [
        {
          q: 'How do I enter Web Banking and create an account?',
          a: 'Click "Web Banking" in the header to open sign-in and registration. Once contacts are verified, you immediately get accounts, virtual cards, transfers, and Flex Chat.',
        },
        {
          q: 'How do I unlock Crypto and Flex Earn?',
          a: 'Every new account starts on Basic with full fiat banking. To enable Pro, the crypto workspace, and Earn pools, submit a KYC application in Profile — once approved, an isolated Level-2 CryptoToken is issued.',
        },
        {
          q: 'How are tokens, cards, and transfers secured?',
          a: 'Flex uses two-tier JWS authentication with separate signing keys (kid), single-use refresh rotation, and automatic full-session revocation on token reuse. All ledger entries run atomically in PostgreSQL 16 with FOR UPDATE locks, and card details are Fernet-encrypted.',
        },
        {
          q: 'How does the mobile app compare to Web Banking?',
          a: 'The mobile app is built for everyday on-the-go banking with Face ID / Touch ID biometrics. Web Banking opens instantly in any desktop or mobile browser with real-time sync.',
        },
        {
          q: 'Can I test Flex with demo data?',
          a: 'Yes! A ready-to-use Pro demo account (pro@flex.by) is available with cards, transactions, crypto portfolio, and active chats. You can also ask Flex AI in the bottom-right corner.',
        },
      ],
    },
    tariffs: {
      eyebrow: 'FLEX CARDS & PLANS',
      title: 'Three signature Flex cards',
      subtitle:
        'From everyday multi-currency banking to crypto widgets and Flex Earn — pick the tier that fits your workflow.',
      openPrefix: 'Open',
      cards: [
        {
          skinId: 'mint',
          name: 'Flex Mint',
          badge: 'Standard · Basic',
          price: '0 BYN / mo',
          subtitle: 'Everyday banking, multi-currency accounts, and zero-fee transfers inside Flex.',
          features: [
            'Accounts in 4 currencies: BYN, USD, EUR, RUB',
            'Instant virtual card issuance & custom limits',
            'Flex Chat with in-thread transfers & requests',
            'Transaction history, statements & unified search',
          ],
        },
        {
          skinId: 'dark',
          name: 'Flex Graphite',
          badge: 'Advanced · Pro',
          price: 'After KYC',
          subtitle: 'Fiat and crypto under one roof: customizable widget desk and instant swaps.',
          features: [
            'Everything in Mint without restrictions',
            'Crypto desk: live rates, portfolio, Fear & Greed',
            'Level-2 CryptoToken isolation + biometrics',
            'Crypto envelopes in chat & external card linking',
          ],
        },
        {
          skinId: 'emerald',
          name: 'Flex Obsidian',
          badge: 'Flagship · Pro + Earn',
          price: 'Full Flex',
          subtitle: 'Flagship card for active capital management and passive yield.',
          accent: true,
          features: [
            'Everything in Graphite + priority execution',
            'Flex Earn placements up to 8.5% APY',
            'Extended daily limits & cashback analytics',
            'Priority Flex Support with ticket rating',
          ],
        },
      ],
      compareEyebrow: 'PLAN COMPARISON',
      compareTitle: 'Mint · Graphite · Obsidian',
      paramCol: 'Feature',
      rows: [
        { label: 'Access tier', mint: 'Basic', graphite: 'Pro (KYC)', obsidian: 'Pro + Earn' },
        { label: 'Monthly fee', mint: '0 BYN / mo', graphite: '0 BYN after KYC', obsidian: '0 BYN in Flex' },
        { label: 'Fiat accounts', mint: 'BYN · USD · EUR · RUB', graphite: 'BYN · USD · EUR · RUB', obsidian: 'BYN · USD · EUR · RUB' },
        { label: 'Virtual cards & freeze', mint: 'Included', graphite: 'Included + linked cards', obsidian: 'Included + extended limits' },
        { label: 'Crypto desk & widgets', mint: '—', graphite: 'Full access', obsidian: 'Full access' },
        { label: 'CryptoToken + biometrics', mint: 'Level 1 (JWS)', graphite: 'Levels 1 & 2', obsidian: 'Levels 1 & 2' },
        { label: 'Flex Earn yield', mint: '—', graphite: 'Standard pools', obsidian: 'Up to 8.5% APY' },
        { label: 'Flex Chat money & gifts', mint: 'Fiat transfers', graphite: 'Fiat + crypto envelopes', obsidian: 'Fiat + crypto envelopes' },
      ],
    },
    tech: {
      eyebrow: 'ARCHITECTURE & SECURITY',
      title: 'How Flex is built',
      subtitle:
        'A modular FastAPI + PostgreSQL 16 monolith layered into routers → services → repositories, engineered for atomic money handling and predictable security.',
      authEyebrow: 'TWO-TIER ACCESS MODEL',
      authTitle: 'Interactive token flow',
      level1Tab: 'Level 1 · Banking',
      level2Tab: 'Level 2 · Crypto',
      level1Nodes: [
        { step: '01', title: 'Access Token · 15 min', desc: 'Signed with Level-1 kid. Authorizes accounts, cards, history, and WebSocket chat.' },
        { step: '02', title: 'Refresh Rotation · 30 d', desc: 'Single-use rotation bound to device_id and session family sid (httpOnly cookie on web).' },
        { step: '03', title: 'Token Theft Detection', desc: 'Replaying an old refresh token immediately revokes the entire sid on the server (403 TOKEN_REVOKED).' },
      ],
      level2Nodes: [
        { step: '01', title: 'Isolated CryptoToken', desc: 'Separate signing key kid and audience aud: crypto-api. No refresh mechanism by design.' },
        { step: '02', title: 'Strict TTL · 10 / 30 min', desc: 'Expires after 10 minutes idle or 30 minutes maximum active session inside Crypto.' },
        { step: '03', title: 'Pro + KYC + Biometrics', desc: 'Requires approved KYC status and, when enabled in Profile, a device hardware secret.' },
      ],
      pillarsEyebrow: 'ENGINEERING PRINCIPLES',
      pillarsTitle: 'How Flex stays reliable',
      pillars: [
        {
          eyebrow: 'FINANCIAL PRECISION',
          metric: '39 tables · 9 migrations',
          title: 'Zero-float double-entry ledger',
          points: [
            'All amounts are stored strictly as bigint minor units (2 decimals fiat, 8 crypto) — zero float rounding drift.',
            'Every transaction balances to zero via ledger_entries and system clearing accounts.',
            'Deferred PostgreSQL 16 triggers and FOR UPDATE row locks enforce integrity without an ORM.',
          ],
        },
        {
          eyebrow: 'CRYPTOGRAPHY & ANTI-FRAUD',
          metric: 'Argon2id · Fernet · HMAC',
          title: 'Storage-level data protection',
          points: [
            'Passwords, PINs, and biometric secrets use Argon2id in a worker thread pool so the event loop never stalls.',
            'Card PAN and CVV are encrypted with Fernet (AES-128-CBC + HMAC) — only pan_last4 is stored in plaintext.',
            'Full auth_events audit log, 15-min sliding brute-force window, and 3 / 10 biometric lockout thresholds.',
          ],
        },
        {
          eyebrow: 'DEPLOYMENT TOPOLOGY',
          metric: 'Caddy 2 · FastAPI · Docker',
          title: 'Single origin & network isolation',
          points: [
            'Caddy serves the web bundle and reverse-proxies HTTPS/WSS to /api/* on one origin with zero extra CORS hops.',
            'PostgreSQL 16 stays inside an isolated Docker network with no public port; chat files live in a dedicated volume.',
            'Background market feeds and token cleanup elect a leader using pg_try_advisory_xact_lock.',
          ],
        },
      ],
      stackEyebrow: 'TECH STACK',
      stackTitle: 'Project technologies',
      stackGroups: [
        { title: 'Client & UI', subtitle: 'Mobile app and web cabinet', items: ['React Native 0.86', 'Expo Router 57', 'TypeScript 6', 'Reanimated 4', 'TanStack Query', 'i18next (RU/EN/BE)'] },
        { title: 'Backend & Data', subtitle: 'Modular monolith & raw SQL', items: ['Python 3.12', 'FastAPI', 'Pydantic v2', 'PostgreSQL 16', 'asyncpg (SQL)', 'WebSocket'] },
        { title: 'Security & DevOps', subtitle: 'Cryptography, tests & prod', items: ['JWS (PyJWT)', 'Argon2id', 'Fernet AES-128', 'Docker Compose', 'Caddy 2 HTTPS', 'pytest · OpenAPI'] },
      ],
      teamEyebrow: 'ENGINEERING TEAM',
      teamTitle: 'People behind Flex',
      teamMeta: '4 engineers · OpenAPI contract · CI/CD',
      team: [
        { id: 'saveliy', name: 'Saveliy Davydovich', short: 'SD', role: 'Team Lead / Product Owner', area: 'Frontend & Integration', gradient: 'linear-gradient(135deg, #39C693 0%, #1C6E52 100%)' },
        { id: 'maksim', name: 'Maksim Kamyno', short: 'MK', role: 'Frontend & Technical Writer', area: 'UI Modules & Docs', gradient: 'linear-gradient(135deg, #6FA8F0 0%, #2C5E9E 100%)' },
        { id: 'rodion', name: 'Rodion Khramtsov', short: 'RK', role: 'Backend & DevOps', area: 'FastAPI · PostgreSQL · Infra', gradient: 'linear-gradient(135deg, #2FB5B0 0%, #196869 100%)' },
        { id: 'alexander', name: 'Alexander Kukulyansky', short: 'AK', role: 'Backend & QA Engineer', area: 'Services · Automated Tests', gradient: 'linear-gradient(135deg, #B0A0F0 0%, #6351A8 100%)' },
      ],
    },
    download: {
      title: 'Flex on every device you use',
      subtitle:
        'Setup guides for iPhone, Android, and instant browser access with real-time sync across accounts, cards, and chats.',
      iosEyebrow: '01 · IPHONE & IOS 26+',
      iosTitle: 'Flex for iPhone',
      iosDesc:
        'Native mobile app with hardware Face ID biometrics, Haptics tactile feedback, and device-bound crypto session protection.',
      iosSteps: [
        { label: 'TestFlight or local macOS build', detail: 'Open the TestFlight invite or run npx expo run:ios to build the dev-client directly onto your iPhone.' },
        { label: 'Connect to flexbank.online', detail: 'Set EXPO_PUBLIC_API_URL=https://flexbank.online/api/v1 (or leave blank for offline demo mode).' },
        { label: 'Enable Face ID in Profile', detail: 'After your first sign-in, turn on biometrics to guard Level-2 access to Crypto and Flex Earn.' },
      ],
      iosCta: 'Build instructions on GitHub →',
      androidEyebrow: '02 · ANDROID 12+',
      androidTitle: 'Flex for Android',
      androidDesc:
        'Full mobile client featuring virtual cards, crypto widgets, unified search, and instant WebSocket chat with transfers.',
      androidSteps: [
        { label: 'Download APK or build dev-client', detail: 'Grab the latest APK from flex-fe GitHub releases or build locally via npx expo run:android.' },
        { label: 'Install on your device', detail: 'Allow installation from your browser or file manager in Android security settings and launch Flex.' },
        { label: 'Quick start with demo account', detail: 'Sign in with your own account or pro@flex.by / FlexDemo2026! to explore every section right away.' },
      ],
      androidCta: 'Download release on GitHub →',
      webEyebrow: '03 · WEB & PWA · WINDOWS · MACOS · LINUX · MOBILE BROWSER',
      webTitle: 'Web Banking straight in your browser',
      webCta: 'Open Web Banking →',
      webCol1Title: 'Zero installation required',
      webCol1Desc:
        'Desktop opens a full workspace with a left sidebar and 2-column Bento dashboards, while mobile browsers adapt cleanly to smaller screens.',
      webCol2Title: 'Pin as an app (PWA)',
      webCol2Desc:
        'In Safari tap Share → Add to Home Screen, or in Chrome click Install App in the address bar to launch Flex in a standalone window.',
      mockups: {
        greeting: 'Good afternoon ☀️',
        userName: 'Saveliy',
        totalBalance: 'TOTAL BALANCE',
        quickActions: ['Transfer', 'Top up', 'Swap', 'Pay'],
        tabs: ['Home', 'Crypto', 'Cards'],
        cryptoPortfolio: 'CRYPTO PORTFOLIO',
        greed: 'Greed',
        chatOnline: '● online',
        chatNote: 'In-chat transfer · credited ✓✓',
        monthDelta: '+4.2% this month',
        available: 'Available',
        messagesTab: 'Messages',
        chatTransfer: '🎁 Anna K. · Chat',
      },
    },
    ai: {
      fabLabel: 'Flex AI · Support',
      botBadge: 'AI Bot',
      onlineLabel: 'Online · instant replies',
      welcome:
        'Hi! I am Flex AI, your virtual banking assistant. Ask me about card plans, crypto & KYC, security, app setup, or demo credentials.',
      placeholder: 'Ask anything about Flex...',
      quickPrompts: ['What plans exist?', 'How to unlock Pro & KYC?', 'How is money secured?', 'Demo login credentials'],
      replies: {
        tariffs: {
          text: 'Flex offers three signature card plans: Mint (Basic fiat, 0 BYN), Graphite (Pro + crypto desk after KYC), and Obsidian (Flagship + Flex Earn up to 8.5% APY).',
          action: 'Compare plans',
        },
        pro: {
          text: 'To unlock Crypto, portfolio widgets, and Flex Earn, open Profile inside Web Banking and submit a KYC request. Once approved, an isolated Level-2 CryptoToken is issued.',
          action: 'Token flow',
        },
        download: {
          text: 'The Download page has setup instructions for iPhone (TestFlight / dev build), Android (APK), and Web / PWA.',
          action: 'Open install guides',
        },
        security: {
          text: 'Flex combines two-tier JWS tokens with rotation & theft detection, Fernet card encryption, Argon2id password hashing, and an atomic PostgreSQL 16 Double-Entry Ledger.',
          action: 'Architecture details',
        },
        demo: {
          text: 'You can test all features with our Pro demo account: pro@flex.by / FlexDemo2026! (local dev verification code is 000000).',
          action: 'Open Web Banking',
        },
        team: {
          text: 'Flex is engineered by a 4-person team: Saveliy Davydovich, Maksim Kamyno, Rodion Khramtsov, and Alexander Kukulyansky.',
          action: 'Meet the team',
        },
        fallback: {
          text: 'Flex includes multi-currency accounts, virtual cards, crypto widgets, in-chat transfers, and bank-wide search. What would you like to explore?',
          action: 'Tech & Team',
        },
      },
    },
  },

  be: {
    chrome: {
      nav: { home: 'Пра банк', tariffs: 'Тарыфы', tech: 'Тэхналогіі і каманда', download: 'Спампаваць' },
      ctaDesktop: 'Інтэрнэт-банк →',
      ctaMobile: 'Усталяваць',
      disclaimer:
        'Вучэбны фінтех-праект · Грашовыя аперацыі і знешнія плацяжы ў праекце сімулююцца. Рынкавыя даныя сінхранізуюцца праз API.',
      apiStatus: 'Статус API',
      footerMeta: '© 2026 Flex · Версія 1.0 · HTTPS / WSS · JWS Auth',
    },
    card3d: {
      moreAboutTariffs: 'Падрабязней пра тарыфы →',
      tierLabels: { mint: 'Basic · 0 BYN', dark: 'Pro · Crypto', emerald: 'Pro + Earn' },
    },
    home: {
      badge: 'Фіят · Крыпта · P2P-чат · Імгненныя пераводы',
      heroTitleLead: 'Банк, у якім грошы ',
      heroTitleAccent: 'рухаюцца ў адным патоку',
      heroDesc:
        'Flex аб’ядноўвае мультывалютныя рахункі, разумныя віртуальныя карты, крыптапартфель з наладжвальнымі віджэтамі і абаронены чат з пераводамі проста ў перапісцы. Адзін акаўнт — імгненная сінхранізацыя на тэлефоне і ў браўзеры.',
      ctaBank: 'Адкрыць інтэрнэт-банк →',
      ctaDownload: 'Спампаваць праграму',
      metrics: [
        ['2 узроўні', 'JWS + CryptoToken'],
        ['< 120 мс', 'WebSocket-чат'],
        ['3 мовы', 'RU · EN · BE'],
      ],
      ecoEyebrow: 'ЭКАСІСТЭМА FLEX',
      ecoTitle: 'Усё для штодзённых фінансаў і крыпты',
      ecoLink: 'Тэхналогіі і каманда →',
      cardsBadge: 'Карты і фіят',
      cardsTitle: 'Разумныя віртуальныя карты і мультывалюта',
      cardsDesc:
        'Імгненны выпуск карт у 4 валютах, абаронены 3D-пераварот з рэквізітамі, замарозка адным дотыкам, персанальныя ліміты, прывязка іншых карт і выпіскі за любы перыяд.',
      cardsTags: ['BYN · USD · EUR · RUB', 'Замарозка лёдам', 'Double-Entry Ledger', 'Выпіскі і ліміты'],
      cryptoBadge: 'Pro + KYC',
      cryptoTitle: 'Крыпта-працоўны стол',
      cryptoDesc:
        'Наладжвальны стол з віджэтаў: партфель, індэкс Fear & Greed, лідары рынку, канвертар, навіны і Earn-размяшчэнні за ізаляваным CryptoToken.',
      btcPortfolioLabel: 'BTC Партфель',
      earnLabel: 'Flex Earn',
      earnValue: 'да 8.5% APY',
      chatBadge: 'Flex Chat · WebSocket',
      chatTitle: 'Грошы проста ў перапісцы',
      chatDesc:
        'Агульны Flex Lobby, асабістыя дыялогі, падтрымка з ацэнкай, фота і PDF-укладанні, а таксама пераводы, запыты грошай і крыпта-канверты ў чаце.',
      chatEnvelopeTitle: '🎁 Крыпта-канверт у чаце',
      chatEnvelopeMeta: 'Адпраўлена Ганне К. · імгненна',
      searchBadge: 'Адзіны пошук · ⌘K',
      searchTry: 'Паспрабуй:',
      searchTitle: 'Разумны пошук па ўсім банку за мілісекунды',
      searchDesc:
        'Адзін запыт знаходзіць аперацыі, карты па апошніх лічбах, крыптавалюты, навіны, паведамленні і PDF-выпіскі з чатаў з фільтрамі па перыядах і катэгорыях.',
      searchSamples: {
        Coffee: [
          { tag: 'Аперацыя', title: 'Surf Coffee · Карта •• 7421', meta: 'Сёння, 14:20', val: '-12.50 BYN' },
          { tag: 'Чат', title: 'Ганна К.: «Пайшлі ў Coffee пасля пары?»', meta: 'Flex Chat · Асабісты', val: 'Адкрыць' },
        ],
        BTC: [
          { tag: 'Крыпта', title: 'Bitcoin (BTC) · Спот і партфель', meta: '$94 280 · +3.4%', val: '0.042 BTC' },
          { tag: 'Навіна', title: 'BTC абнавіў месячны максімум на фоне попыту', meta: 'RSS · CryptoNews', val: 'Чытаць' },
        ],
        '7421': [
          { tag: 'Карта', title: 'Flex Mint Virtual · •••• 7421', meta: 'Актыўная · Ліміт 5 000 BYN', val: '14 820.50 BYN' },
          { tag: 'Выпіска', title: 'Справаздача па карце •• 7421 (PDF)', meta: 'Укладанне ў чаце', val: '240 KB' },
        ],
      },
      aiSection: {
        eyebrow: 'FLEX AI · READ-ONLY АСІСТЭНТ',
        title: 'Убудаваны ІІ, які разумее ваш бюджэт — і нічога не можа змяніць',
        subtitle:
          'Flex AI працуе на хуткай LLM (Groq) паверх дакладных SQL-агрэгатаў PostgreSQL. Дапамагае разбіраць траты, адказвае ў замацаваным чаце і на сайце — строга ў рэжыме «толькі чытанне», без доступу да пераводаў і чужых рахункаў.',
        ctaTry: 'Паспрабаваць Flex AI зараз →',
        previewBadge: 'Зводка за 30 дзён',
        previewDelta: '↓ 14% да мінулага',
        previewSpent: 'Траты: 684.50 BYN',
        previewInsight:
          'За апошнія 30 дзён вы патрацілі на 14% менш, чым месяцам раней. Галоўная катэгорыя — Пакупкі (52%), на другім месцы Кавярні (27%).',
        previewCats: [
          { label: 'Пакупкі', pct: 52 },
          { label: 'Кавярні', pct: 27 },
          { label: 'Транспарт', pct: 21 },
        ],
        previewChatLink: 'Перайсці ў чат з Flex AI',
        cards: [
          {
            tag: 'НА ГАЛОЎНАЙ',
            title: 'Зводка выдаткаў за 30 дзён',
            desc: 'Футурыстычны віджэт пад балансам: дынаміка да мінулага месяца, топ-3 катэгорыі і згортванне ў адзін кампактны радок.',
          },
          {
            tag: 'У ЧАТАХ',
            title: 'Замацаваны чат з Flex AI',
            desc: 'Заўсёды зверху побач з Падтрымкай і Супольнасцю. Можна спытаць пра свае траты, курсы BTC/USD або выбар карткі Flex.',
          },
          {
            tag: 'НА САЙЦЕ',
            title: 'Жывы кансультант 24/7',
            desc: 'Дапамагае разабрацца з тарыфамі Mint / Graphite / Obsidian, усталяваннем PWA на iOS/Android і актуальнымі курсамі.',
          },
          {
            tag: 'БЯСПЕКА',
            title: 'Строга Read-Only і ізаляцыя',
            desc: 'Уся матэматыка лічыцца ў PostgreSQL па вашым user_id, у мадэль трапляюць толькі абязлічаныя лічбы, без інструментаў запісу.',
          },
        ],
      },
      faqEyebrow: 'FAQ',
      faqTitle: 'Частыя пытанні',
      faqAskAi: '✦ Спытаць у Flex AI',
      faqs: [
        {
          q: 'Як трапіць у інтэрнэт-банк і стварыць акаўнт?',
          a: 'Націсніце «Інтэрнэт-банк» у шапцы сайта — адкрыецца экран уваходу і рэгістрацыі. Пасля пацвярджэння кантактаў вы адразу атрымаеце доступ да рахункаў, віртуальных карт, пераводаў і чата Flex.',
        },
        {
          q: 'Як адкрыць крыпта-раздзел і Flex Earn?',
          a: 'Адразу пасля рэгістрацыі даступны тарыф Basic з усімі фіятнымі аперацыямі. Каб актываваць Pro, крыптапартфель і Earn, дастаткова адправіць заяўку KYC у профілі — пасля ўхвалення выдаецца ізаляваны CryptoToken 2-га ўзроўню.',
        },
        {
          q: 'Наколькі бяспечныя токены, карты і пераводы?',
          a: 'У аснове — двухузроўневая JWS-аўтэнтыфікацыя з рознымі ключамі подпісу (kid), аднаразовай ратацыяй refresh-токенаў і аўтаматычным водгукам сесіі пры крадзяжы. Праводкі выконваюцца атамарна ў PostgreSQL 16 з блакіроўкамі FOR UPDATE, а рэквізіты карт шыфруюцца Fernet.',
        },
        {
          q: 'Чым мабільная праграма адрозніваецца ад вэб-версіі?',
          a: 'Мабільная праграма зручная для штодзённага выкарыстання на хаду — з біяметрыяй Face ID / Touch ID. Вэб-версія запускаецца ў любым браўзеры без усталёўкі і сінхранізуецца ў рэальным часе.',
        },
        {
          q: 'Ці можна пратэсціраваць банк з дэма-данымі?',
          a: 'Так! У праекце ёсць гатовы дэма-акаўнт Pro (pro@flex.by) з гісторыяй аперацый, картамі, крыптапартфелем і актыўнымі чатамі. Падрабязнасці можна спытаць і ў Flex AI справа ўнізе.',
        },
      ],
    },
    tariffs: {
      eyebrow: 'КАРТЫ І ТАРЫФЫ FLEX',
      title: 'Тры фірменныя карты Flex',
      subtitle:
        'Ад штодзённага мультывалютнага рахунку да крыптапартфеля і Flex Earn — абярыце карту пад вашы задачы.',
      openPrefix: 'Адкрыць',
      cards: [
        {
          skinId: 'mint',
          name: 'Flex Mint',
          badge: 'Базавы · Basic',
          price: '0 BYN / мес',
          subtitle: 'Штодзённы банкінг, мультывалютныя рахункі і пераводы без камісій унутры Flex.',
          features: [
            'Рахункі ў 4 валютах: BYN, USD, EUR, RUB',
            'Імгненны выпуск віртуальных карт і ліміты',
            'Flex Chat з пераводамі і запытамі грошай',
            'Гісторыя аперацый, выпіскі і разумны пошук',
          ],
        },
        {
          skinId: 'dark',
          name: 'Flex Graphite',
          badge: 'Пашыраны · Pro',
          price: 'Пасля KYC',
          subtitle: 'Фіят і крыпта ў адным дадатку: наладжвальны стол віджэтаў і імгненны абмен.',
          features: [
            'Усё з тарыфу Mint без абмежаванняў',
            'Крыпта-працоўны стол: курсы, партфель, Fear & Greed',
            'Двухузроўневая абарона CryptoToken + біяметрыя',
            'Крыпта-канверты ў чаце і прывязка іншых карт',
          ],
        },
        {
          skinId: 'emerald',
          name: 'Flex Obsidian',
          badge: 'Флагман · Pro + Earn',
          price: 'Максімум Flex',
          subtitle: 'Флагманская карта для актыўнага кіравання капіталам і пасіўнага даходу.',
          accent: true,
          features: [
            'Усё з тарыфу Graphite + прыярытэт аперацый',
            'Flex Earn-размяшчэнні з даходнасцю да 8.5% APY',
            'Павышаныя дзённыя ліміты і кэшбэк-аналітыка',
            'Прыярытэтная падтрымка Flex з ацэнкай зваротаў',
          ],
        },
      ],
      compareEyebrow: 'ПАРАЎНАННЕ ЎМОЎ',
      compareTitle: 'Mint · Graphite · Obsidian',
      paramCol: 'Параметр',
      rows: [
        { label: 'Узровень доступу', mint: 'Basic', graphite: 'Pro (KYC)', obsidian: 'Pro + Earn' },
        { label: 'Абслугоўванне', mint: '0 BYN / мес', graphite: '0 BYN пасля KYC', obsidian: '0 BYN у праекце Flex' },
        { label: 'Фіятныя рахункі', mint: 'BYN · USD · EUR · RUB', graphite: 'BYN · USD · EUR · RUB', obsidian: 'BYN · USD · EUR · RUB' },
        { label: 'Віртуальныя карты і замарозка', mint: 'Так', graphite: 'Так + прывязаныя карты', obsidian: 'Так + пашыраныя ліміты' },
        { label: 'Крыпта-працоўны стол і віджэты', mint: '—', graphite: 'Поўны доступ', obsidian: 'Поўны доступ' },
        { label: 'Абарона CryptoToken + біяметрыя', mint: 'Узровень 1 (JWS)', graphite: 'Узроўні 1 і 2', obsidian: 'Узроўні 1 і 2' },
        { label: 'Flex Earn (даходнасць)', mint: '—', graphite: 'Базавыя пулы', obsidian: 'Да 8.5% APY' },
        { label: 'Пераводы і канверты ў Flex Chat', mint: 'Фіят-пераводы', graphite: 'Фіят + крыпта-канверты', obsidian: 'Фіят + крыпта-канверты' },
      ],
    },
    tech: {
      eyebrow: 'АРХІТЭКТУРА І БЯСПЕКА',
      title: 'Як уладкаваны Flex',
      subtitle:
        'Модульны маналіт FastAPI + PostgreSQL 16 са слаямі routers → services → repositories, створаны дзеля атамарнасці грошай і прадказальнай бяспекі.',
      authEyebrow: 'ДВУХУЗРОЎНЕВАЯ МАДЭЛЬ ДОСТУПУ',
      authTitle: 'Інтэрактыўная схема токенаў',
      level1Tab: 'Узровень 1 · Банк',
      level2Tab: 'Узровень 2 · Крыпта',
      level1Nodes: [
        { step: '01', title: 'Access Token · 15 хв', desc: 'Падпісаны ключом kid узроўню 1. Адкрывае рахункі, карты, гісторыю аперацый і WebSocket-чат.' },
        { step: '02', title: 'Refresh Rotation · 30 дз', desc: 'Аднаразовая ратацыя з прывязкай да device_id і сямейства сесіі sid (у браўзеры — httpOnly cookie).' },
        { step: '03', title: 'Дэтэкт крадзяжу токена', desc: 'Паўторнае прад’яўленне старога refresh імгненна адклікае ўвесь sid на серверы (403 TOKEN_REVOKED).' },
      ],
      level2Nodes: [
        { step: '01', title: 'Ізаляваны CryptoToken', desc: 'Асобны ключ подпісу kid і аўдыторыя aud: crypto-api. Працуе без refresh-механізму.' },
        { step: '02', title: 'Жорсткі TTL · 10 / 30 хв', desc: 'Згарае праз 10 хвілін бяздзейнасці або максімум праз 30 хвілін актыўнай працы ў крыптараздзеле.' },
        { step: '03', title: 'Pro + KYC + Біяметрыя', desc: 'Патрабуе ўхваленага статусу KYC і, пры ўключэнні ў профілі, апаратны сакрэт прылады.' },
      ],
      pillarsEyebrow: 'ІНЖЫНЕРНЫЯ РАШЭННІ',
      pillarsTitle: 'Прынцыпы надзейнасці Flex',
      pillars: [
        {
          eyebrow: 'БАНКАЎСКАЯ ДАКЛАДНАСЦЬ',
          metric: '39 табліц · 9 міграцый',
          title: 'Леджэр падвойнага запісу без float',
          points: [
            'Усе сумы захоўваюцца строга ў bigint (мінорныя адзінкі: 2 знакі для фіяту, 8 для крыпты) — без памылак акруглення.',
            'Кожная транзакцыя балансуецца ў нуль праз ledger_entries і сістэмныя клірынгавыя рахункі.',
            'Цэласнасць гарантуюць адкладзеныя трыгеры PostgreSQL 16 і блакіроўкі FOR UPDATE без ORM.',
          ],
        },
        {
          eyebrow: 'КРЫПТАГРАФІЯ І АНТЫФРОД',
          metric: 'Argon2id · Fernet · HMAC',
          title: 'Абарона даных на ўзроўні сховішча',
          points: [
            'Паролі, PIN і біяметрыя хешуюцца Argon2id у асобным пуле патокаў, каб не тармазіць event loop.',
            'Нумары карт (PAN) і CVV шыфруюцца Fernet (AES-128-CBC + HMAC) — адкрытым застаецца толькі pan_last4.',
            'Журнал auth_events, акно 15 хвілін супраць брутфорсу і аўтаблакіроўка біяметрыі пасля 3 / 10 памылак.',
          ],
        },
        {
          eyebrow: 'ІНФРАСТРУКТУРА І ДЭПЛОЙ',
          metric: 'Caddy 2 · FastAPI · Docker',
          title: 'Адзіны origin і ізаляцыя сеткі',
          points: [
            'Caddy раздае кліент і праксіруе HTTPS/WSS на /api/* з аднаго дамена без лішніх CORS-праходаў.',
            'PostgreSQL 16 працуе толькі ва ўнутранай сетцы Docker без знешняга порта; укладанні вынесены ў том chat_files.',
            'Фонавы планіроўшчык каціровак і ачысткі токенаў выбірае лідара праз pg_try_advisory_xact_lock.',
          ],
        },
      ],
      stackEyebrow: 'СТЭК РАСПРАЦОЎКІ',
      stackTitle: 'Тэхналогіі праекта',
      stackGroups: [
        { title: 'Кліент і UI', subtitle: 'Мабільная праграма і вэб-кабінет', items: ['React Native 0.86', 'Expo Router 57', 'TypeScript 6', 'Reanimated 4', 'TanStack Query', 'i18next (RU/EN/BE)'] },
        { title: 'Сервер і даныя', subtitle: 'Модульны маналіт і SQL-слой', items: ['Python 3.12', 'FastAPI', 'Pydantic v2', 'PostgreSQL 16', 'asyncpg (SQL)', 'WebSocket'] },
        { title: 'Бяспека і DevOps', subtitle: 'Крыптаграфія, тэсты і прод', items: ['JWS (PyJWT)', 'Argon2id', 'Fernet AES-128', 'Docker Compose', 'Caddy 2 HTTPS', 'pytest · OpenAPI'] },
      ],
      teamEyebrow: 'КАМАНДА РАСПРАЦОЎКІ',
      teamTitle: 'Хто стварае Flex',
      teamMeta: '4 інжынеры · OpenAPI-кантракт · CI/CD',
      team: [
        { id: 'saveliy', name: 'Савелій Давыдовіч', short: 'СД', role: 'Team Lead / Product Owner', area: 'Frontend і інтэграцыя', gradient: 'linear-gradient(135deg, #39C693 0%, #1C6E52 100%)' },
        { id: 'maksim', name: 'Максім Камына', short: 'МК', role: 'Frontend & Technical Writer', area: 'UI-модулі і дакументацыя', gradient: 'linear-gradient(135deg, #6FA8F0 0%, #2C5E9E 100%)' },
        { id: 'rodion', name: 'Радзівон Храмцоў', short: 'РХ', role: 'Backend & DevOps', area: 'FastAPI · PostgreSQL · Infra', gradient: 'linear-gradient(135deg, #2FB5B0 0%, #196869 100%)' },
        { id: 'alexander', name: 'Аляксандр Кукулянскі', short: 'АК', role: 'Backend & QA Engineer', area: 'Сэрвісы · Аўтатэсты · Якасць', gradient: 'linear-gradient(135deg, #B0A0F0 0%, #6351A8 100%)' },
      ],
    },
    download: {
      title: 'Flex на кожнай вашай прыладзе',
      subtitle:
        'Сабралі інструкцыі для iPhone, Android і запуску проста ў браўзеры з імгненнай сінхранізацыяй рахункаў, карт і перапісак.',
      iosEyebrow: '01 · IPHONE І IOS 26+',
      iosTitle: 'Flex для iPhone',
      iosDesc:
        'Натыўная праграма з апаратнай біяметрыяй Face ID, тактыльным водгукам Haptics і абаронай крыптасесіі на ўзроўні прылады.',
      iosSteps: [
        { label: 'TestFlight або лакальная зборка на macOS', detail: 'Адкрыйце запрашэнне TestFlight або выканайце npx expo run:ios для зборкі dev-client наўпрост на iPhone.' },
        { label: 'Падключэнне да сервера flexbank.online', detail: 'Пазначце EXPO_PUBLIC_API_URL=https://flexbank.online/api/v1 (або пакіньце пустым для аўтаномнага дэма-рэжыму).' },
        { label: 'Актывацыя Face ID у профілі', detail: 'Пасля першага ўваходу ўключыце біяметрыю — яна абароніць другі ўзровень доступу да крыптапартфеля і Flex Earn.' },
      ],
      iosCta: 'Інструкцыя зборкі на GitHub →',
      androidEyebrow: '02 · ANDROID 12+',
      androidTitle: 'Flex для Android',
      androidDesc:
        'Паўнавартасны кліент з віртуальнымі картамі, крыпта-віджэтамі, поўнатэкставым пошукам і імгненным WebSocket-чатам з пераводамі.',
      androidSteps: [
        { label: 'Загрузка APK або зборка dev-client', detail: 'Спампуйце актуальны APK з рэлізаў рэпазіторыя flex-fe або збярыце лакальна камандай npx expo run:android.' },
        { label: 'Усталёўка на смартфон', detail: 'Дазвольце ўсталёўку з браўзера або файлавага менеджара ў наладах бяспекі Android і запусціце файл.' },
        { label: 'Хуткі старт з дэма-акаўнтам', detail: 'Увайдзіце пад сваім акаўнтам або тэставым pro@flex.by / FlexDemo2026! — усе раздзелы адкрыюцца адразу.' },
      ],
      androidCta: 'Спампаваць рэліз на GitHub →',
      webEyebrow: '03 · WEB І PWA · WINDOWS · MACOS · LINUX · МАБІЛЬНЫ БРАЎЗЕР',
      webTitle: 'Інтэрнэт-банк проста ў браўзеры',
      webCta: 'Адкрыць інтэрнэт-банк →',
      webCol1Title: 'Працуе без усталёўкі',
      webCol1Desc:
        'На камп’ютары адкрываецца прасторны кабінет з левым сайдбарам і 2-калонкавымі дашбордамі, а на смартфоне аўтаматычна перабудоўваецца пад мабільны экран.',
      webCol2Title: 'Замацуйце як праграму (PWA)',
      webCol2Desc:
        'У Safari націсніце «Падзяліцца → На экран Дадому», а ў Chrome — значок «Усталяваць праграму» ў адрасным радку. Flex адкрыецца ў асобным акне.',
      mockups: {
        greeting: 'Добры дзень ☀️',
        userName: 'Савелій',
        totalBalance: 'АГУЛЬНЫ БАЛАНС',
        quickActions: ['Перавод', 'Папоўніць', 'Абмен', 'Аплаціць'],
        tabs: ['Галоўная', 'Крыпта', 'Карты'],
        cryptoPortfolio: 'КРЫПТАПАРТФЕЛЬ',
        greed: 'Прагнасць',
        chatOnline: '● анлайн',
        chatNote: 'Перавод у перапісцы · залічана ✓✓',
        monthDelta: '+4.2% за месяц',
        available: 'Даступна',
        messagesTab: 'Паведамленні',
        chatTransfer: '🎁 Ганна К. · Чат',
      },
    },
    ai: {
      fabLabel: 'Flex AI · Падтрымка',
      botBadge: 'ІІ-бот',
      onlineLabel: 'Анлайн · адказвае імгненна',
      welcome:
        'Прывітанне! Я Flex AI — віртуальны памочнік банка. Раскажу пра карты, крыпта-раздзел, бяспеку, усталёўку на тэлефон або падкажу дэма-доступ.',
      placeholder: 'Задайце пытанне пра Flex...',
      quickPrompts: ['Якія ёсць тарыфы?', 'Як адкрыць Pro і KYC?', 'Як абаронены грошы?', 'Падкажы дэма-доступ'],
      replies: {
        tariffs: {
          text: 'У Flex тры фірменныя карты-тарыфы: Mint (базавы фіят 0 BYN), Graphite (Pro + крыпта-стол пасля KYC) і Obsidian (флагман + Flex Earn да 8.5% APY).',
          action: 'Параўнаць тарыфы',
        },
        pro: {
          text: 'Каб адкрыць крыпта-раздзел, партфель і Flex Earn, перайдзіце ў профіль унутры інтэрнэт-банка і адпраўце заяўку KYC. Пасля ўхвалення выдаецца ізаляваны CryptoToken 2-га ўзроўню.',
          action: 'Схема токенаў',
        },
        download: {
          text: 'На старонцы «Спампаваць» сабраны інструкцыі для iPhone (TestFlight / dev-зборка), Android (APK) і Web/PWA.',
          action: 'Адкрыць інструкцыі',
        },
        security: {
          text: 'Flex выкарыстоўвае двухузроўневыя JWS-токены з ратацыяй і дэтэктам крадзяжу, шыфраванне карт (Fernet), Argon2id і атамарны Double-Entry Ledger у PostgreSQL 16.',
          action: 'Падрабязней пра бяспеку',
        },
        demo: {
          text: 'Для праверкі ўсіх функцый даступны дэма-акаўнт Pro: pro@flex.by / FlexDemo2026! (код пацвярджэння ў лакальным dev — 000000).',
          action: 'Адкрыць Інтэрнэт-банк',
        },
        team: {
          text: 'Flex распрацоўвае каманда з 4 інжынераў: Савелій Давыдовіч, Максім Камына, Радзівон Храмцоў і Аляксандр Кукулянскі.',
          action: 'Глядзець каманду',
        },
        fallback: {
          text: 'У Flex даступны мультывалютныя рахункі, віртуальныя карты, крыпта-віджэты, чат з пераводамі і разумны пошук. Што паказаць падрабязней?',
          action: 'Тэхналогіі і каманда',
        },
      },
    },
  },
};
