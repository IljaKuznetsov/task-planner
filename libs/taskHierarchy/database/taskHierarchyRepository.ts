import { DBClient } from '@/libs/prisma/client';
import type { TaskHierarchy } from '@prisma/client'
// @ts-ignore
import { PrismaPromise } from '@prisma/client/runtime';
import {
  TaskHierarchyCreateRequest,
  TaskHierarchyRequest
} from '@/libs/taskHierarchy/api/request/TaskHierarchyRequest';

const findByRequest = (req: TaskHierarchyRequest, userId: number): PrismaPromise<TaskHierarchy | null> =>  DBClient
  .taskHierarchy.findFirst({
    where: {
      AND: [{parentId: req.parentId ? req.parentId : undefined}, {childrenId: req.childrenId}, {userId}]
    }
  });

const findAllByTaskAndUserIds = (ids: number[], userId: number):PrismaPromise<TaskHierarchy[]> => {
  return DBClient.taskHierarchy.findMany({
    where: {
      OR: [{parentId: {in: ids}}, {childrenId: {in: ids}}, {userId}]
    }
  })
};

const create = (req: TaskHierarchyCreateRequest, userId: number): PrismaPromise<TaskHierarchy> => DBClient
  .taskHierarchy.create({
    data: {
      parentId: req.parentId,
      childrenId: req.childrenId,
      priority: req.priority,
      userId
    }
});

const update = (model: TaskHierarchy): PrismaPromise<TaskHierarchy> => DBClient
  .taskHierarchy.update({
    where: {
      childrenId: model.childrenId
    },
    data: {
      parentId: model.parentId,
      priority: model.priority
    }
  });

const deleteByChildrenId = (childrenId: number): PrismaPromise<TaskHierarchy> => {
  return DBClient.taskHierarchy.delete({where: {childrenId}})
};

const findByChildrenAndUserId = (childrenId: number, userId: number): PrismaPromise<TaskHierarchy | null> => {
  return DBClient.taskHierarchy.findFirst({where: {AND: [{childrenId}, {userId}]}})
};

export const TaskHierarchyRepository = {
  create,
  deleteByChildrenId,
  findByRequest,
  update,
  findAllByTaskAndUserIds,
  findByChildrenAndUserId
}
