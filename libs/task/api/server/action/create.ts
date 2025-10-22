import { DBClient } from '@/libs/prisma/client';
import { TaskCreateRequest } from '@/libs/task/api/request/TaskRequest';
import { NextApiResponse } from 'next';
import { TaskValidator } from '@/libs/task/validation/TaskValidator'
import { TaskRepository } from '@/libs/task/database/TaskRepository';
import { NextAuthApiRequest } from '@/libs/api/server/NextAuthApiRequest';
import Task from '@/pages/api/task';
import { TaskHierarchyRepository } from '@/libs/taskHierarchy/database/taskHierarchyRepository';

const create = async (req: NextAuthApiRequest, res: NextApiResponse) => {
  const taskCreateRequest: TaskCreateRequest = { ...req.body, id: undefined };
  const validResult = TaskValidator.validate(taskCreateRequest);
  const userId = req.auth.userId;

  if (!validResult.success) {
    res.status(409).json({ message: validResult.message });
    return;
  }
  // @ts-ignore
  const task: Task = {...taskCreateRequest, parentId: undefined, userId: userId};

  // create root task
  if (!taskCreateRequest.parentId) {
    res.status(200).json(await TaskRepository.create(task));
    return;
  }

  // create child task
  const parent = await TaskRepository.findByIdAndUserId(taskCreateRequest.parentId, userId);
  if (!parent) {
    res.status(404).json({ message: `Parent task with id<${taskCreateRequest.parentId}> not found` });
    return;
  }
  const parentId = Number(taskCreateRequest.parentId);
  const priority = taskCreateRequest.priority ? Number(taskCreateRequest.priority) : 0;

  try {
    const createdChild = await DBClient.$transaction(async () => {
      const child = await TaskRepository.create(task);
      await TaskHierarchyRepository.create({
        parentId,
        childrenId: Number(child.id),
        priority
      }, req.auth.userId);

      return child;
    });

    res.status(200).json(createdChild);
  } catch (e:any) {
    res.status(500).json({ message: e.message });
  }

};

export default create;
