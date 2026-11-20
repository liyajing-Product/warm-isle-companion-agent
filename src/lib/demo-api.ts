import { demoSupportReply } from "./ai-demo";
import type { AppState, InvItemDto, ProfileDto } from "./types";
import { INITIAL_CARDS, INITIAL_INVENTORY } from "./demo-seed";
import { ITEMS, FRIENDS, composeAmbient, pickGiftForFriend, randomStamp, randomStyle } from "@/server/world";

type Card = {
  id: number; direction: string; friendId: string; message: string; style: string;
  stamp: string; giftItemId: string | null; giftName: string | null;
  giftClaimed: boolean; read: boolean; ambient: boolean; availableAt: number; createdAt: string; aiGenerated?: boolean;
};
type Store = { profile: ProfileDto; inventory: InvItemDto[]; cards: Card[]; nextId: number; lastAmbient: number };
const KEY = "warm-isle-group-demo-v1";
let memory: Store | null = null;

function inventoryItem(itemId: string, invId: number, source: string, note: string): InvItemDto {
  const item = ITEMS.find(i => i.id === itemId)!;
  return { ...item, itemId, invId, source, note, placed: false, x: null, y: null, scale: 1, rot: 0, acquiredAt: new Date().toISOString() };
}

function load(): Store {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as Store;
  } catch { /* Restricted browsers retain progress for this session. */ }
  if (memory) return memory;
  memory = {
    profile: { id: "guest", name: "旅人", city: "杭州" },
    inventory: INITIAL_INVENTORY.map((i, n) => ({ ...inventoryItem(i.itemId, n + 1, i.source, i.note), ...i })),
    cards: INITIAL_CARDS.map((c, n) => ({ giftItemId: null, giftName: null, giftClaimed: false, ...c, id: n + 10, availableAt: c.availableAt.getTime(), createdAt: ("createdAt" in c && c.createdAt ? c.createdAt : new Date()).toISOString() })),
    nextId: 100, lastAmbient: Date.now(),
  };
  return memory;
}

function save(data: Store) {
  memory = data;
  try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* Session fallback. */ }
}

export async function demoRequest<T>(url: string, init?: RequestInit): Promise<T> {
  const data = load();
  const body = init?.body ? JSON.parse(String(init.body)) : {};
  const method = init?.method ?? "GET";
  const now = Date.now();
  const visible = () => data.cards.filter(c => c.availableAt <= now).sort((a, b) => b.id - a.id);
  const unread = () => visible().filter(c => c.direction === "in" && !c.read);
  let result: unknown;

  if (url === "/api/state") {
    result = {
      profile: data.profile, catalog: ITEMS,
      friends: FRIENDS.map(f => ({ ...f, exchanged: data.cards.filter(c => c.friendId === f.id).length })),
      inventory: [...data.inventory].sort((a, b) => b.invId - a.invId), unread: unread().length,
      totals: { sent: data.cards.filter(c => c.direction === "out").length, received: data.cards.filter(c => c.direction === "in").length, owned: data.inventory.length },
    } satisfies AppState;
  } else if (url === "/api/profile") {
    for (const key of ["name", "city"] as const) {
      if (typeof body[key] === "string" && body[key].trim()) data.profile[key] = body[key].trim().slice(0, 12);
    }
    result = { ok: true };
  } else if (url === "/api/inventory") {
    const item = data.inventory.find(i => i.invId === Number(body.id));
    if (!item) throw new Error("物品不见了");
    if (typeof body.placed === "boolean") item.placed = body.placed;
    for (const [key, min, max] of [["x", 2, 98], ["y", 8, 96], ["scale", .55, 1.7], ["rot", -25, 25]] as const) {
      if (typeof body[key] === "number" && Number.isFinite(body[key])) item[key] = Math.max(min, Math.min(max, body[key]));
    }
    result = { ok: true };
  } else if (url === "/api/postcards" && method === "POST") {
    const friend = FRIENDS.find(f => f.id === body.friendId);
    const message = String(body.message ?? "").trim().slice(0, 400);
    if (!friend || !message) throw new Error("选择一位朋友，写点什么再寄出吧");
    const sentGift = data.inventory.find(i => i.invId === body.giftInvId);
    if (sentGift) data.inventory = data.inventory.filter(i => i.invId !== sentGift.invId);
    const nonce = Math.floor(Math.random() * 100000);
    const eta = 7 + Math.floor(Math.random() * 9);
    const base = { friendId: friend.id, giftClaimed: false, ambient: false, createdAt: new Date(now).toISOString() };
    data.cards.push({ ...base, id: data.nextId++, direction: "out", message, style: body.style ?? randomStyle(nonce), stamp: body.stamp ?? randomStamp(nonce), read: true, giftItemId: null, giftName: sentGift?.name ?? null, availableAt: now });
    const gift = Math.random() < .4 ? pickGiftForFriend(friend.id, data.inventory.map(i => i.itemId), nonce) : null;
    data.cards.push({ ...base, id: data.nextId++, direction: "in", message: demoSupportReply(friend.name, message), aiGenerated: true, style: randomStyle(nonce + 3), stamp: randomStamp(nonce + 5), read: false, giftItemId: gift, giftName: ITEMS.find(i => i.id === gift)?.name ?? null, availableAt: now + eta * 1000 });
    result = { ok: true, replyEta: eta };
  } else if (url === "/api/postcards") {
    const cards = visible().slice(0, 80).map(c => {
      const f = FRIENDS.find(f => f.id === c.friendId)!;
      return { ...c, friendName: f.name, friendCity: f.city, friendCountry: f.country, palette: f.palette, km: f.km, giftRarity: ITEMS.find(i => i.id === c.giftItemId)?.rarity ?? null };
    });
    result = { inbox: cards.filter(c => c.direction === "in"), sent: cards.filter(c => c.direction === "out") };
  } else if (url === "/api/postcards/summary") {
    if (now - data.lastAmbient > 240000 && unread().length < 6 && Math.random() < .07) {
      const f = FRIENDS[Math.floor(Math.random() * FRIENDS.length)];
      const nonce = data.nextId++;
      data.cards.push({ id: nonce, direction: "in", friendId: f.id, message: composeAmbient(f.id, data.profile.city, nonce), style: randomStyle(nonce), stamp: randomStamp(nonce + 2), giftItemId: null, giftName: null, giftClaimed: false, read: false, ambient: true, availableAt: now, createdAt: new Date(now).toISOString() });
      data.lastAmbient = now;
    }
    const latest = unread()[0];
    const friend = latest ? FRIENDS.find(f => f.id === latest.friendId)! : null;
    result = { unread: unread().length, latest: latest && friend ? { id: latest.id, friendName: friend.name, friendCity: friend.city, palette: friend.palette, hasGift: !!latest.giftItemId } : null };
  } else if (url.startsWith("/api/postcards/")) {
    const card = data.cards.find(c => c.id === Number(url.split("/").pop()) && c.availableAt <= now);
    if (!card) throw new Error("明信片还在路上");
    if (body.action === "read") { card.read = true; result = { ok: true }; }
    else if (body.action === "claim") {
      if (!card.giftItemId || card.giftClaimed) throw new Error("礼物已领取或没有附礼物");
      const item = inventoryItem(card.giftItemId, data.nextId++, card.friendId, "随明信片远道而来的礼物");
      data.inventory.push(item); card.giftClaimed = true;
      result = { ok: true, gift: item };
    } else throw new Error("未知操作");
  } else throw new Error("未找到体验功能");
  save(data);
  return structuredClone(result) as T;
}
