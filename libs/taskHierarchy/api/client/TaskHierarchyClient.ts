import {
  TaskHierarchyCreateRequest,
  TaskHierarchyUpdateRequest,
  TaskHierarchyRequest,
  TaskHierarchyFindRequest
} from '@/libs/taskHierarchy/api/request/TaskHierarchyRequest';
import { CoreApiClient } from '@/libs/api/client/CoreApiClient';
import { TaskHierarchy } from '@prisma/client';

const path = '/api/taskHierarchy'

const find = (req: TaskHierarchyFindRequest): Promise<TaskHierarchy[]> => {
  return CoreApiClient.options<TaskHierarchy[]>(path, req);
}

const create = (req: TaskHierarchyCreateRequest): Promise<TaskHierarchy> => {
  return CoreApiClient.post<TaskHierarchy>(path, req);
}

/**
 * @param req {TaskHierarchyUpdateRequest}
 */
const update = (req: TaskHierarchyUpdateRequest): Promise<TaskHierarchy> => {
  return CoreApiClient.put<TaskHierarchy>(path, req);
}

const _delete = (req: TaskHierarchyRequest): Promise<TaskHierarchy> => {
  return CoreApiClient.delete<TaskHierarchy>(path, req);
}

export const TaskHierarchyClient = {
  find,
  create,
  update,
  delete: _delete
}
