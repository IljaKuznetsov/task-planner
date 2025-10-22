import { NextApiResponse } from 'next';
import { TaskHierarchyRepository } from '@/libs/taskHierarchy/database/taskHierarchyRepository';
import { NextAuthApiRequest } from '@/libs/api/server/NextAuthApiRequest';
import { TaskHierarchyCreateRequest } from '@/libs/taskHierarchy/api/request/TaskHierarchyRequest';
import { TaskRepository } from '@/libs/task/database/TaskRepository';
import { TaskHierarchy } from '@prisma/client';

const create = async (req: NextAuthApiRequest, res: NextApiResponse) => {
  const { userId } = req.auth;
  const thr: TaskHierarchyCreateRequest = req.body;

  const tasks = await TaskRepository.findAllByRequest({ids: [thr.parentId, thr.childrenId]}, userId);
  if (tasks && tasks.length != 2) {
    res.status(404).json({ message: `Can\'t find tasks with ids[${thr.parentId}, ${thr.childrenId}] for current user` });
    return;
  }
  // childrenId - is unique in TaskHierarchy
  const existsHierarchyByChildren = TaskHierarchyRepository.findByChildrenAndUserId(thr.childrenId, userId);
  if (!existsHierarchyByChildren) {
    TaskHierarchyRepository.update({
      parentId: thr.parentId,
      childrenId: thr.childrenId,
      priority: thr.priority,
      userId
    })
      .then((t: TaskHierarchy) => res.status(200).json(t))
      .catch((e: Error) => res.status(500).json({message: e.message}));
    return;
  }
  TaskHierarchyRepository.create(thr, userId)
    .then((t: TaskHierarchy) => res.status(200).json(t))
    .catch((e: Error) => res.status(500).json({message: e.message}));
}

export default create;
