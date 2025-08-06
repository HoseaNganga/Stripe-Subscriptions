import { APIErrorResponse, useCandidateLogoutMutation } from "@/services";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";

export const useLogout = () => {
  const { mutateAsync, isPending } = useCandidateLogoutMutation();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await mutateAsync();
      router.push("/auth/candidates/login");
    } catch (error: unknown) {
      const apiError = error as APIErrorResponse;
      toast.error(apiError?.message || "Something went wrong, try again.");
    }
  };

  return { handleLogout, isPending };
};
