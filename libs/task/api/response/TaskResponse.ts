import {TaskStatusEnum} from "@/libs/task/TaskStatus";

export interface TaskResponse {
  id: number,
  title: string,
  description: string,
  status: TaskStatusEnum,
  start: string,
  end: string,
  type: string
}

export interface TreeTaskResponse extends TaskResponse {
  children: TreeTaskResponse[]
}
