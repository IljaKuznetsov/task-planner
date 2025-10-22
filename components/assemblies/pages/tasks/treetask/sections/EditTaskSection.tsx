import {TreeTask} from "@/libs/task/TaskType";
import {Button, Paper, TextField} from "@mui/material";
import clsx from "clsx";
import s from "@/styles/pages/TreeTask.module.css";
import TaskStatusSelect from "@/components/assemblies/pages/tasks/checklist/TaskStatusSelect";
import React, {useEffect, useState} from "react";
import {getTemplateTask, tableTheme} from "@/pages/tasks/treetask";
import {ThemeProvider} from "@emotion/react";

export default function EditTaskSection({
  task,
  onClose,
  onSave,
  onDelete
}: {
  task: TreeTask,
  onClose: Function,
  onSave: (task: TreeTask) => void,
  onDelete: (task: TreeTask) => void
}) {
  const [editedTask, setEditedTask] = useState(getTemplateTask(null))
  
  useEffect(() => {
    setEditedTask(structuredClone(task))
  }, [task])
  
  return (
    <>
      <Paper className={clsx(s.flexColumn, s.grow)}>
        <TextField value={editedTask.title}
                   onChange={(e) => setEditedTask({...editedTask, title: e.target.value})
        }/>
        <hr/>
        <textarea value={editedTask.description}
                  key={"text-editor"}
                  autoFocus
                  onChange={e => setEditedTask({...editedTask, description: e.target.value})}
                  className={s.textarea}/>
      </Paper>
      <ThemeProvider theme={tableTheme}>
        <Paper className={clsx(s.flexColumn)} style={{minWidth: "max(15vw, 10em)"}}>
          <p className={s.editingStatusText}>Status</p>
          <TaskStatusSelect className={s.fullWidth}
                            currentStatus={editedTask.status}
                            onStatusSelect={newStatus => setEditedTask({...editedTask, status: newStatus})} />
          <hr/>
          {/*@ts-ignore*/}
          <Button variant={"contained"} color={"blue"} style={{color: "white"}} onClick={() => {
            onSave(editedTask);
            onClose();
          }}>
            Save
          </Button>
          <br/>
          {/*@ts-ignore*/}
          <Button variant={"outlined"} color={"danger"} onClick={() => onClose()}>
            Cancel
          </Button>
          {editedTask.id !== 0 ? (
            <div className={clsx(s.flexReverseColumn, s.grow)}>
              {/*@ts-ignore*/}
              <Button variant={"contained"} color={"danger"} style={{color: "white"}} onClick={() => {
                onDelete(editedTask);
                onClose();
              }}>
                Delete
              </Button>
            </div>
          ) : null}
        </Paper>
      </ThemeProvider>
    </>
  )
}