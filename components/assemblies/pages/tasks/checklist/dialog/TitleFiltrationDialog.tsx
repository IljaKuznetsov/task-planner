import React, {useState} from "react";
import {Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, TextField} from "@mui/material";
import {ChecklistTableTheme} from "@/components/assemblies/components/table/checklist/ChecklistTasksTable";
import {ThemeProvider} from "@emotion/react";

export default function TitleFiltrationDialog({
  visible,
  onUpdateTitleFilter,
  onClose
} : {
  visible: boolean,
  onUpdateTitleFilter: (newTitleFilter: string) => void,
  onClose: () => void
}) {
  const [value, setValue] = useState("");
  
  function apply() {
    onUpdateTitleFilter(value);
    onClose();
    setValue('');
  }
  
  return (
  <ThemeProvider theme={ChecklistTableTheme}>
    <Dialog
      open={visible}
      onClose={onClose}
    >
      <DialogTitle>
        Filter by name
      </DialogTitle>
      <DialogContent>
        <DialogContentText>
          Only results where text matches, will be shown.
        </DialogContentText>
        <br/>
        <TextField value={value}
            onKeyUp={e => {
            if (e.key === "Enter") {
            apply()
            }
          }}
          onChange={e => {
            setValue(e.target.value)
          }}/>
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