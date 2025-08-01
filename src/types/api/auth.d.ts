export interface IAuthLogin {
  username: string;
  password: string;
  expiresInMins?: number;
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
