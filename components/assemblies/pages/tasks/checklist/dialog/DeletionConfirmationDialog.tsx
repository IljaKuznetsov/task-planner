import {Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle} from "@mui/material";
import {useContext} from "react";
import {TableContext} from "@/components/assemblies/components/table/checklist/ChecklistTasksTable";

export default function DeletionConfirmationDialog({
  visible,
  onClose,
  onDeleteTasks
} : {
  visible: boolean,
  onClose: () => void,
  onDeleteTasks: (ids: number[]) => void
}) {
  const {selectedItems} = useContext(TableContext)
  
  function onDelete() {
    onDeleteTasks([...selectedItems.keys()]);
    onClose();
  }
  
  return (
  <Dialog
        open={visible}
        onClose={onClose}
  >
    <DialogTitle>
      Really delete {selectedItems.size} {selectedItems.size === 1 ? "task" : "tasks"}?
    </DialogTitle>
    <DialogContent>
      <DialogContentText>
        You are going to delete some tasks. Ensure you really want to do this.
      </DialogContentText>
    </DialogContent>
    <DialogActions>
      <Button onClick={onClose} autoFocus variant={"outlined"}>
        Cancel
      </Button>
      <Button onClick={onDelete} color={"warning"} variant={"contained"}>
        Delete
      </Button>
    </DialogActions>
  </Dialog>
  )
}