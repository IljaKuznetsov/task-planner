import {Checkbox, IconButton, TableCell} from "@mui/material";
import {TableContext, ChecklistTableTheme} from "@/components/assemblies/components/table/checklist/ChecklistTasksTable";
import {useContext, useRef} from "react";
import ctts from "@/styles/components/table/ChecklistTasksTable.module.css";
import s from "@/styles/components/table/Table.module.css";
import NorthIcon from "@mui/icons-material/North";
import FilterListIcon from "@mui/icons-material/FilterList";
import TaskStatusSelect from "@/components/assemblies/pages/tasks/checklist/TaskStatusSelect";
import moment from "moment/moment";
import {ThemeProvider} from "@emotion/react";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import DeleteIcon from "@mui/icons-material/Delete";
import {IColumn} from "@/components/table/TemplateTable";
import StyledTooltip from "@/components/service/styledTooltp";

const SelectColumn: IColumn = {
  header: ({key}) => {
    const {items, selectedItems, onToggleAllTasks} = useContext(TableContext)
    return (
      <TableCell padding={"checkbox"} key={key}>
        <StyledTooltip title={"Select all items"} placement={"top"}>
          <Checkbox onChange={onToggleAllTasks}
                    checked={selectedItems.size > 0 && selectedItems.size === items.length}
                    indeterminate={selectedItems.size > 0 && selectedItems.size < items.length}/>
        </StyledTooltip>
      </TableCell>
    )
  },
  item: ({item, key }) => {
    const {selectedItems, onToggleTask} = useContext(TableContext)
    return (
      <TableCell padding={"checkbox"} key={key}>
        <Checkbox onChange={() => onToggleTask(item.id)}
                  checked={selectedItems.has(item.id)}/>
      </TableCell>
    )
  }
}
const TitleColumn: IColumn = {
  header: ({key}) => {
    const {sortConfig, onSortChanged, openTitleFiltrationDialog, filterConfig} = useContext(TableContext)
    return (
      <TableCell key={key}>
        <div className={s.headerColumn}>
          Task Name
          <div className={s.headerColumnRight}>
            <IconButton className={[
              s.hiddenIcon,
              sortConfig.field === 'title' ? s.activeIcon : null,
              sortConfig.field === 'title' && sortConfig.direction === "desc" ? s.rotated180deg : null
            ].join(' ')}
                        onClick={() => {
                          return onSortChanged('title')
                        }}>
              <NorthIcon/>
            </IconButton>
            <IconButton onClick={openTitleFiltrationDialog} className={[
              s.hiddenIcon,
              filterConfig.title ? s.activeIcon : null
            ].join(' ')}>
              <FilterListIcon/>
            </IconButton>
          </div>
        </div>
      </TableCell>
    )
  },
  item: ({item, key }) => {
    return (
      <TableCell key={key}>
        <div className={ctts.overflowWrapAnywhere}>{item.title}</div>
      </TableCell>
    )
  }
}
const StatusColumn: IColumn = {
  header: ({key}) => {
    const {sortConfig, filterConfig, onSortChanged, openStatusFiltrationDialog} = useContext(TableContext)
    return (
      <TableCell key={key}>
        <div className={s.headerColumn}>
          Task Status
          <div className={s.headerColumnRight}>
            <IconButton className={[
              s.hiddenIcon,
              sortConfig.field === 'status' ? s.activeIcon : null,
              sortConfig.field === 'status' && sortConfig.direction === "desc" ? s.rotated180deg : null
            ].join(' ')}
                        onClick={() => {
                          return onSortChanged('status')
                        }}>
              <NorthIcon/>
            </IconButton>
            <IconButton onClick={openStatusFiltrationDialog} className={[
              s.hiddenIcon,
              filterConfig.status ? s.activeIcon : null
            ].join(' ')}>
              <FilterListIcon/>
            </IconButton>
          </div>
        </div>
      </TableCell>
    )
  },
  item: ({item, key }) => {
    const {onItemStatusChanged} = useContext(TableContext)
    return (
      <TableCell key={key} style={{textAlign: "center"}}>
        <TaskStatusSelect
          currentStatus={item.status}
          onStatusSelect={newStatus => {
            onItemStatusChanged(item, newStatus)
          }}
        />
      </TableCell>
    )
  }
}
const DateColumn: IColumn = {
  header: ({key}) => {
    const {sortConfig, onSortChanged} = useContext(TableContext)
    return (
      <TableCell key={key}>
        <div className={s.headerColumn}>
          Task Date
          <div className={s.headerColumnRight}>
            <IconButton className={[
              s.hiddenIcon,
              sortConfig.field === 'start' ? s.activeIcon : null,
              sortConfig.field === 'start' && sortConfig.direction === "desc" ? s.rotated180deg : null
            ].join(' ')}
                        onClick={() => onSortChanged('start')}>
              <NorthIcon/>
            </IconButton>
          </div>
        </div>
      </TableCell>
    )
  },
  item: ({item, key }) => {
    return (
      <TableCell key={key}>
        {moment(item.start).format("YYYY-MM-DD")}
      </TableCell>
    )
  }
}
const ActionsColumn: IColumn = {
  header: ({key}) => {
    return (
      <TableCell key={key}>
        Actions
      </TableCell>
    )
  },
  item: ({item, key }) => {
    const {onOpenTaskOverview, onEditTask, onCopyTask, onDeleteTask} = useContext(TableContext)
    const el = useRef(null)
    const isLeftTooltip = (() => {
      if (!el.current) {
        return false
      }
      const {height, width} = (el.current as Element).getBoundingClientRect()
      return height > width
    })()
  
    return (
      <TableCell key={key}>
        <div ref={el}>
          <ThemeProvider theme={ChecklistTableTheme}>
            <StyledTooltip title={"See more info about task"} placement={isLeftTooltip ? "left" : undefined}>
              {/* @ts-ignore */}
              <IconButton  onClick={() => onOpenTaskOverview(item)} color={"blue"}>
                <VisibilityIcon/>
              </IconButton>
            </StyledTooltip>
            <StyledTooltip title={"Edit task"} placement={isLeftTooltip ? "left" : undefined}>
              {/* @ts-ignore */}
              <IconButton onClick={() => onEditTask(item)} color={"blue"}>
                <EditIcon/>
              </IconButton>
            </StyledTooltip>
            <StyledTooltip title={"Create copy of task"} placement={isLeftTooltip ? "left" : undefined}>
              {/* @ts-ignore */}
              <IconButton onClick={() => onCopyTask(item)} color={"green"}>
                <ContentCopyIcon/>
              </IconButton>
            </StyledTooltip>
            <StyledTooltip title={"Delete task"} placement={isLeftTooltip ? "left" : undefined}>
              {/* @ts-ignore */}
              <IconButton onClick={() => onDeleteTask(item)} color={"danger"}>
                <DeleteIcon/>
              </IconButton>
            </StyledTooltip>
          </ThemeProvider>
        </div>
      </TableCell>
    )
  }
}
export default {
  SelectColumn,
  TitleColumn,
  StatusColumn,
  DateColumn,
  ActionsColumn
}