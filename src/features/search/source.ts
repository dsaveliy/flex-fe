import { api, API_BASE_URL, USE_MOCK_API } from '@/api';
import { createHttpTransport } from '@/api/client';
import { runWithAuth } from '@/api/authInterceptor';

export type Scope = 'all' | 'crypto' | 'cards';
export type Kind = 'holding' | 'linked' | 'asset' | 'news' | 'earn' | 'card' | 'operation' | 'message' | 'file';
export type Sort = 'relevance' | 'newest' | 'oldest';
export type Hit = {
  id: string; kind: Kind; title: string; target: string;
  extra?: string | null; author?: string | null; happened?: string | null;
};
export type Filters = {
  q: string; scope: Scope; category?: Kind; author?: string;
  since?: string; sort: Sort; offset: number;
};

export const pageSize = 25;
const transport = createHttpTransport(API_BASE_URL);

export async function searchData(f: Filters, signedIn: boolean, unlocked: boolean): Promise<Hit[]> {
  if (!USE_MOCK_API) {
    const auth = unlocked ? 'crypto' : signedIn ? 'access' : 'none';
    const params = new URLSearchParams({ limit: String(pageSize), crypto: String(unlocked) });
    for (const [key, value] of Object.entries(f)) {
      if (value !== undefined && value !== '') params.set(key, String(value));
    }
    return runWithAuth(auth, () => transport.get<Hit[]>('/search?' + params, { auth }));
  }

  const rows: Hit[] = [];
  if (f.scope !== 'cards') {
    const [assets, news] = await Promise.all([api.getMarkets(), api.getNews({ limit: 100 })]);
    for (const a of assets) rows.push({ kind: 'asset', id: a.id, title: a.name, extra: a.symbol, target: a.id });
    for (const n of news) rows.push({ kind: 'news', id: n.id, title: n.title, author: n.source,
      happened: n.publishedAt, extra: n.assetSymbol, target: n.id });
    if (unlocked) for (const h of (await api.getPortfolio()).holdings) rows.push({
      kind: 'holding', id: h.assetId, target: h.assetId, title: assets.find(a => a.id === h.assetId)?.name ?? h.symbol, extra: h.symbol,
    });
    if (unlocked) for (const e of await api.getEarnProducts()) rows.push({
      kind: 'earn', id: e.id, target: e.id, title: 'Earn · ' + e.symbol, extra: e.apyPercent + '%',
    });
  }
  if (signedIn && f.scope !== 'crypto') {
    const [cards, operations] = await Promise.all([api.getCards(), api.getTransactions({ limit: 10000 })]);
    for (const c of await api.getLinkedCards()) rows.push({
      kind: 'linked', id: c.id, target: c.id, title: c.nickname || c.brand, extra: c.brand + ' · •• ' + c.last4, happened: c.createdAt,
    });
    for (const c of cards) rows.push({ kind: 'card', id: c.id, target: c.id, title: c.productName,
      extra: c.brand + ' · •• ' + c.last4 });
    for (const o of operations) rows.push({ kind: 'operation', id: o.id, target: o.cardId,
      title: o.merchant, extra: o.category, happened: o.occurredAt });
    if (f.scope === 'all') {
      for (const room of await api.getChatRooms()) {
        let before: string | undefined;
        do {
          const messages = await api.getChatMessages(room.id, { limit: 100, before });
          for (const m of messages) {
            const meta = { target: room.id, author: m.author?.name, happened: m.createdAt };
            rows.push({ ...meta, kind: 'message', id: m.id, title: m.text });
            for (const a of m.attachments) rows.push({ ...meta, kind: 'file', id: a.id, title: a.name });
          }
          before = messages.length === 100 ? messages[messages.length - 1].id : undefined;
        } while (before);
      }
    }
  }
  const words = f.q.toLowerCase().trim().split(/\s+/);
  const result = rows.filter(r => (!f.category || r.kind === f.category)
    && (!f.since || (!!r.happened && Date.parse(r.happened) >= Date.parse(f.since)))
    && (!f.author || r.author?.toLowerCase().includes(f.author.toLowerCase()))
    && words.every(word => [r.title,r.extra,r.author].some(s => s?.toLowerCase().includes(word))));
  const score = (r: Hit) => words.filter(w => r.title.toLowerCase().includes(w)).length;
  result.sort((a,b) => (f.sort === 'relevance' ? score(b)-score(a) : 0)
    || (f.sort === 'oldest' ? 1 : -1) * ((a.happened ?? '').localeCompare(b.happened ?? ''))
    || a.id.localeCompare(b.id));
  return result.slice(f.offset, f.offset + pageSize);
}
