import { UserStorage } from '../user/storage';

export interface LoginRequest {
  login: string,
  password: string,
  rememberMe?: boolean
}

export interface LoginRequestResponse{
  success: boolean,
  message?: string
}

export interface PasswordRestorationRequest {
  token: string,
  login: string,
  newPassword: string
}

const login = async (params: LoginRequest): Promise<LoginRequestResponse> => {
  const response = await fetch('api/auth/signup', {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...params
    })
  });
  if (response.status === 200) {
    UserStorage.set(await response.json());
    return {
      success: true
    }
  }

  return {
    success: false,
    message: (await response.json()).message
  }
};

const restorePassword = async (params: PasswordRestorationRequest) => {
  const response = await fetch('api/auth/restore-password', {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(params)
  })
  return {
    success: response.status === 200
  }
}

const logout = () => {
  UserStorage.clear();
}

export const Auth = {
  login,
  logout,
  restorePassword
}
