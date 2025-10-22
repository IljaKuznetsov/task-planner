import { NextAuthApiRequest } from '@/libs/api/server/NextAuthApiRequest';
import { NextApiResponse } from 'next';
import PasswordRestoreApi from '@/libs/user/api/server/PasswordRestoreApi';

export default async function Restore(req: NextAuthApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ message: "Wrong request method" });
    return;
  }

  await PasswordRestoreApi.restore(req, res);
}
