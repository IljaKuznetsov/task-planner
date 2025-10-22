import _delete from '@/libs/taskHierarchy/api/server/action/_delete';
import create from '@/libs/taskHierarchy/api/server/action/create';
import update from '@/libs/taskHierarchy/api/server/action/update';
import find from '@/libs/taskHierarchy/api/server/action/find';

export const TaskHierarchyServerApi = {
  create,
  update,
  delete: _delete,
  find
 }
