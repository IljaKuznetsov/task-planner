import {useState} from "react";
import {TaskStatus, TaskStatusEnum} from "@/libs/task/TaskStatus";
import {ChecklistTableTheme} from "@/components/assemblies/components/table/checklist/ChecklistTasksTable";
import {Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle} from "@mui/material";
import {TaskStatusTheme} from "@/libs/task/TaskStatusTheme";
import TaskStatusSelect from "@/components/assemblies/pages/tasks/checklist/TaskStatusSelect";
import s from "@/styles/components/table/Table.module.css"
import {ThemeProvider} from "@emotion/react";

export default function StatusFiltrationDialog({
  visible,
  onUpdateStatusFilter,
  onClose
} : {
  visible: boolean,
  onUpdateStatusFilter: (newStatusFilter: TaskStatusEnum) => void,
  onClose: () => void
}) {
  const [value, setValue] = useState(TaskStatus.NONE)
  
  function apply() {
    onUpdateStatusFilter(value)
    setValue(TaskStatusEnum.NONE);
    onClose();
  }
  
  return (
    <ThemeProvider theme={ChecklistTableTheme}>
      <Dialog
        open={visible}
        onClose={close}
      >
        <DialogTitle>
          Filter by status
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            Only results where status matches, will be shown.
          </DialogContentText>
          <br/>
          <ThemeProvider theme={TaskStatusTheme}>
            <TaskStatusSelect currentStatus={value}
                              className={s.fillAllSpace}
                              isFilterSelect
                              onStatusSelect={newValue => setValue(newValue)}/>
          </ThemeProvider>
        </DialogContent>
        <DialogActions>
          {/*@ts-ignore*/}
          <Button onClick={apply} color={"green"} variant={"contained"}>
            Apply
          </Button>
          <Button onClick={close} autoFocus variant={"outlined"}>
            Cancel
          </Button>
        </DialogActions>
      </Dialog>
    </ThemeProvider>
  )
}