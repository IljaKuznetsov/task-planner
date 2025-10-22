enum TaskStatusEnum {
  BLOCKED = "BLOCKED",
  DELAYED = "DELAYED",
  CLOSED = 'CLOSED',
  TODO = "TODO",
  DOING = "DOING",
  FINISHED = "FINISHED",
  NONE = "NONE"
}
const TaskStatus = {
  ...TaskStatusEnum,
  strings: {
    BLOCKED: "Blocked",
    DELAYED: "Delayed",
    CLOSED: "Closed",
    TODO: "To Do",
    DOING: "Doing",
    FINISHED: "Finished",
    NONE: "None"
  },
  iterable: [
    TaskStatusEnum.TODO,
    TaskStatusEnum.DOING,
    TaskStatusEnum.FINISHED,
    TaskStatusEnum.BLOCKED,
    TaskStatusEnum.DELAYED,
    TaskStatusEnum.CLOSED
  ]
}

export {
  TaskStatus,
  TaskStatusEnum
}