import { NextApiRequest } from 'next';

export interface NextAuthApiRequest extends NextApiRequest {
  auth: {
    userId: number
  }
}
