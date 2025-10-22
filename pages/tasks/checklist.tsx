import HeaderContent from "../../components/assemblies/HeaderContent";
import React, {useEffect, useMemo} from "react";
import {Paper,} from "@mui/material";
import PageTemplate from "../../components/PageTemplate";
import style from "../../styles/pages/tasks/Tasks.module.css";
import {DateRange} from "react-date-range";
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';
import ChecklistTasksTable from "../../components/assemblies/components/table/checklist/ChecklistTasksTable";
import TaskModal from "../../components/assemblies/pages/tasks/checklist/TaskModal";
import moment from "moment";
import {TaskClient} from "@/libs/task/api/client/TaskClient";
import {TaskStatus, TaskStatusEnum} from "@/libs/task/TaskStatus";
import {IChecklistTask, TaskType} from "@/libs/task/TaskType";
import useAdvancedState from "@/service/advanced/useAdvancedState";
import {ModalModes, SortDirection} from "@/components/assemblies/pages/tasks/checklist/enums";
import {
  ChecklistTableFilterConfig,
  ChecklistTableSortConfig,
  SortFunc
} from "@/components/assemblies/pages/tasks/checklist/types";
import useAdvancedConstantState from "@/service/advanced/useAdvancedConstantState";

function getThisWeekDateRange() {
  const now = moment();
  const mondayThisWeek = now.startOf('isoWeek');
  const lateFridayOfThisWeek = moment(mondayThisWeek).add(1, 'weeks').subtract(1, 'milliseconds');
  
  return {
    startDate: mondayThisWeek.toDate(),
    endDate: lateFridayOfThisWeek.toDate(),
    key: 'selection'
  }
}

export default function ChecklistTaskPage() {
  const methods = useAdvancedConstantState(() => ({
    loadTasksForCurrentDateRange() {
      state.currentPage = 0
      TaskClient.find(
        {
          range: {
            from: state.dateRange.startDate.toISOString(),
            to: state.dateRange.endDate.toISOString()
          },
          type: TaskType.CHECK
        })
        .then(newTasksResponse => {
          state.tasks = newTasksResponse.map((taskResponse): IChecklistTask => ({
            id: taskResponse.id,
            title: taskResponse.title,
            description: taskResponse.description,
            status: taskResponse.status,
            start: taskResponse.start
          }));
        })
    },
    formatDateRange(rangeToFormat: any) {
      const range = structuredClone(rangeToFormat);
      range.startDate = new Date(moment(range.startDate).format("YYYY-MM-DD 00:00"));
      range.endDate = moment(range.endDate);
      range.endDate = moment(range.endDate.format("YYYY-MM-DD 00:00"));
      range.endDate.add(1, "d").subtract(1,"millisecond");
      range.endDate = new Date(range.endDate.format("YYYY-MM-DD HH:mm"));
      
      return range
    }
  }))
  const state = useAdvancedState(() => ({
    tasks: [] as IChecklistTask[],
    dateRange: methods.formatDateRange(getThisWeekDateRange()),
    sortConfig: {
      field: "title" as string,
      direction: SortDirection.ASCENDING as SortDirection} as ChecklistTableSortConfig,
    filterConfig: {} as ChecklistTableFilterConfig,
    currentPage: 0
  }))
  
  const modalMethods = useAdvancedConstantState(() => ({
    openTaskOverview(task: IChecklistTask) {
      modalState.mode = ModalModes.OVERVIEW
      modalState.task = structuredClone(task)
      modalState.visible = true
    },
    openCreateTaskModal() {
      modalState.mode = ModalModes.CREATE_NEW
      modalState.task = {id: 0, title: "", description: "", start: new Date().toISOString(), status: TaskStatus.TODO} as IChecklistTask
      modalState.visible = true
    },
    openCopyTaskModal(item: IChecklistTask) {
      modalState.mode = ModalModes.CREATE_NEW
      modalState.task = {...structuredClone(item), id: 0, title: item.title + " - Copy"}
      modalState.visible = true
    },
    openEditTaskModal(item: IChecklistTask) {
      modalState.mode = ModalModes.EDIT
      modalState.task = structuredClone(item)
      modalState.visible = true
    },
    closeModal() {
      modalState.visible = false
    }
  }))
  const modalState = useAdvancedState(() => ({
    mode: ModalModes.EDIT,
    task: {title: "", status: TaskStatusEnum.NONE, description: "", start: "", id: 0} as IChecklistTask,
    visible: false
  }))
  
  const handlers = useAdvancedConstantState(() => ({
    onCurrentPageChanged(newPage: number) {
      state.currentPage = newPage
    },
    onDateRangeChanged(change: any) {
      state.dateRange = methods.formatDateRange(change.selection);
      state.tasks = []
    },
    onSortChanged(field: string) {
      if (state.sortConfig.field === field && state.sortConfig.direction === SortDirection.DESCENDING) {
        state.sortConfig = {...state.sortConfig, field: '', direction: SortDirection.ASCENDING};
      } else if (state.sortConfig.field === field && state.sortConfig.direction === SortDirection.ASCENDING) {
        state.sortConfig = {...state.sortConfig, direction: SortDirection.DESCENDING};
      } else {
        state.sortConfig = {...state.sortConfig, field, direction: SortDirection.ASCENDING};
      }
    },
    onDeleteTask(task: IChecklistTask) {
      handlers.onDeleteTasks([task.id])
    },
    onDeleteTasks(ids: number[]) {
      TaskClient.delete({ids})
        .then(methods.loadTasksForCurrentDateRange);
    },
    onEditTask(task: IChecklistTask) {
      const index = state.tasks.findIndex(task => task.id === task.id);
      if (index === -1) {
        return;
      }
    
      TaskClient.update({...task, type: TaskType.CHECK})
        .then(methods.loadTasksForCurrentDateRange);
    },
    onCreateTask(item: IChecklistTask) {
      TaskClient.create({...item, type: TaskType.CHECK})
        .then(methods.loadTasksForCurrentDateRange)
    },
    onItemStatusChanged(item: IChecklistTask, newStatus: TaskStatusEnum) {
      TaskClient.update({
        ...item,
        status: newStatus,
        type: TaskType.CHECK
      }).then(methods.loadTasksForCurrentDateRange);
    },
    onFilterChanged(newFilterConfig: ChecklistTableFilterConfig) {
      state.filterConfig = newFilterConfig
    }
  }))
  const sortedAndFilteredTasks: IChecklistTask[] = useMemo(() => {
    function getSortFunc(): SortFunc {
      const field = state.sortConfig.field;
      const func = ((a, b) => {
        if (a[field] < b[field]) {
          return 1
        } else if (a[field] === b[field]) {
          return 0
        } else {
          return -1
        }
      }) as SortFunc
      
      if (state.sortConfig.direction === SortDirection.DESCENDING) {
        return (a, b) => -func(a, b);
      } else {
        return func
      }
    }

    let tasksToProcess = [...state.tasks];

    if (state.sortConfig.field) {
      tasksToProcess = tasksToProcess.sort(getSortFunc());
    }
  
    const filterPredicates = Object.values(state.filterConfig);
    if (filterPredicates.length > 0) {
      tasksToProcess = tasksToProcess.filter(task => {
        for (const predicate of filterPredicates) {
          if (!predicate(task)) {
            return false;
          }
        }
        return true;
      });
    }

    return tasksToProcess
  }, [state.sortConfig, state.filterConfig, state.tasks]);

  useEffect(methods.loadTasksForCurrentDateRange, [state.dateRange])

  return (
    <PageTemplate title="Checklist" headerComponent={HeaderContent}>
      <div className={style.pageContainer}>
        <Paper className={[style.flexBlock, style.flexColumn].join(' ')}>
          <Paper className={style.datepickerContainer}>
            <DateRange
              onChange={handlers.onDateRangeChanged}
              moveRangeOnFirstSelection={false}
              ranges={[state.dateRange]}
              weekStartsOn={1}
            />
          </Paper>
        </Paper>
        <Paper className={[style.flexBlock, style.grow].join(' ')}>
          <ChecklistTasksTable
            currentPage={state.currentPage}
            items={sortedAndFilteredTasks}
            sortConfig={state.sortConfig}
            filterConfig={state.filterConfig}
            onCurrentPageChanged={handlers.onCurrentPageChanged}
            onDeleteTasks={handlers.onDeleteTasks}
            onOpenTaskOverview={modalMethods.openTaskOverview}
            onCopyTask={modalMethods.openCopyTaskModal}
            onEditTask={modalMethods.openEditTaskModal}
            onAddTask={modalMethods.openCreateTaskModal}
            onItemStatusChanged={handlers.onItemStatusChanged}
            onSortChanged={handlers.onSortChanged}
            onFilterChanged={handlers.onFilterChanged}
          />
        </Paper>
        <TaskModal
          mode={modalState.mode}
          task={modalState.task}
          open={modalState.visible}
          onEditTask={handlers.onEditTask}
          onCreateTask={handlers.onCreateTask}
          onCloseModal={modalMethods.closeModal}
          onDeleteTask={handlers.onDeleteTask}
        />
      </div>
    </PageTemplate>
  )
}