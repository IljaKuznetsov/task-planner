import {createTheme} from "@mui/material";
import {TaskStatus} from "./TaskStatus";

const palette = {}

palette[TaskStatus.BLOCKED] = {
  main: "red",
  contrastText: "white"
}
palette[TaskStatus.DELAYED] = {
  main: "brown",
  contrastText: "white"
}
palette[TaskStatus.CLOSED] = {
  main: "black",
  contrastText: "white"
}
palette[TaskStatus.NONE] = {
  main: "darkgray",
  contrastText: "black"
}
palette[TaskStatus.TODO] = {
  main: "orange",
  contrastText: "white"
}
palette[TaskStatus.DOING] = {
  main: "green",
  contrastText: "white"
}
palette[TaskStatus.FINISHED] = {
  main: "purple",
  contrastText: "white"
}
palette[TaskStatus.NONE] = {
  main: "gray",
  contrastText: "white"
}

export const TaskStatusTheme = createTheme({
  palette
})