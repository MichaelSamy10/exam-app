import { useMutation } from "@tanstack/react-query";
import { signIn } from "next-auth/react";

export default function useDemoLogin() {
  const { isPending, error, mutate } = useMutation({
    mutationFn: async () => {
      const response = await signIn("demo", { redirect: false });

      if (response?.error) {
        throw new Error(response.error);
      }

      return response;
    },

    onSuccess: () => {
      const callbackUrl =
        new URLSearchParams(location.search).get("callbackUrl") || "/dashboard";

      return (location.href = callbackUrl);
    },
  });

  return { isPending, error, demoLogin: mutate };
}
