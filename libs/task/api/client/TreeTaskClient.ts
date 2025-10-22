import { TaskClient } from '@/libs/task/api/client/TaskClient';
import { TaskType } from '@/libs/task/TaskType';
import { TaskHierarchyClient } from '@/libs/taskHierarchy/api/client/TaskHierarchyClient';
import { TaskResponse, TreeTaskResponse } from '@/libs/task/api/response/TaskResponse';
import { TaskHierarchy } from '@prisma/client';

const findAll = async (): Promise<TreeTaskResponse[] | []> => {
  const tasks = await TaskClient.find({ type: TaskType.TREE });
  if (!tasks || tasks.length == 0) {
    return [];
  }

  const tasksHierarchy = await TaskHierarchyClient.find({ taskIds: tasks.map(t => Number(t.id)) });
  const roots = tasks.filter(t => tasksHierarchy.filter((cth: TaskHierarchy) => cth.childrenId === t.id).length === 0);

  return roots.map(r => buildChildren(r, tasks, tasksHierarchy));
}

const buildChildren = (root: TaskResponse, tasks: TaskResponse[], taskHierarchy: TaskHierarchy[]): TreeTaskResponse => {
  const children = [];
  const rafChildren = taskHierarchy
    .filter(th => th.parentId === root.id)
    .map(t => ({ ...tasks.filter(ta => ta.id === t.childrenId)[0]}));
  for (let i = 0; i< rafChildren.length; i++) {
    children.push(buildChildren(rafChildren[i], tasks, taskHierarchy));
  }

  return {... root, children}
}

export const TreeTaskClient = {
  findAll,
  create: TaskClient.create,
  update: TaskClient.update,
  delete: TaskClient.delete,
  createHierarchy: TaskHierarchyClient.create,
  updateHierarchy: TaskHierarchyClient.update,
  deleteHierarchy: TaskHierarchyClient.delete
}
