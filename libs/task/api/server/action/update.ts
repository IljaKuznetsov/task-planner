import { NextApiResponse } from 'next';
import { TaskUpdateRequest } from '@/libs/task/api/request/TaskRequest';
import { TaskValidator } from '@/libs/task/validation/TaskValidator';
import { TaskRepository } from '@/libs/task/database/TaskRepository';
import { NextAuthApiRequest } from '@/libs/api/server/NextAuthApiRequest';

const update = async (req: NextAuthApiRequest, res: NextApiResponse) => {
  const task: TaskUpdateRequest = req.body;
  if (!task.id) {
    res.status(409).json({message: 'Can\'t update task without id'});
    return;
  }
  const userId = req.auth.userId;
  const oldTask = await TaskRepository.findByIdAndUserId(task.id, userId);
  if(!oldTask) {
    res.status(404).json({ message: `Task with id<${task.id}> not found` });
    return;
  }
  const validationResult = TaskValidator.validate(task);
  if (!validationResult.success) {
    res.status(409).json({message: validationResult.message});
    return;
  }

  // @ts-ignore
  res.status(200).json(await TaskRepository.update({...task, userId}));
};

export default update;
