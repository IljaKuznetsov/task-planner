import * as R from 'ramda'
import { Response } from '../../utils/validation/response';
import { TaskType } from '../TaskType';
import { DateUtils } from '../../utils/date';
const validate = (task: {}) => {
  if (R.isEmpty(task) || R.isNil(task)) {
    return Response.createFail('Task is empty');
  }

  if (!R.propIs(String, 'title', task) || task.title.length === 0) {
    return Response.createFail('Task title is empty or wrong');
  }

  if (!R.propIs(String, 'status', task) || task.status.length === 0) {
    return Response.createFail('Task status is empty or wrong');
  }

  if (!R.propIs(String, 'type', task) || !R.includes(task.type, [TaskType.CHECK, TaskType.TIMELINE, TaskType.TREE])) {
    return Response.createFail('Task type is empty or wrong');
  }

  if (R.has('start', task) && (!R.propIs(String, 'start', task) || !DateUtils.isIsoDate(task.start))) {
    return Response.createFail("start has wrong value, should be string ISO date");
  }

  if (R.includes(task.type, [TaskType.CHECK, TaskType.TIMELINE]) && !R.has('start', task)) {
    return Response.createFail("Property 'start' is required for this type of task");
  }

  if (R.has('end', task) && (!R.propIs(String, 'end', task) || !DateUtils.isIsoDate(task.end))) {
    return Response.createFail("Property 'end' has wrong value, should be string ISO date");
  }

  if (R.includes(task.type, [TaskType.TIMELINE]) && !R.has('end', task)) {
    return Response.createFail("Property 'end' is required for this type of task");
  }

  return Response.createSuccess("Ok");
}

export const TaskValidator = {
  validate
}
