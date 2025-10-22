import { NextAuthApiRequest } from '@/libs/api/server/NextAuthApiRequest';
import { NextApiResponse } from 'next';
import UserRepository from '@/libs/user/database/UserRepository';
import PasswordResetRepository from '@/libs/user/database/PasswordResetRepository';
import crypt from '@/libs/crypt';
import {v4 as uuid} from 'uuid';
import { UserPasswordResetRequest, UserPasswordRestoreRequest } from '@/libs/user/api/request/userPasswordRequests';

const reset = async (req: NextAuthApiRequest, res: NextApiResponse) => {
  const passwordResetRequest: UserPasswordResetRequest = req.body;
  console.log(passwordResetRequest);
  if(!passwordResetRequest || !passwordResetRequest.email) {
    res.status(409).json({message: 'No request provided'});
    return;
  }

  const user = await UserRepository.findByEmail(passwordResetRequest.email);
  if(!user) {
    res.status(404).json({message: 'User not found'});
    return;
  }
  // TODO: It's temporary solution. We need to send email with link to restore password
  const restoreToken = uuid();

  const resetPassword = await PasswordResetRepository.create(user, restoreToken);

  res.status(200).json({token: resetPassword?.token, message: 'Password reset request sent'});
}

const restore = async (req: NextAuthApiRequest, res: NextApiResponse) => {
  const request: UserPasswordRestoreRequest = req.body;
  if(!request || !request.password || !request.token) {
    res.status(409).json({message: 'No request provided'});
    return;
  }
  const passwordReset = await PasswordResetRepository.findByToken(request.token);
  if(!passwordReset) {
    res.status(404).json({message: 'Reset token not found'});
    return;
  }

  await UserRepository.passwordUpdate(
    passwordReset.userId,
    crypt.hash(request.password)
  );
  await PasswordResetRepository.delete(passwordReset.token);

  res.status(200).json({message: 'Password updated'});
}

const PasswordRestoreApi = {
  reset,
  restore
}

export default PasswordRestoreApi;
