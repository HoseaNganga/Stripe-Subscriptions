import { candidateTokenSchema } from "@/lib/validations/authValidations";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useVerificationCodeInput } from "./useVerificationCodeInput";
import { APIErrorResponse, useVerifyEmailMutation } from "@/services";
import { CandidateVerifyEmailResponse } from "@/lib/models/auth/candidate/candidateAuthResponseModels";

export const useCandidateCodeVerification = () => {
  const router = useRouter();
  const { mutateAsync, isPending } = useVerifyEmailMutation();
  const [storedEmail, setStoredEmail] = useState<string | null>(null);
  const { code, inputRefs, handleInputChange, handleKeyDown, handlePaste } =
    useVerificationCodeInput({ length: 6 });

  useEffect(() => {
    const email = localStorage.getItem("userEmail");
    setStoredEmail(email);
  }, []);

  const handleSubmit = async () => {
    const verificationCode = code.join("");

    try {
      await candidateTokenSchema.validate(verificationCode);
      const formatData = {
        email: storedEmail,
        token: verificationCode,
      };

      await mutateAsync(formatData)
        .then((data: CandidateVerifyEmailResponse) => {
          toast.success(data?.message || "Email verification successful!");
          router.push("/auth/candidates/login");
          localStorage.removeItem("userEmail");
        })
        .catch((error: unknown) => {
          const apiError = error as APIErrorResponse;
          toast.error(apiError.message || "Something went wrong, try again.");

          console.log(error);
        });
    } catch (error: unknown) {
      const apiError = error as APIErrorResponse;
      toast.error(apiError.message || "Invalid token, please retry.");
    }
  };
  return {
    code,
    inputRefs,
    handleInputChange,
    handleKeyDown,
    handlePaste,
    handleSubmit,
    isPending,
  };
};
