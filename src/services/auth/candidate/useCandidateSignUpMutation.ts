import {
  CandidateLoginResponse,
  CandidateLogoutResponse,
  CandidateSignUpResponse,
  CandidateVerifyEmailResponse,
} from "@/lib/models/auth/candidate/candidateAuthResponseModels";
import { apiInstance } from "@/services/apiInterceptor";
import { extractAxiosErrorMessage } from "@/services/GlobalErrorHandler/error";
import { noInterceptorInstance } from "@/services/noInterceptorInstance";
import { useMutation } from "@tanstack/react-query";
import { useCallback } from "react";
export const LOGIN_MUTATION_KEY = ["login"];
export const SIGNUP_MUTATION_KEY = ["signup"];
export const VERIFY_EMAIL_MUTATION_KEY = ["verifyPassword"];
export const LOGOUT_MUTATION_KEY = ["logout"];
export type LoginRequestPayloadType = {
  email: string;
  password: string;
};

export type SignupRequestPayloadType = {
  email: string;
  password: string;
  phone_number: string;
  first_name: string;
  last_name: string;
};
export type VerifyEmailRequestPayloadType = {
  code: string;
  email: string | null;
};

export const useSignupMutation = () => {
  const request = useCallback(async (data: SignupRequestPayloadType) => {
    try {
      const response =
        await noInterceptorInstance.post<CandidateSignUpResponse>(
          "/auth/signup",
          data
        );
      return response.data;
    } catch (err) {
      throw new Error(extractAxiosErrorMessage(err, "Failed To SignUp!"));
    }
  }, []);

  return useMutation<CandidateSignUpResponse, Error, SignupRequestPayloadType>({
    mutationFn: request,
    mutationKey: SIGNUP_MUTATION_KEY,
    retry: false,
  });
};

export const useLoginMutation = () => {
  const request = useCallback(async (data: LoginRequestPayloadType) => {
    try {
      const response = await noInterceptorInstance.post<CandidateLoginResponse>(
        "/auth/login",
        data
      );
      const { access_token, expires_at } = response.data;
      if (!access_token || !expires_at) {
        throw new Error("Invalid Login Response..Token or Expiry Data Missing");
      }
      localStorage.setItem(
        "candidatestripekey",
        JSON.stringify({ access_token, expires_at })
      );
      console.log(response.data);
      return response.data;
    } catch (err) {
      throw new Error(extractAxiosErrorMessage(err, "Failed To Login!"));
    }
  }, []);

  return useMutation<CandidateLoginResponse, Error, LoginRequestPayloadType>({
    mutationFn: request,
    mutationKey: LOGIN_MUTATION_KEY,
    retry: false,
  });
};

export const useVerifyEmailMutation = () => {
  const request = useCallback(async (data: VerifyEmailRequestPayloadType) => {
    try {
      const response =
        await noInterceptorInstance.post<CandidateVerifyEmailResponse>(
          `/auth/verify`,
          data
        );
      return response.data;
    } catch (err) {
      throw new Error(
        extractAxiosErrorMessage(err, "Email Verification Failed!")
      );
    }
  }, []);

  return useMutation<
    CandidateVerifyEmailResponse,
    Error,
    VerifyEmailRequestPayloadType
  >({
    mutationFn: request,
    mutationKey: VERIFY_EMAIL_MUTATION_KEY,
    retry: false,
  });
};

export const useCandidateLogoutMutation = () => {
  const request = useCallback(async () => {
    try {
      const response = await apiInstance.post<CandidateLogoutResponse>(
        "candidate/auth/logout/"
      );
      localStorage.removeItem("candidatestripekey");
      return response.data;
    } catch (err) {
      throw new Error(extractAxiosErrorMessage(err, "Failed To Logout !"));
    }
  }, []);

  return useMutation<CandidateLogoutResponse, Error, void>({
    mutationFn: request,
    mutationKey: LOGOUT_MUTATION_KEY,
    retry: false,
  });
};
