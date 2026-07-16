export type Rarity = "fragment" | "shard" | "crystal" | "essence" | "soul" | "core";

export type Element =
  | "space"
  | "air"
  | "fire"
  | "water"
  | "earth"
  | "harmony"
  | "growth"
  | "forge"
  | "dust"
  | "mountain"
  | "steam"
  | "mist"
  | "ocean"
  | "lightning"
  | "sun"
  | "wind";

export const BASE_ELEMENTS: Element[] = ["space", "air", "fire", "water", "earth"];

export type Virtue =
  | "nurturing"
  | "determination"
  | "adaptability"
  | "presence"
  | "transformation"
  | "reflection"
  | "serenity"
  | "inspiration"
  | "vitality"
  | "freedom";

export type ReceptacleRarity = "pouch" | "sack" | "chest" | "safe" | "vault" | "sanctum";

export interface TaskLog {
  id: number;
  raw_text: string;
  value: number;
  awareness: number;
  curiosity: number;
  willpower: number;
  compassion: number;
  discipline: number;
  average_virtue: number;
  awarded_fragments: Record<string, number>;
  created_at: string;
}

export interface TaskStats {
  count: number;
  total_value: number;
  average_virtue_totals: Record<string, number>;
  fragment_totals: Record<string, number>;
}

export interface Receptacle {
  id: number;
  virtue: Virtue;
  rarity: ReceptacleRarity;
  is_generated: boolean;
  is_claimed: boolean;
  ai_value: number | null;
  content: string | null;
  coins: number;
  is_opened: boolean;
  opened_at: string | null;
  created_at: string;
}

export interface OpenReceptacleResult {
  receptacle: Receptacle;
  coins_awarded: number;
  content: string | null;
}

export interface Collectable {
  element: Element;
  rarity: Rarity;
  count: number;
}

export interface CraftResult {
  produced_element: Element;
  produced_rarity: Rarity;
  produced_count: number;
}

export interface Treasure {
  id: number;
  price: number;
  items: Receptacle[];
}

export interface TreasureBuyResult {
  awarded: Receptacle;
  treasure_replaced: boolean;
}

export interface TreasureForfeitResult {
  replaced_treasure_id: number;
  new_treasure: Treasure;
}
