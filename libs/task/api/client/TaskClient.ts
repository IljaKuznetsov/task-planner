import { CoreApiClient } from '@/libs/api/client/CoreApiClient';
import { TaskCreateRequest, TaskFindRequest, TaskUpdateRequest } from '@/libs/task/api/request/TaskRequest';
import { TaskResponse } from '@/libs/task/api/response/TaskResponse';

const path = '/api/task';

const create = (req: TaskCreateRequest): Promise<TaskResponse> => {
  return CoreApiClient.post<TaskResponse>(path, req);
}
const update = (req: TaskUpdateRequest): Promise<TaskResponse> => {
  return CoreApiClient.put<TaskResponse>(`${path}`, req);
}

const find = (req: TaskFindRequest): Promise<TaskResponse[]> => {
  return CoreApiClient.options<TaskResponse[]>(`${path}`, req);
}

const _delete = (req: TaskFindRequest): Promise<TaskResponse[]> => {
  return CoreApiClient.delete<TaskResponse[]>(`${path}`, req);
}

export const TaskClient = {
  create,
  update,
  find,
  delete: _delete
}
