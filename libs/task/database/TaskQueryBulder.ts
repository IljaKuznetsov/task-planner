import { TaskFindRequest } from '@/libs/task/api/request/TaskRequest';

const build = (req: TaskFindRequest, userId: number): {}[] => {
  const arr: {}[] = [{ userId }];
  if (req.id) {
    arr.push({ id: req.id });
  }

  if (req.ids) {
    arr.push({ id: { in: req.ids } })
  }

  if (req.range) {
    const to = new Date(req.range.to)
    const from = new Date(req.range.from)
    arr.push({ OR: [
        { start: { lte: to, gte: from } },
        { end: { lte: to, gte: from } }
      ]});
  }

  if (req.title) {
    arr.push({
      title: { contains: req.title }
    });
  }

  if (req.status) {
    arr.push({
      status: req.status
    });
  }
  
  if (req.type) {
    arr.push({
      type: req.type
    })
  }

  return arr;
}

export const TaskQueryBuilder = {
  build
}
