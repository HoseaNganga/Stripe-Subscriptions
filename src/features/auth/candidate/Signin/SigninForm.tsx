"use client";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { useSignInForm } from "@/hooks";

const SignInForm = () => {
  const {
    values,
    errors,
    touched,
    handleBlur,
    handleChange,
    handleSubmit,
    isValid,
    dirty,
    isPending,
  } = useSignInForm();

  return (
    <div>
      <h2 className="mb-4 font-bold ">Login:</h2>
      <form className="flex justify-center w-full" onSubmit={handleSubmit}>
        <div className="flex flex-col w-full items-center justify-center gap-1">
          <Input
            error={errors.email}
            touched={touched.email}
            size="xl"
            placeholder="Email"
            name="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <Input
            error={errors.password}
            touched={touched.password}
            size="xl"
            placeholder="Password"
            name="password"
            type="password"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <div className="flex gap-4 mt-12">
            <Button
              variant="primary"
              type="submit"
              className="hover:bg-blue-600 hover:text-slate-100"
              size="xl2"
              isLoading={isPending}
              disabled={!(isValid && dirty) || isPending}
            >
              Login
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default SignInForm;
