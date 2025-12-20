import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type InsertUser } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useCreateUser() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertUser) => {
      // Simulate network delay for better UX feel
      await new Promise(resolve => setTimeout(resolve, 800));

      const res = await fetch(api.users.create.path, {
        method: api.users.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to create user");
      }

      return api.users.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Account created successfully. Welcome to the portal.",
      });
      // In a real app, you might invalidate user queries or redirect here
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
