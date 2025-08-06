import { candidateProfile } from "@/lib/models/auth/candidate/candidateAuthResponseModels";
import { CandidateProfileQueryResponse } from "@/lib/models/candidateProfileResponseModel";
import { useCallback } from "react";
import { apiInstance } from "../apiInterceptor";
import { extractAxiosErrorMessage } from "../GlobalErrorHandler/error";
import { useQuery } from "@tanstack/react-query";

export const CANDIDATE_PROFILE_QUERY_KEY = ["candidateProfile"];

export const useCandidateProfileQuery = () => {
  const fetchCandidateProfile =
    useCallback(async (): Promise<candidateProfile> => {
      try {
        const response = await apiInstance.get<CandidateProfileQueryResponse>(
          "/candidate/profile/"
        );
        return response.data.data;
      } catch (err) {
        throw new Error(
          extractAxiosErrorMessage(err, "Failed To Fetch Candidate Details!")
        );
      }
    }, []);

  return useQuery({
    queryKey: CANDIDATE_PROFILE_QUERY_KEY,
    queryFn: fetchCandidateProfile,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
};
