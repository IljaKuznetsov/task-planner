import { TaskHierarchyRequest } from '@/libs/taskHierarchy/api/request/TaskHierarchyRequest';
import { NextApiResponse } from 'next';
import { TaskHierarchyRepository } from '@/libs/taskHierarchy/database/taskHierarchyRepository';
import { NextAuthApiRequest } from '@/libs/api/server/NextAuthApiRequest';
import { TaskHierarchy } from '@prisma/client';

const _delete = async (req: NextAuthApiRequest, res: NextApiResponse) => {
  const { userId } = req.auth;
  const thr: TaskHierarchyRequest = req.body;

  const taskHierarchy = await TaskHierarchyRepository.findByRequest(thr, userId);
  if (!taskHierarchy) {
    res.status(404).json({ message: `TaskHierarchy with parentid <${thr.parentId}> and childrenId <${thr.childrenId}>  not found` });
    return;
  }

  TaskHierarchyRepository.deleteByChildrenId(taskHierarchy.childrenId)
    .then((t: TaskHierarchy) => res.status(200).json(t))
    .catch((e: Error) => res.status(500).json({message: e.message}));
}

export default _delete;
