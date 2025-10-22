import {TreeTask} from "@/libs/task/TaskType";
import {Button, IconButton, Paper} from "@mui/material";
import s from "@/styles/pages/TreeTask.module.css";
import style from "@/styles/pages/tasks/Tasks.module.css";
import TreeTaskView from "@/components/assemblies/pages/tasks/treetask/TreeTaskView";
import clsx from "clsx";
import {TaskStatusTheme} from "@/libs/task/TaskStatusTheme";
import {TaskStatus} from "@/libs/task/TaskStatus";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import DeleteIcon from "@mui/icons-material/Delete";
import React from "react";
import {getTemplateTask, tableTheme} from "@/pages/tasks/treetask";
import {ThemeProvider} from "@emotion/react";
import StyledTooltip from "@/components/service/styledTooltp";

export default function SelectTaskSection({
  tasks,
  selectedTask,
  expanded,
  onItemSelectedHandler,
  onItemMovedHandler,
  onItemExpandedHandler,
  onAddNewTask,
  onEditTask,
  onDeleteTask
} : {
  tasks: Map<number, TreeTask>,
  selectedTask: TreeTask | null,
  expanded: string[]
  onItemSelectedHandler: (task: TreeTask | null) => void,
  onItemMovedHandler: (task: TreeTask, newParent: TreeTask | null) => void,
  onItemExpandedHandler: (allExpandedIds: string[]) => void,
  onAddNewTask: (newTask: TreeTask) => void,
  onEditTask: (task: TreeTask) => void,
  onDeleteTask: (task: TreeTask) => void,
}) {
  return (
    <>
      <Paper className={[s.flexColumn, style.grow].join(' ')} style={{maxWidth: "400px"}}>
        <TreeTaskView tasks={tasks}
                      onItemSelected={onItemSelectedHandler}
                      onItemMoved={onItemMovedHandler}
                      onItemExpanded={onItemExpandedHandler}
                      expanded={expanded}
        />
      </Paper>
      <Paper className={clsx(s.flexColumn, s.grow, !selectedTask ? s.inactive : null)}>
        {selectedTask ? (
          <>
            <h3>{selectedTask.title}</h3>
            <hr/>
            <div className={s.multilineText}>
              {selectedTask.description}
            </div>
            <div className={clsx(s.grow, s.flexReverseColumn)}>
              <ThemeProvider theme={TaskStatusTheme/*@ts-ignore*/}>
                <Button color={selectedTask.status} variant="contained">
                  {TaskStatus.strings[selectedTask.status]}
                </Button>
              </ThemeProvider>
            </div>
          </>
        ) : null}
      </Paper>
      <Paper className={clsx(s.flexColumn, s.gap, s.smallPadding)}>
        <ThemeProvider theme={tableTheme}>
          <StyledTooltip title={selectedTask ? `Create subtask for ${selectedTask.title}` : "Create new task"} placement={"left"}>
            <span>
              <IconButton size={"large"/*@ts-ignore*/}
                          color={"green"}
                          onClick={() => onAddNewTask(getTemplateTask(selectedTask ? selectedTask.id : null))}>
              <AddIcon/>
            </IconButton>
            </span>
          </StyledTooltip>
          <StyledTooltip title={selectedTask ? `Edit ${selectedTask.title}` : null} placement={"left"}>
            <span>
              <IconButton size={"large"/*@ts-ignore*/}
                          color={"blue"}
                          disabled={!selectedTask}
                          onClick={() => selectedTask ? onEditTask(selectedTask) : null}>
                <EditIcon/>
              </IconButton>
            </span>
          </StyledTooltip>
          <StyledTooltip title={selectedTask ? `Create copy of ${selectedTask.title}` : null} placement={"left"}>
            <span>
              <IconButton size={"large"/*@ts-ignore*/}
                          color={"blue"}
                          disabled={!selectedTask}
                          onClick={() => selectedTask ? onAddNewTask({...structuredClone(selectedTask), id: 0}) : null}>
                <ContentCopyIcon/>
              </IconButton>
            </span>
          </StyledTooltip>
          <div className={clsx(s.flexReverseColumn, s.grow)}>
            <StyledTooltip title={selectedTask ? `Delete ${selectedTask.title}` : null} placement={"left"}>
            <span>
              <IconButton size={"large"/*@ts-ignore*/}
                          color={"danger"}
                          disabled={!selectedTask}
                          onClick={() => selectedTask ? onDeleteTask(selectedTask) : null}>
                <DeleteIcon/>
              </IconButton>
            </span>
            </StyledTooltip>
          </div>
        </ThemeProvider>
      </Paper>
    </>
  )
}