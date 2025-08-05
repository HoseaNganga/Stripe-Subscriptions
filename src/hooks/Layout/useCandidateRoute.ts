import { useRouter } from "next/navigation";
import { useState } from "react";

export const useCandidateLogin = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const login = () => {
    setIsLoading(true);
    router.push("/auth/candidates/login");
  };
  return {
    login,
    isLoading,
  };
};
