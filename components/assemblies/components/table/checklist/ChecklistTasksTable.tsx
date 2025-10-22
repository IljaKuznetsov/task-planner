import TemplateTable from "../../../../table/TemplateTable";
import React, {createContext} from "react";
import {createTheme, IconButton, Tooltip} from "@mui/material";
import {ThemeProvider} from "@emotion/react";
import s from "../../../../../styles/components/table/Table.module.css"
import ctts from "../../../../../styles/components/table/ChecklistTasksTable.module.css"
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from '@mui/icons-material/Add';
import {TaskStatusEnum} from "@/libs/task/TaskStatus";
import CheckListTableColumns from "@/components/assemblies/components/table/checklist/CheckListTableColumns";
import {IChecklistTask} from "@/libs/task/TaskType";
import {SortDirection} from "@/components/assemblies/pages/tasks/checklist/enums";
import {
  ChecklistTableFilterConfig,
  ChecklistTableSortConfig
} from "@/components/assemblies/pages/tasks/checklist/types";
import {
  DeletionConfirmationDialog,
  StatusFiltrationDialog,
  TitleFiltrationDialog
} from "@/components/assemblies/pages/tasks/checklist/dialog";
import useAdvancedState from "@/service/advanced/useAdvancedState";
import useAdvancedConstantState from "@/service/advanced/useAdvancedConstantState";
import StyledTooltip from "@/components/service/styledTooltp";

export const ChecklistTableTheme = createTheme(
  {
    palette: {
      green: {
        main: "#139600",
        dark: "#128000",
        contrastText: "white"
      },
      danger: {
        main: "#a10000",
        dark: "#8f0000"
      },
      blue: {
        main: "#2a80c5",
        dark: "#1368ad"
      }
    }
  } as any
)

export const TableContext = createContext({
  selectedItems: new Map<number, boolean>(),
  items: [],
  sortConfig: {field: "title", direction: SortDirection.ASCENDING},
  filterConfig: {},
  currentPage: 0,
  openTitleFiltrationDialog: () => {},
  openStatusFiltrationDialog: () => {},
  onToggleTask: (id) => {},
  onToggleAllTasks: () => {},
  onItemStatusChanged: (item) => {},
  onOpenTaskOverview: (item) => {},
  onCopyTask: (item) => {},
  onDeleteTask: (item) => {},
  onEditTask: (item) => {},
  onSortChanged: (title) => {},
  onFilterChanged: (val) => {},
  onCurrentPageChanged: (val) => {}
} as {
  selectedItems: Map<number, boolean>,
  items: IChecklistTask[],
  sortConfig: ChecklistTableSortConfig,
  filterConfig: ChecklistTableFilterConfig,
  currentPage: number,
  openTitleFiltrationDialog: () => void,
  openStatusFiltrationDialog: () => void,
  onToggleTask: (id: number) => void,
  onToggleAllTasks: () => void,
  onItemStatusChanged: (item: IChecklistTask, newStatus: TaskStatusEnum) => void,
  onOpenTaskOverview: (item: IChecklistTask) => void,
  onCopyTask: (item: IChecklistTask) => void,
  onDeleteTask: (item: IChecklistTask) => void,
  onEditTask: (item: IChecklistTask) => void,
  onSortChanged: (field: string) => void,
  onFilterChanged: (val: ChecklistTableFilterConfig) => void,
  onCurrentPageChanged: (val: number) => void
})
const columns = [
  CheckListTableColumns.SelectColumn,
  CheckListTableColumns.TitleColumn,
  CheckListTableColumns.StatusColumn,
  CheckListTableColumns.DateColumn,
  CheckListTableColumns.ActionsColumn
]

export default function ChecklistTasksTable({
  items,
  sortConfig,
  filterConfig,
  currentPage,
  onCurrentPageChanged,
  onItemStatusChanged,
  onOpenTaskOverview,
  onCopyTask,
  onDeleteTasks,
  onEditTask,
  onSortChanged,
  onFilterChanged,
  onAddTask
}: {
  items: IChecklistTask[],
  sortConfig: ChecklistTableSortConfig,
  filterConfig: ChecklistTableFilterConfig,
  currentPage: number,
  onCurrentPageChanged: (val: number) => void,
  onItemStatusChanged: (item: IChecklistTask, newStatus: TaskStatusEnum) => void,
  onOpenTaskOverview: (item: IChecklistTask) => void,
  onCopyTask: (item: IChecklistTask) => void,
  onDeleteTasks: (ids: number[]) => void,
  onEditTask: (item: IChecklistTask) => void,
  onSortChanged: (field: string) => void,
  onFilterChanged: (val: ChecklistTableFilterConfig) => void,
  onAddTask: () => void
}) {
  const state = useAdvancedState(() => ({
    selectedItems: new Map<number, boolean>()
  }))
  const dialogVisibilityState = useAdvancedState(() => ({
    titleFiltration: false,
    statusFiltration: false,
    deletionConfirmation: false
  }))
  const toolbar = [(() => {
    const anySelected = state.selectedItems.size > 0;

    return () => (
      <ThemeProvider theme={ChecklistTableTheme}>
        <div className={s.toolbarRoot}>
          <h2>{anySelected ? state.selectedItems.size + ' selected' : 'Checklist task'}</h2>
          <div className={s.headerColumnRight}>
            <StyledTooltip title={"Create new task"}>
              {/*@ts-ignore*/}
              <IconButton onClick={onAddTask} color={"green"}>
                <AddIcon/>
              </IconButton>
            </StyledTooltip>
            <Tooltip title={"Delete selected tasks"}>
              <div>
                <IconButton disabled={!anySelected}
                            onClick={() => dialogVisibilityState.deletionConfirmation = true/*@ts-ignore*/}
                            color={"danger"}>
                  <DeleteIcon/>
                </IconButton>
              </div>
            </Tooltip>
          </div>
        </div>
      </ThemeProvider>
    )
  })()];
  
  const handlers = useAdvancedConstantState(() => ({
    onToggleTask(id: number) {
      const newSelectedItems = structuredClone(state.selectedItems)
      if (newSelectedItems.has(id)) {
        newSelectedItems.delete(id)
      } else {
        newSelectedItems.set(id, true)
      }
    
      state.selectedItems = newSelectedItems
    },
    onToggleAllTasks() {
      const newSelectedItems = structuredClone(state.selectedItems);
    
      if (items.length !== 0 && newSelectedItems.size !== items.length) {
        for (const item of items) {
          newSelectedItems.set(item.id, true);
        }
      } else {
        newSelectedItems.clear()
      }
  
      state.selectedItems = newSelectedItems;
    },
    onDeleteTasks(ids: number[]) {
      const newSelectedItems = structuredClone(state.selectedItems);
      for (const id of ids) {
        newSelectedItems.delete(id);
      }
      
      state.selectedItems = newSelectedItems;
      onDeleteTasks(ids);
    },
    onUpdateTitleFilter(newTitleFilter: string) {
      const newFilterConfig = {...filterConfig};
      
      if (!newTitleFilter) {
        delete filterConfig.title;
      } else {
        newFilterConfig.title = (task) => task.title.toLowerCase().includes(newTitleFilter.toLowerCase());
      }
      
      onFilterChanged(newFilterConfig);
    },
    onUpdateStatusFilter(newStatusFilter: TaskStatusEnum) {
      const newFilterConfig = {...filterConfig}
      
      if (newStatusFilter === TaskStatusEnum.NONE) {
        delete newFilterConfig.status
      } else {
        newFilterConfig.status = task => task.status === newStatusFilter
      }
      
      onFilterChanged(newFilterConfig)
    }
  }))

  return (
    <TableContext.Provider value={{
      selectedItems: state.selectedItems,
      items,
      sortConfig,
      filterConfig,
      currentPage,
      openTitleFiltrationDialog: () => dialogVisibilityState.titleFiltration = true,
      openStatusFiltrationDialog: () => dialogVisibilityState.statusFiltration = true,
      onToggleTask: handlers.onToggleTask,
      onToggleAllTasks: handlers.onToggleAllTasks,
      onItemStatusChanged,
      onOpenTaskOverview,
      onCopyTask,
      onDeleteTask: (task) => handlers.onDeleteTasks([task.id]),
      onEditTask,
      onSortChanged,
      onFilterChanged,
      onCurrentPageChanged: onCurrentPageChanged
    }}>
      <div className={ctts.fullWidth}>
        <TemplateTable items={items}
                       columns={columns}
                       toolbarItems={toolbar}/>
        <DeletionConfirmationDialog visible={dialogVisibilityState.deletionConfirmation}
                                    onClose={() => dialogVisibilityState.deletionConfirmation = false}
                                    onDeleteTasks={handlers.onDeleteTasks}
        />
        <TitleFiltrationDialog visible={dialogVisibilityState.titleFiltration}
                               onClose={() => dialogVisibilityState.titleFiltration = false}
                               onUpdateTitleFilter={handlers.onUpdateTitleFilter}
        />
        <StatusFiltrationDialog visible={dialogVisibilityState.statusFiltration}
                                onClose={() => dialogVisibilityState.statusFiltration = false}
                                onUpdateStatusFilter={handlers.onUpdateStatusFilter}
        />
      </div>
    </TableContext.Provider>
  )
}