import find from '@/libs/task/api/server/action/find';
import create from '@/libs/task/api/server/action/create';
import update from '@/libs/task/api/server/action/update';
import _delete from '@/libs/task/api/server/action/_delete';

export const TaskServerApi = {
  find,
  create,
  update,
  delete: _delete
}
