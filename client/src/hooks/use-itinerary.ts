import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import type { CreateDayRequest, CreateSlotRequest, CreateOptionRequest, UpdateOptionRequest } from "@shared/schema";

// ============================================
// DAYS (and full hierarchy)
// ============================================

export function useDays() {
  return useQuery({
    queryKey: [api.days.list.path],
    queryFn: async () => {
      const res = await fetch(api.days.list.path, { credentials: "include" });
      if (!res.ok) throw new Error('Failed to fetch days');
      return api.days.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateDay() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateDayRequest) => {
      const res = await fetch(api.days.create.path, {
        method: api.days.create.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) throw new Error('Failed to create day');
      return api.days.create.responses[201].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.days.list.path] }),
  });
}

export function useDeleteDay() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.days.delete.path, { id });
      const res = await fetch(url, { method: api.days.delete.method, credentials: "include" });
      if (!res.ok) throw new Error('Failed to delete day');
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.days.list.path] }),
  });
}

// ============================================
// SLOTS
// ============================================

export function useCreateSlot() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateSlotRequest) => {
      const res = await fetch(api.slots.create.path, {
        method: api.slots.create.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) throw new Error('Failed to create slot');
      return api.slots.create.responses[201].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.days.list.path] }),
  });
}

export function useDeleteSlot() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.slots.delete.path, { id });
      const res = await fetch(url, { method: api.slots.delete.method, credentials: "include" });
      if (!res.ok) throw new Error('Failed to delete slot');
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.days.list.path] }),
  });
}

// ============================================
// OPTIONS
// ============================================

export function useCreateOption() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateOptionRequest) => {
      const res = await fetch(api.options.create.path, {
        method: api.options.create.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) throw new Error('Failed to create option');
      return api.options.create.responses[201].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.days.list.path] }),
  });
}

export function useUpdateOption() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: number } & UpdateOptionRequest) => {
      const url = buildUrl(api.options.update.path, { id });
      const res = await fetch(url, {
        method: api.options.update.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
        credentials: "include",
      });
      if (!res.ok) throw new Error('Failed to update option');
      return api.options.update.responses[200].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.days.list.path] }),
  });
}

export function useDeleteOption() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.options.delete.path, { id });
      const res = await fetch(url, { method: api.options.delete.method, credentials: "include" });
      if (!res.ok) throw new Error('Failed to delete option');
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.days.list.path] }),
  });
}

export function useToggleOptionSelection() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.options.toggleSelection.path, { id });
      const res = await fetch(url, { method: api.options.toggleSelection.method, credentials: "include" });
      if (!res.ok) throw new Error('Failed to toggle selection');
      return api.options.toggleSelection.responses[200].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.days.list.path] }),
  });
}
