export interface IAuthLogin {
  username: string;
  password: string;
  expiresInMins?: number;
}

export interface IAuthSignup {
  username: string;
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface IAuthLoginResponse {
  accessToken: string;
  refreshToken: string;
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: "male" | "female" | string;
  image: string;
}
