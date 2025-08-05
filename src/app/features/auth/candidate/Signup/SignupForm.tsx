"use client";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import "react-phone-input-2/lib/style.css";
import "./SignupForm.css";
import { useSignUpForm } from "@/hooks";

const SignupForm = () => {
  const {
    values,
    errors,
    touched,
    handleBlur,
    handleChange,
    handleSubmit,
    setFieldValue,
    isPending,
    touchedPhone,
    setTouchedPhone,
    isValid,
    dirty,
  } = useSignUpForm();

  return (
    <div>
      <h2 className="mb-4 font-bold ">Sign Up:</h2>
      <form className="flex justify-center w-full" onSubmit={handleSubmit}>
        <div className="flex flex-col w-full items-center justify-center gap-y-3">
          <Input
            name="first_name"
            error={errors.first_name}
            touched={touched.first_name}
            size="xl"
            placeholder="First Name"
            value={values.first_name}
            onChange={handleChange}
            onBlur={handleBlur}
          />

          <Input
            name="last_name"
            error={errors.last_name}
            touched={touched.last_name}
            size="xl"
            placeholder="Last Name"
            value={values.last_name}
            onChange={handleChange}
            onBlur={handleBlur}
          />

          <Input
            name="email"
            error={errors.email}
            touched={touched.email}
            size="xl"
            placeholder="Email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            autoComplete="off"
          />

          <div className="w-full ">
            <div
              className={`flex lg:gap-[16px] w-full h-[50px] rounded-[800px] border py-[12px] items-center pl-[12px] pr-[16px] ${
                errors.phoneNumber && touchedPhone && "border-red-500"
              }`}
            >
              <PhoneInput
                defaultCountry="gb"
                name="phoneNumber"
                value={values.phoneNumber}
                placeholder="Phone Number"
                onChange={(phone) => setFieldValue("phoneNumber", phone)}
                onBlur={() => setTouchedPhone(true)}
                inputStyle={{
                  fontSize: "18px",
                  padding: "0 16px",
                  border: "none",
                  outline: "none",
                  width: "100%",
                }}
                style={{ width: "100%" }}
              />
            </div>
            {errors.phoneNumber && touchedPhone && (
              <div className="flex justify-center  w-50 mt-2 text-center">
                <span className="text-red-500 text-sm px-2 ">
                  {errors.phoneNumber}
                </span>
              </div>
            )}
          </div>

          <div className="flex justify-center w-full gap-1">
            <Input
              name="password"
              error={errors.password}
              touched={touched.password}
              size="xl"
              placeholder="Password"
              type="password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          </div>
          <div className="flex mt-5 w-full">
            <Button
              variant="primary"
              type="submit"
              isLoading={isPending}
              disabled={!(isValid && dirty) || isPending}
              className="text-sm sm:text-sm md:text-md font-semibold w-full p-[16px] hover:bg-blue-600 hover:text-slate-100"
              aria-label="Sign Up"
            >
              Sign Up
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default SignupForm;
