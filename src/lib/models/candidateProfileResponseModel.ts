import { candidateProfile } from "./auth/candidate/candidateAuthResponseModels";

export interface CandidateProfileQueryResponse {
  success: boolean;
  data: candidateProfile;
}