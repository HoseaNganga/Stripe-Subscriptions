export interface CandidateLoginResponse {
  message: string;
  access_token: string;
  expires_at: {
    timestamp: number;
    readable: Date;
  };
  data: candidateProfile;
}

export type candidateProfile = {
  _id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string;
  createdAt: string;
  is_verified: boolean;
};

export interface CandidateSignUpResponse {
  message: string;
  user_info: {
    email: string;
    name: string;
  };
}

export interface CandidateVerifyEmailResponse {
  message: string;
}

export interface CandidateLogoutResponse {
  message: string;
}
