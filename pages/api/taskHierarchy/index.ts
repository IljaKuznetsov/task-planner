import type { NextApiResponse } from 'next'
import { TaskHierarchyRequest } from "@/libs/taskHierarchy/api/request/TaskHierarchyRequest";
import { ApiHandler } from '@/libs/api/server/ApiHandler';
import { TaskRepository } from '@/libs/task/database/TaskRepository';
import { TaskHierarchyServerApi } from '@/libs/taskHierarchy/api/server/TaskHierarchyServerApi';
import { NextAuthApiRequest } from '@/libs/api/server/NextAuthApiRequest';

const taskHierarchy = async (req: NextAuthApiRequest, res: NextApiResponse) => {
  switch (req.method) {
    case 'POST': await TaskHierarchyServerApi.create(req, res);
      break;
    case 'PUT': await TaskHierarchyServerApi.update(req, res);
      break;
    case 'DELETE': await TaskHierarchyServerApi.delete(req, res);
      break;
    case 'OPTIONS': await TaskHierarchyServerApi.find(req, res);
      break;
    default: res.status(405).json({ message: "Wrong request method" });
   }
}

export default ApiHandler.handle(taskHierarchy);
