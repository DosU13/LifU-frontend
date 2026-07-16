import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { get, post } from "./client";
import type {
  Collectable,
  CraftResult,
  Element,
  OpenReceptacleResult,
  Rarity,
  Receptacle,
  TaskLog,
  TaskStats,
  Treasure,
  TreasureBuyResult,
  TreasureForfeitResult,
} from "./types";

// --- Tasks ---

export function useTasks() {
  return useQuery({ queryKey: ["tasks"], queryFn: () => get<TaskLog[]>("/tasks") });
}

export function useTaskStats() {
  return useQuery({ queryKey: ["tasks", "stats"], queryFn: () => get<TaskStats>("/tasks/stats") });
}

export function useCreateTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (text: string) => post<TaskLog>("/tasks", { text }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: ["collectables"] });
    },
  });
}

// --- Rewards ---

export function useCreateReward() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (text: string) => post<Receptacle>("/rewards", { text }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["treasures"] });
    },
  });
}

// --- Collectables ---

export function useCollectables() {
  return useQuery({ queryKey: ["collectables"], queryFn: () => get<Collectable[]>("/collectables") });
}

export function useMergeSame() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: { element: Element; rarity: Rarity }) =>
      post<CraftResult>("/collectables/merge", payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["collectables"] }),
  });
}

export function useCraftHarmony() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: { rarity: Rarity }) => post<CraftResult>("/collectables/craft-harmony", payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["collectables"] }),
  });
}

export function useCraftCombo() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: { element_a: Element; element_b: Element; rarity: Rarity }) =>
      post<CraftResult>("/collectables/craft-combo", payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["collectables"] }),
  });
}

// --- Receptacles ---

export function useReceptacles() {
  return useQuery({ queryKey: ["receptacles"], queryFn: () => get<Receptacle[]>("/receptacles") });
}

export function useOpenReceptacle() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => post<OpenReceptacleResult>(`/receptacles/${id}/open`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["receptacles"] }),
  });
}

// --- Treasures ---

export function useTreasures() {
  return useQuery({ queryKey: ["treasures"], queryFn: () => get<Treasure[]>("/treasures") });
}

export function useBuyTreasure() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (treasureId: number) => post<TreasureBuyResult>(`/treasures/${treasureId}/buy`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["treasures"] });
      queryClient.invalidateQueries({ queryKey: ["receptacles"] });
    },
  });
}

export function useForfeitTreasure() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (treasureId: number) => post<TreasureForfeitResult>(`/treasures/${treasureId}/forfeit`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["treasures"] }),
  });
}
