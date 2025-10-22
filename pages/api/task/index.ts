import { ApiHandler } from '@/libs/api/server/ApiHandler';
import { TaskServerApi } from '@/libs/task/api/server/TaskServerApi';
import { NextAuthApiRequest } from '@/libs/api/server/NextAuthApiRequest';
import { NextApiResponse } from 'next';

const index = async (req: NextAuthApiRequest, res: NextApiResponse)  => {
  switch (req.method) {
    case 'OPTIONS':
      await TaskServerApi.find(req, res);
      break;
    case 'POST':
      await TaskServerApi.create(req, res);
      break;
    case 'PUT':
      await TaskServerApi.update(req, res);
      break;
    case 'DELETE':
      await TaskServerApi.delete(req, res);
      break;
    default:
      res.status(405).json({ message: "Wrong request method" });
  }
}

export default ApiHandler.handle(index);
