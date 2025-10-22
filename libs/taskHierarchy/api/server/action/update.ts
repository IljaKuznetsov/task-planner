import { TaskHierarchyUpdateRequest } from '@/libs/taskHierarchy/api/request/TaskHierarchyRequest';
import { NextApiResponse } from 'next';
import { TaskHierarchyRepository } from '@/libs/taskHierarchy/database/taskHierarchyRepository';
import { TaskRepository } from '@/libs/task/database/TaskRepository';
import { NextAuthApiRequest } from '@/libs/api/server/NextAuthApiRequest';
import { TaskHierarchy } from '@prisma/client';

const update = async (req: NextAuthApiRequest, res: NextApiResponse) => {
  const { userId } = req.auth;
  const thr: TaskHierarchyUpdateRequest = req.body;
  const taskHierarchy = await TaskHierarchyRepository.findByRequest( thr, userId);
  if (!taskHierarchy) {
    res.status(404).json({ message: `TaskHierarchy with parentid <${thr.parentId}> and childrenId <${thr.childrenId}>  not found` });
    return;
  }
  if (!thr.newParentId) {
    res.status(409).json({ message: 'parameter "newParentId" is empty' });
    return;
  }
  const newParent = await TaskRepository.findByIdAndUserId(thr.newParentId, userId);
  if (!newParent) {
    res.status(404).json({ message: `New parent task with id <${thr.newParentId}> not found` });
    return;
  }
  TaskHierarchyRepository.update({
    parentId: thr.newParentId,
    childrenId: thr.childrenId,
    priority: thr.priority || 0,
    userId
  })
    .then((t: TaskHierarchy) => res.status(200).json(t))
    .catch((e: Error) => res.status(500).json({message: e.message}));
}

export default update;
