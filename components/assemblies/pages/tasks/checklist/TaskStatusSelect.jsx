import {TaskStatusTheme} from "@/libs/task/TaskStatusTheme";
import {Button, Popover} from "@mui/material";
import s from "../../../../../styles/components/table/Table.module.css";
import {TaskStatus} from "@/libs/task/TaskStatus";
import {ThemeProvider} from "@emotion/react";
import React, {useState} from "react";

export default function TaskStatusSelect({
  currentStatus,
  isFilterSelect = false,
  className = "",
  onStatusSelect = (val) => {},
  readOnly = false
}) {
  const [anchor, setAnchor] = useState(null)
  const status = (() => {
    if (!isFilterSelect || currentStatus !== TaskStatus.NONE) {
      return TaskStatus.strings[currentStatus].toUpperCase()
    }
    return "No filter".toUpperCase()
  })()

  function close() {
    setAnchor(null)
  }
  
  function onOpenPopoverButtonClick(e) {
    if (readOnly) {
      return
    }
    
    setAnchor(e.currentTarget)
  }

  return (
    <ThemeProvider theme={TaskStatusTheme}>
      <Button ref={anchor}
              color={currentStatus}
              className={className}
              variant="contained"
              onClick={onOpenPopoverButtonClick}
      >
        {status}
      </Button>
      <Popover
        anchorEl={anchor}
        open={!!anchor}
        onClose={close}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'center',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'center',
        }}
      >
        <div className={s.taskStatusSelect}>
          {TaskStatus.iterable.map(status => (
            <React.Fragment key={status}>
              {status === TaskStatus.BLOCKED ? <hr className={s.taskStatusSelect}/> : null}
              <Button
                color={status}
                variant="contained"
                onClick={() => {
                  close()
                  onStatusSelect(status)
                }}
              >
                {TaskStatus.strings[status].toUpperCase()}
              </Button>
            </React.Fragment>
          ))}
          {isFilterSelect ? (
            <>
              <hr key={TaskStatus.NONE} className={s.taskStatusSelect}/>
              <Button
                color={TaskStatus.NONE}
                variant="contained"
                onClick={() => {
                  close()
                  onStatusSelect(TaskStatus.NONE)
                }}
              >
                {"No filter".toUpperCase()}
              </Button>
            </>
          ) : null}
        </div>
      </Popover>
    </ThemeProvider>
  )
}