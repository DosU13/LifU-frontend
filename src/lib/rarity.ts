import type { ReceptacleRarity, Rarity } from "../api/types";

export const RECEPTACLE_RARITY_COLORS: Record<ReceptacleRarity, string> = {
  pouch: "#9ca3af",
  sack: "#22c55e",
  chest: "#3b82f6",
  safe: "#a855f7",
  vault: "#f97316",
  sanctum: "#eab308",
};

export const RECEPTACLE_RARITY_LABELS: Record<ReceptacleRarity, string> = {
  pouch: "Pouch",
  sack: "Sack",
  chest: "Chest",
  safe: "Safe",
  vault: "Vault",
  sanctum: "Sanctum",
};

export const COLLECTABLE_RARITY_LABELS: Record<Rarity, string> = {
  fragment: "Fragment",
  shard: "Shard",
  crystal: "Crystal",
  essence: "Essence",
  soul: "Soul",
  core: "Core",
};

export const ELEMENT_EMOJI: Record<string, string> = {
  space: "🌌",
  air: "🌬️",
  fire: "🔥",
  water: "💧",
  earth: "🌍",
  harmony: "✨",
  growth: "🌱",
  forge: "⚒️",
  dust: "🌫️",
  mountain: "⛰️",
  steam: "☁️",
  mist: "🌁",
  ocean: "🌊",
  lightning: "⚡",
  sun: "☀️",
  wind: "🌪️",
};
