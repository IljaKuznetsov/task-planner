import { CoreApiClient } from '@/libs/api/client/CoreApiClient';
import { UserPasswordResetRequest, UserPasswordRestoreRequest } from '@/libs/user/api/request/userPasswordRequests';
import { UserPasswordResetResponse, UserPasswordRestoreResponse } from '@/libs/user/api/response/userPasswordResponses';

const resetPassword = async(req: UserPasswordResetRequest):Promise<UserPasswordResetResponse> => {
  return CoreApiClient.post('/api/users/password/reset', req);
}

const restorePassword = async(req: UserPasswordRestoreRequest):Promise<UserPasswordRestoreResponse> => {
  return CoreApiClient.post('/api/users/password/restore', req);
}

export const UserClient = {
  resetPassword,
  restorePassword
}
