export type FriendDto = {
  id: string;
  name: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
  km: number;
  vibe: string;
  palette: string;
  greeting: string;
  exchanged: number;
};

export type InvItemDto = {
  invId: number;
  itemId: string;
  name: string;
  category: string;
  rarity: "N" | "R" | "SR" | string;
  story: string;
  origin: string;
  width: number;
  source: string;
  note: string;
  placed: boolean;
  x: number | null;
  y: number | null;
  scale: number;
  rot: number;
  acquiredAt: string;
};

export type ProfileDto = { id: string; name: string; city: string };

export type CatalogDto = {
  id: string;
  name: string;
  category: string;
  rarity: string;
  story: string;
  origin: string;
  width: number;
};

export type AppState = {
  profile: ProfileDto;
  catalog: CatalogDto[];
  friends: FriendDto[];
  inventory: InvItemDto[];
  unread: number;
  totals: { sent: number; received: number; owned: number };
};

export type InboxCard = {
  aiGenerated?: boolean;
  id: number;
  friendId: string;
  friendName: string;
  friendCity: string;
  friendCountry: string;
  palette: string;
  km: number;
  message: string;
  style: string;
  stamp: string;
  giftItemId: string | null;
  giftName: string | null;
  giftRarity: string | null;
  giftClaimed: boolean;
  read: boolean;
  ambient: boolean;
  createdAt: string;
};

export type SentCard = {
  id: number;
  friendId: string;
  friendName: string;
  friendCity: string;
  friendCountry: string;
  palette: string;
  message: string;
  style: string;
  stamp: string;
  giftName: string | null;
  createdAt: string;
};

export type Summary = {
  unread: number;
  latest: { id: number; friendName: string; friendCity: string; palette: string; hasGift: boolean } | null;
};

async function http<T>(url: string, init?: RequestInit): Promise<T> {
  const { demoRequest } = await import("./demo-api");
  return demoRequest<T>(url, init);
}

export const api = {
  state: () => http<AppState>("/api/state"),
  postcards: () => http<{ inbox: InboxCard[]; sent: SentCard[] }>("/api/postcards"),
  summary: () => http<Summary>("/api/postcards/summary"),
  sendPostcard: (body: { friendId: string; message: string; style: string; stamp: string; giftInvId?: number }) =>
    http<{ ok: true; replyEta: number }>("/api/postcards", { method: "POST", body: JSON.stringify(body) }),
  markRead: (id: number) => http<{ ok: true }>(`/api/postcards/${id}`, { method: "PATCH", body: JSON.stringify({ action: "read" }) }),
  claimGift: (id: number) =>
    http<{ ok: true; gift: { invId: number; itemId: string; name: string; rarity: string; story: string } }>(
      `/api/postcards/${id}`,
      { method: "PATCH", body: JSON.stringify({ action: "claim" }) }
    ),
  patchPlacement: (body: { id: number; placed?: boolean; x?: number; y?: number; scale?: number; rot?: number }) =>
    http<{ ok: true }>("/api/inventory", { method: "PATCH", body: JSON.stringify(body) }),
  patchProfile: (body: { name?: string; city?: string }) =>
    http<{ ok: true }>("/api/profile", { method: "PATCH", body: JSON.stringify(body) }),
};

export const SCENES = [
  { id: "cabin", label: "小屋", en: "Cabin" },
  { id: "drift", label: "远方", en: "Drift" },
  { id: "mailbox", label: "信箱", en: "Mailbox" },
  { id: "collection", label: "收藏", en: "Cabinet" },
  { id: "sanctuary", label: "庇护所", en: "Sanctuary" },
] as const;

export type SceneId = (typeof SCENES)[number]["id"];
