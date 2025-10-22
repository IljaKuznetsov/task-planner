export interface UserPasswordResetResponse {
  token?: string; // TODO: should be removed. Temporary solution, we need to send email with link to restore password
  message: string;
}

export interface UserPasswordRestoreResponse {
  message: string;
}
