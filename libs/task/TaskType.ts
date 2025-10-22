import {TaskStatusEnum} from "@/libs/task/TaskStatus";

export enum TaskType {
  CHECK = "CHECK",
  TREE = "TREE",
  TIMELINE = "TIMELINE"
}
export interface IChecklistTask {
  id: number,
  title: string,
  description: string,
  status: TaskStatusEnum,
  start: string,
  [key: string]: number | string | TaskStatusEnum
}

export interface TreeTask {
  id: number,
  title: string,
  description: string,
  status: TaskStatusEnum,
  parent: number | null,
  children: number[],
}