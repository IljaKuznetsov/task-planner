import { NextAuthApiRequest } from '@/libs/api/server/NextAuthApiRequest';
import { NextApiResponse } from 'next';
import { TaskRepository } from '@/libs/task/database/TaskRepository';
import { TaskFindRequest } from '@/libs/task/api/request/TaskRequest';

const find = async (req: NextAuthApiRequest, res: NextApiResponse) => {

  const findRequest: TaskFindRequest = req.body;
  if(!findRequest) {
    res.status(409).json({message: 'No request provided'});
    return;
  }
  res.status(200).json(
    await TaskRepository.findAllByRequest(findRequest, Number(req.auth.userId))
  );
};

export default find;
