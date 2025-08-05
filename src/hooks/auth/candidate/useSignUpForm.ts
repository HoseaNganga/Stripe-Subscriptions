import { useFormik } from "formik";
import { registerUserSchema } from "@/lib/validations/authValidations";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { useSignupMutation, APIErrorResponse } from "@/services";

export const useSignUpForm = () => {
  const router = useRouter();
  const { mutateAsync, isPending } = useSignupMutation();
  const [touchedPhone, setTouchedPhone] = useState<null | boolean>(null);
  const formik = useFormik({
    initialValues: {
      first_name: "",
      last_name: "",
      email: "",
      password: "",
      phoneNumber: "",
    },
    validationSchema: registerUserSchema,
    onSubmit: async (values) => {
      const formatUserData = {
        first_name: values.first_name,
        last_name: values.last_name,
        email: values.email,
        password: values.password,
        phone_number: values.phoneNumber,
      };
      localStorage.setItem("userEmail", values.email);
      try {
        const data = await mutateAsync(formatUserData);
        toast.success(data?.message || "Signup successful!");
        setTimeout(() => {
          router.push("/auth/candidates/verification");
        }, 2000);
      } catch (error: unknown) {
        const apiError = error as APIErrorResponse;
        toast.error(apiError?.message || "Something went wrong, try again.");
      }
    },
  });

  return {
    ...formik,
    isPending,
    touchedPhone,
    setTouchedPhone,
  };
};
