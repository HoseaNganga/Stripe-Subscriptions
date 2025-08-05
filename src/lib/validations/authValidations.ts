import * as yup from "yup";
import { PhoneNumberUtil } from "google-libphonenumber";

const phoneUtil = PhoneNumberUtil.getInstance();
const isPhoneValid = (phone?: string) => {
  if (!phone) return true;
  try {
    return phoneUtil.isValidNumber(phoneUtil.parseAndKeepRawInput(phone));
  } catch (error) {
    return false;
  }
};

export const registerUserSchema = yup.object().shape({
  first_name: yup
    .string()
    .matches(/^[\p{L}\s]+$/u, "Name can only contain letters and spaces")
    .min(3, "Name must be at least 3 characters")
    .required("First name is required"),
  last_name: yup
    .string()
    .matches(/^[\p{L}\s]+$/u, "Name can only contain letters and spaces")
    .min(3, "Name must be at least 3 characters")
    .required("Last name is required"),
  email: yup
    .string()
    .email("Invalid email, kindly retry.")
    .required("Email is required"),
  password: yup
    .string()
    .required("Password must contain 8 or more characters")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])/,
      "Password must contain one uppercase character (A-Z), One lowercase character (a-z)"
    )
    .matches(/\W|_/g, "Password must contain one special case character")
    .matches(/^(?=.{1,}$)\D*\d/, "Password must contain one number (0-9)")
    .matches(
      /^(?=.{8,24}$)/,
      "Password must be between 8 and 24 characters in length"
    ),
  phoneNumber: yup
    .string()
    .required("Phone number is required")
    .test("isValidPhoneNumber", "Invalid phone number", isPhoneValid),
});

export const userSignInSchema = yup.object().shape({
  email: yup
    .string()
    .email("Invalid email, kindly retry.")
    .required("Email is required"),
  password: yup
    .string()
    .required("Password must contain 8 or more characters")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])/,
      "Password must contain one uppercase character (A-Z), One lowercase character (a-z)"
    )
    .matches(/\W|_/g, "Password must contain one special case character")
    .matches(/^(?=.{1,}$)\D*\d/, "Password must contain one number (0-9)")
    .matches(
      /^(?=.{8,24}$)/,
      "Password must be between 8 and 24 characters in length"
    ),
});

export const candidateTokenSchema = yup
  .string()
  .required("Token is required")
  .matches(
    /^[a-zA-Z0-9]{6}$/,
    "Token must be exactly 6 characters long and contain only letters and numbers"
  );
export type SignUpUserSchema = yup.InferType<typeof registerUserSchema>;
export type SignInUserSchema = yup.InferType<typeof userSignInSchema>;
