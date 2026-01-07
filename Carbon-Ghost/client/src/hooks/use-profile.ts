import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type OnboardingInput } from "@shared/routes";

export function useProfile() {
  return useQuery({
    queryKey: [api.profile.get.path],
    queryFn: async () => {
      const res = await fetch(api.profile.get.path, { credentials: "include" });
      if (res.status === 404) return null;
      if (res.status === 401) throw new Error("Unauthorized");
      if (!res.ok) throw new Error("Failed to fetch profile");
      return api.profile.get.responses[200].parse(await res.json());
    },
    retry: false,
  });
}

export function useCreateProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: OnboardingInput) => {
      const res = await fetch(api.profile.create.path, {
        method: api.profile.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = await res.json();
          throw new Error(error.message || "Validation failed");
        }
        throw new Error("Failed to create profile");
      }
      
      return api.profile.create.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.profile.get.path] });
    },
  });
}

export function useScanItem() {
  return useMutation({
    mutationFn: async (imageSrc: string) => {
      const res = await fetch(api.scan.identify.path, {
        method: api.scan.identify.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: imageSrc }),
        credentials: "include",
      });

      if (!res.ok) throw new Error("Scan failed");
      return api.scan.identify.responses[200].parse(await res.json());
    }
  });
}
