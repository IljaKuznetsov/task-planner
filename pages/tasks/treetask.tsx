import HeaderContent from "../../components/assemblies/HeaderContent";
import React, {useEffect} from "react";
import {createTheme,} from "@mui/material";
import PageTemplate from "../../components/PageTemplate";
import style from "../../styles/pages/tasks/Tasks.module.css";
import s from "../../styles/pages/TreeTask.module.css"
import {TaskStatus} from "@/libs/task/TaskStatus";
import clsx from "clsx";
import {TreeTask} from "@/libs/task/TaskType";
import {TreeTaskClient} from "@/libs/task/api/client/TreeTaskClient";
import {TreeTaskResponse} from "@/libs/task/api/response/TaskResponse";
import EditTaskSection from "@/components/assemblies/pages/tasks/treetask/sections/EditTaskSection";
import SelectTaskSection from "@/components/assemblies/pages/tasks/treetask/sections/SelectTaskSection";
import useAdvancedState from "@/service/advanced/useAdvancedState";
import useAdvancedConstantState from "@/service/advanced/useAdvancedConstantState";

export const tableTheme = createTheme(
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
export function getTemplateTask(parentId: number | null): TreeTask {
  return {id: 0, title: "New Task", description: "", status: TaskStatus.TODO, children: [], parent: parentId}
}

export default function ChecklistTaskPage() {
  const state = useAdvancedState(() => ({
    tasks: new Map<number, TreeTask>(),
    selectedTask: null as TreeTask | null,
    editingTask: null as TreeTask | null,
    expandedNodes: [] as string[]
  }))
  const methods = useAdvancedConstantState(() => ({
    loadTasks() {
      TreeTaskClient.findAll().then(tasksArray => {
        const newTasks = new Map<number, TreeTask>()
  
        function getTasksAsFlatArray(taskPrefabs: TreeTaskResponse[]): TreeTask[] {
          function formatTask(taskPrefab: TreeTaskResponse, parent: TreeTask['parent'] = null): TreeTask[] {
            return [{
              id: taskPrefab.id,
              title: taskPrefab.title,
              description: taskPrefab.description,
              status: taskPrefab.status,
              parent: parent,
              children: taskPrefab.children.map(subtask => subtask.id)
            }, ...taskPrefab.children.map(child => formatTask(child, taskPrefab.id)).flat()]
          }
    
          return taskPrefabs.map((item: TreeTaskResponse) => formatTask(item)).flat()
        }
        
        const formattedTasks: TreeTask[] = getTasksAsFlatArray(tasksArray)
        for (const task of formattedTasks) {
          newTasks.set(task.id, task)
        }
  
        state.tasks = newTasks
      })
    },
    addNewTask(newTask: TreeTask) {
      newTask.children = [];
      state.editingTask = newTask;
    },
    deleteTask(task: TreeTask) {
      if (task.id === 0) {
        return;
      }
    
      if (task.parent) {
        state.selectedTask = state.tasks.get(task.parent) as TreeTask;
      } else {
        state.selectedTask = null;
      }
      const getIdsToRemove = (task: TreeTask) => {
        let removedIds = [task.id];
        for (const id of task.children) {
          removedIds = [...removedIds, ...getIdsToRemove(state.tasks.get(id) as TreeTask)];
        }
      
        return removedIds;
      }
      TreeTaskClient.delete({
        ids: getIdsToRemove(task)
      }).then(methods.loadTasks)
    },
    saveTask(task: TreeTask) {
      if (task.id === 0) {
        TreeTaskClient.create({
          title: task.title,
          description: task.description,
          status: task.status,
          type: "TREE",
          parentId: (task.parent ? task.parent : undefined) as (number | undefined)
        }).then(methods.loadTasks)
      } else {
        TreeTaskClient.update({
          id: task.id,
          title: task.title,
          description: task.description,
          status: task.status,
          type: "TREE"
        }).then(methods.loadTasks)
      }
    }
  }))
  const handlers = useAdvancedConstantState(() => ({
    onItemMovedHandler(task: TreeTask, newParent: TreeTask | null) {
      (async () => {
        if (!newParent) {
          await TreeTaskClient.deleteHierarchy({
            parentId: task.parent,
            childrenId: task.id
          })
        } else if (task.parent) {
          await TreeTaskClient.updateHierarchy({
            parentId: task.parent,
            childrenId: task.id,
            newParentId: newParent.id,
            priority: 0
          })
        } else {
          await TreeTaskClient.createHierarchy({
            parentId: newParent.id,
            childrenId: task.id,
            priority: 0
          })
        }
      })().then(methods.loadTasks)
    }
  }))
  
  useEffect(methods.loadTasks, [])

  return (
    <PageTemplate title="Common tasks" headerComponent={HeaderContent}>
      <div className={clsx(style.pageContainer, s.gap)}>
        {state.editingTask ? (
          <EditTaskSection task={state.editingTask}
                           onClose={() => state.editingTask = null}
                           onSave={methods.saveTask}
                           onDelete={methods.deleteTask}
          />
        ) : (
          <SelectTaskSection tasks={state.tasks}
                             selectedTask={state.selectedTask}
                             expanded={state.expandedNodes}
                             onDeleteTask={methods.deleteTask}
                             onEditTask={(task: TreeTask) => state.editingTask = structuredClone(task)}
                             onItemSelectedHandler={newSelectedTask => state.selectedTask = newSelectedTask}
                             onAddNewTask={methods.addNewTask}
                             onItemExpandedHandler={newExpandedNodes => state.expandedNodes = newExpandedNodes}
                             onItemMovedHandler={handlers.onItemMovedHandler}
          />
        )}
      </div>
    </PageTemplate>
  )
}