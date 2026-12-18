import type {
  AssetKind,
  BalanceSummary,
  BankCard,
  BankCardDetails,
  CryptoLayout,
  EarnProduct,
  FearGreedIndex,
  ExchangeRates,
  MarketAsset,
  Mover,
  MoverDirection,
  NewsItem,
  Portfolio,
  PromoOffer,
  Transaction,
  TransactionFilters,
  UploadFile,
  User,
} from '../types';
import { ApiError } from '../client';
import { respond } from './delay';
import { mockGainers, mockLosers, mockPortfolio, mockPromo, mockRates } from './fixtures';
import {
  defaultCryptoLayout,
  mockEarnProducts,
  mockFearGreed,
  mockNews,
} from './crypto.fixtures';
import { mockMarkets } from './markets.fixtures';
import { requireAccess, requireCrypto } from './auth/guards';
import { mockAuthApi } from './auth';
import { getDb } from './auth/db';
import { mockOperationsApi, mockOperationsState } from './operations';
import { mockChatApi } from './chat';

/**
 * имитация настроек пользователя на сервере: раскладка живёт в памяти до
 * перезапуска приложения
 */
let cryptoLayout: CryptoLayout = defaultCryptoLayout();
const mockAvatars = new Map<string, string>();

/**
 * mock-реализация будущих эндпоинтов FastAPI.
 * сигнатуры повторяют планируемые REST-маршруты, поэтому `services.ts` может
 * подменить реализацию, не затрагивая код фич.
 */
export const mockApi = {
  ...mockAuthApi,
  ...mockOperationsApi,
  ...mockChatApi,

  // приватные данные проверяются так же, как на бэкенде: access или crypto-токен (guards.ts)
  getUser: async (): Promise<User> => {
    const { user } = await requireAccess();
    return respond({
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      avatarUrl: mockAvatars.get(user.id) ?? null,
      phone: user.phone,
      email: user.email,
      role: user.role,
      kycStatus: user.kycStatus,
    });
  },

  getVerificationStatus: async (verificationId: string) => {
    const verification = (await getDb()).verifications[verificationId];
    if (!verification) {
      throw new ApiError({ status: 404, code: 'VERIFICATION_NOT_FOUND', message: 'Verification not found' });
    }
    return respond({ remaining: verification.remaining });
  },

  requestEmailChange: async () => {
    await requireAccess();
    throw new ApiError({ status: 503, code: 'EMAIL_DELIVERY_FAILED', message: 'SMTP is unavailable in mock mode' });
  },

  uploadAvatar: async (file: UploadFile): Promise<User> => {
    const user = await mockApi.getUser();
    mockAvatars.set(user.id, file.uri);
    return { ...user, avatarUrl: file.uri };
  },

  getBalance: async (): Promise<BalanceSummary> => {
    await requireAccess();
    return respond(mockOperationsState.balance());
  },

  getPromo: async (): Promise<PromoOffer> => {
    await requireAccess();
    return respond(mockPromo);
  },

  getCards: async (): Promise<BankCard[]> => {
    await requireAccess();
    return respond(mockOperationsState.cards());
  },

  getCardDetails: async (cardId: string): Promise<BankCardDetails> => {
    await requireAccess();
    const details = mockOperationsState.details().find((item) => item.cardId === cardId);
    if (!details) {
      throw new ApiError({ status: 404, code: 'card_not_found', message: 'Card not found' });
    }
    return respond(details);
  },

  getTransactions: async (params?: TransactionFilters): Promise<Transaction[]> => {
    await requireAccess();
    if (params?.cardId && !mockOperationsState.cards().some((card) => card.id === params.cardId)) {
      throw new ApiError({ status: 404, code: 'card_not_found', message: 'Card not found' });
    }
    const query = params?.query?.toLowerCase();
    const since = params?.from ? Date.parse(params.from) : -Infinity;
    const filtered = mockOperationsState.transactions().filter((item) =>
      (!params?.cardId || item.cardId === params.cardId) &&
      Date.parse(item.occurredAt) >= since &&
      (!query || item.merchant.toLowerCase().includes(query)),
    );
    return respond(filtered.slice(0, params?.limit ?? 100));
  },

  getMarkets: (params?: { kind?: AssetKind }): Promise<MarketAsset[]> => {
    const filtered = params?.kind
      ? mockMarkets.filter((item) => item.kind === params.kind)
      : mockMarkets;
    return respond(filtered);
  },

  getMovers: (direction: MoverDirection): Promise<Mover[]> =>
    respond(direction === 'gainers' ? mockGainers : mockLosers),

  getPortfolio: async (): Promise<Portfolio> => {
    await requireCrypto();
    return respond(mockPortfolio);
  },

  getRates: (): Promise<ExchangeRates> => respond(mockRates),

  getCryptoLayout: async (): Promise<CryptoLayout> => {
    await requireCrypto();
    return respond(cryptoLayout);
  },

  saveCryptoLayout: async (widgets: CryptoLayout['widgets']): Promise<CryptoLayout> => {
    await requireCrypto();
    cryptoLayout = { widgets, updatedAt: new Date().toISOString() };
    return respond(cryptoLayout);
  },

  getNews: (params?: { limit?: number }): Promise<NewsItem[]> =>
    respond(params?.limit ? mockNews.slice(0, params.limit) : mockNews),

  getFearGreed: (): Promise<FearGreedIndex> => respond(mockFearGreed),

  getEarnProducts: async (): Promise<EarnProduct[]> => {
    await requireCrypto();
    return respond(mockEarnProducts);
  },
};

export type MockApi = typeof mockApi;
