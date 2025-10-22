import Modal from "@mui/material/Modal";
import s from "../../../../../styles/common/Modal.module.css";
import {Button, Paper, TextField} from "@mui/material";
import style from "../../../../../styles/pages/tasks/Tasks.module.css";
import {CalendarPicker, LocalizationProvider} from "@mui/x-date-pickers";
import {AdapterDayjs} from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import React, {useEffect, useState} from "react";
import moment from "moment";
import TaskStatusSelect from "./TaskStatusSelect";
import {ModalModes} from "@/components/assemblies/pages/tasks/checklist/enums";
import {IChecklistTask} from "@/libs/task/TaskType";
import {TaskStatusEnum} from "@/libs/task/TaskStatus";

export default function TaskModal({
  mode,
  task,
  open,
  onCloseModal,
  onEditTask,
  onCreateTask,
  onDeleteTask
}: {
  mode: ModalModes,
  task: IChecklistTask,
  open: boolean,
  onCloseModal: () => void,
  onEditTask: (task: IChecklistTask) => void,
  onCreateTask: (task: IChecklistTask) => void,
  onDeleteTask: (task: IChecklistTask) => void
}) {
  const [updatedTask, setUpdatedTask] = useState(structuredClone(task))
  const isOverviewMode = mode === ModalModes.OVERVIEW
  const isEditMode = mode === ModalModes.EDIT
  
  useEffect(() => {
    setUpdatedTask(task)
  }, [task])

  function onTitleChange(newTitle: string) {
    setUpdatedTask({
      ...updatedTask,
      title: newTitle
    })
  }
  
  function onDescriptionChange(newDescription: string) {
    setUpdatedTask({
      ...updatedTask,
      description: newDescription
    })
  }
  
  function onDateChange(newDate: string) {
    setUpdatedTask({
      ...updatedTask,
      start: newDate
    })
  }
  
  function onStatusSelect(newStatus: TaskStatusEnum) {
    setUpdatedTask({
      ...updatedTask,
      status: newStatus
    })
  }
  
  return (
    <Modal open={open} onClose={onCloseModal}>
      <div className={s.bigModal}>
        <Paper className={[s.flex, s.fill, s.contentRoot, s.gap].join(' ')}>
          <section className={[s.flexColumn, s.gap, style.grow, style.modalTextSection].join(' ')}>
            {isOverviewMode ? (
              <div>
                <h3>{task.title}</h3>
                <hr/>
              </div>
            ) : (
              <TextField value={updatedTask.title} onChange={(e) => onTitleChange(e.target.value)}/>
            )}
            {isOverviewMode ? (
              task.description
            ) : (
              <textarea value={updatedTask.description}
                        onChange={e => onDescriptionChange(e.target.value)}
                        className={s.textarea}/>
            )}
          </section>
          <section className={[s.flexColumn, s.gap, style.noGrow].join(' ')}>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <Paper style={{maxHeight: "fit-content"}}>
                <CalendarPicker date={dayjs(updatedTask.start || new Date().toISOString())}
                                readOnly={isOverviewMode}
                                onChange={(e: any) => onDateChange(moment(e.$d).toDate().toISOString())} />
              </Paper>
            </LocalizationProvider>
            <TaskStatusSelect readOnly={isOverviewMode} currentStatus={task.status} onStatusSelect={onStatusSelect}/>
            {!isOverviewMode ? (
              <Button color={"primary"} variant={"outlined"} onClick={() => {
                isEditMode ? onEditTask(updatedTask) : onCreateTask(updatedTask)
                onCloseModal();
              }}>
                {isEditMode ? "SAVE" : "CREATE"}
              </Button>
            ) : null}
            {isEditMode ? (
              <>
                <hr/>
                <Button color={"warning"} variant={"contained"} onClick={() => {
                  onDeleteTask(updatedTask)
                  onCloseModal();
                }}>
                  DELETE
                </Button>
              </>
            ) : null}
          </section>
        </Paper>
      </div>
    </Modal>
  )
}