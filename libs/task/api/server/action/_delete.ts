import { NextAuthApiRequest } from '@/libs/api/server/NextAuthApiRequest';
import { NextApiResponse } from 'next';
import { TaskRepository } from '@/libs/task/database/TaskRepository';
import { TaskFindRequest } from '@/libs/task/api/request/TaskRequest';

const _delete = async (req: NextAuthApiRequest, res: NextApiResponse) => {
  const filter: TaskFindRequest = req.body;
  if (!filter || (!filter.id && !filter.ids)) {
    res.status(409).json({message: 'Can\'t delete task without parameters id or ids'});
    return;
  }
  const tasks = await TaskRepository.deleteByRequest(filter, req.auth.userId);

  res.status(200).json(tasks);
};

export default _delete;
