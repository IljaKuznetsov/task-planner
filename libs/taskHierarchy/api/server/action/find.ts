import { NextAuthApiRequest } from '@/libs/api/server/NextAuthApiRequest';
import { NextApiResponse } from 'next';
import { TaskHierarchyFindRequest } from '@/libs/taskHierarchy/api/request/TaskHierarchyRequest';
import { TaskHierarchyRepository } from '@/libs/taskHierarchy/database/taskHierarchyRepository';

const find = async (req: NextAuthApiRequest, res: NextApiResponse) => {
  const { userId } = req.auth;
  const thr: TaskHierarchyFindRequest = req.body;
  const tasksHierarchy = await TaskHierarchyRepository.findAllByTaskAndUserIds(thr.taskIds, userId);

  res.status(200).json(tasksHierarchy);
}

export default find;
