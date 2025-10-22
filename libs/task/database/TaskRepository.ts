import { DBClient } from '@/libs/prisma/client';
import type { Task, TaskType } from '@prisma/client'
// @ts-ignore
import { PrismaPromise } from '@prisma/client/runtime';
import { TaskQueryBuilder } from '@/libs/task/database/TaskQueryBulder';
import { TaskFindRequest } from '@/libs/task/api/request/TaskRequest';

const create = (task: Task): PrismaPromise<Task> => {
  return DBClient.task.create({
    data: task
  });
}

const update = (task: Task): PrismaPromise<Task> => {
  return DBClient.task.update({
    where: {
      id: task.id
    },
    data: task
  });
}

const _delete = (id: number): PrismaPromise<Task> => {
  return DBClient.task.delete({
    where: { id }
  });
}

const deleteByRequest = (filter: TaskFindRequest, userId: number): PrismaPromise<Task[]> => {
  return DBClient.task.deleteMany({
    where: {
      AND: TaskQueryBuilder.build(filter, userId)
    }
  })
}

const findByIdAndUserId = (taskId: number, userId: number): PrismaPromise<Task | null> => {
  return DBClient.task.findFirst({
    where: {
      AND: [{ id: taskId }, { userId }]
    }
  });
}

const findAllByTypeAndUserId = (type: TaskType, userId: number): PrismaPromise<Task[]> => {
  return DBClient.task.findMany({
    where: {
      AND: [{ type }, { userId }]
    }
  });
};

const findAllByRequest = (filter: TaskFindRequest, userId: number): PrismaPromise<Task[]> => {
  return DBClient.task.findMany({
    where: {
      AND: TaskQueryBuilder.build(filter, userId)
    },
    orderBy: filter.order || { title: 'asc' }
  });
}

export const TaskRepository = {
  create,
  update,
  delete: _delete,
  deleteByRequest,
  findByIdAndUserId,
  findAllByTypeAndUserId,
  findAllByRequest
}
