import { useFormik } from "formik";
import { userSignInSchema } from "@/lib/validations/authValidations";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useLoginMutation, APIErrorResponse } from "@/services";

export const useSignInForm = () => {
  const router = useRouter();
  const { mutateAsync, isPending } = useLoginMutation();
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: userSignInSchema,
    onSubmit: async (values) => {
      try {
        const data = await mutateAsync(values);
        toast.success(data?.message || "Login successful!");
        router.push("/welcome");
      } catch (error: unknown) {
        const apiError = error as APIErrorResponse;
        toast.error(apiError?.message || "Something went wrong, try again.");
      }
    },
  });

  return {
    ...formik,
    isPending,
  };
};
