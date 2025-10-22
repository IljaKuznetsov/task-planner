export interface UserPasswordResetRequest {
  email: string;
}

export interface UserPasswordRestoreRequest {
  token: string;
  password: string;
}
