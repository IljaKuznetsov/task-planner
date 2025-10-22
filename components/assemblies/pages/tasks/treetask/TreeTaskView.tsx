import {TreeItem, TreeView, useTreeItem} from "@mui/lab";
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ImportExportIcon from '@mui/icons-material/ImportExport';
import React, {ForwardedRef, useState} from "react";
import clsx from "clsx";
import s from "../../../../../styles/components/treeView/TreeTaskView.module.css"
import {IconButton, ThemeProvider, Typography} from "@mui/material";
import Brightness1Icon from '@mui/icons-material/Brightness1';
import {TaskStatusTheme} from "@/libs/task/TaskStatusTheme";
import {TaskStatus} from "@/libs/task/TaskStatus";
import StyledTooltip from "../../../../service/styledTooltp";
import {TreeTask} from "@/libs/task/TaskType";

const TaskItem = React.forwardRef(function TaskItem(props: any, ref: ForwardedRef<any>) {
  const {
    classes,
    className,
    label,
    nodeId,
    expansionIcon,
    displayIcon,
    providedProps
  }: {
    providedProps: {
      task: TreeTask,
      tasks: Record<number, TreeTask>,
      selectedTask: TreeTask | null,
      selectedTaskAllParents: {[key: number]: boolean},
      onItemMoveHandler: (task: TreeTask) => void
    },
    [key: string]: any
  } = props;

  const {
    disabled,
    expanded,
    selected,
    focused,
    handleExpansion,
    handleSelection,
    preventSelection,
  } = useTreeItem(nodeId);
  
  const icon = expansionIcon || displayIcon;
  
  const handleMouseDown = (event: React.SyntheticEvent) => {
    preventSelection(event);
  };
  const handleExpansionClick = (event: React.SyntheticEvent) => {
    handleExpansion(event);
  };
  const handleSelectionClick = (event: React.SyntheticEvent) => {
    handleSelection(event);
  };
  
  const moveTaskButtonIcon = (() => {
    
    const rootSelected = providedProps.selectedTask === null;
    const isRootChildren = !providedProps.task.parent
    if (rootSelected) {
      return isRootChildren ? null : <ArrowUpwardIcon/>
    }

    // @ts-ignore
    const alreadySelected = providedProps.selectedTask.id === providedProps.task.id
    if (alreadySelected) {
      return null;
    }

    const alreadyChildrenOfSelected = (() => {
      // @ts-ignore
      return providedProps.selectedTask.children.indexOf(providedProps.task.id) !== -1
    })()
    if (alreadyChildrenOfSelected) {
      return null
    }

    const isParentOfSelected = providedProps.selectedTaskAllParents[providedProps.task.id]
    if (isParentOfSelected) {
      return null
    }

    return <ImportExportIcon/>
  })()
  
  const moveTaskButtonTooltipText = (() => {
    if (!providedProps.selectedTask) {
      return "Make this task root task"
    } else if (providedProps.selectedTask.id === providedProps.task.id) {
      return ""
    } else {
      return `Make this task children of ${providedProps.selectedTask.title}`
    }
  })()

  return (
    <div
      className={clsx(className, classes.root, {
        [classes.expanded]: expanded,
        [classes.selected]: selected,
        [classes.focused]: focused,
        [classes.disabled]: disabled,
      })}
      onMouseDown={handleMouseDown}
      ref={ref}
    >
      <div onClick={handleExpansionClick} className={classes.iconContainer}>
        {icon}
      </div>
      <div className={clsx(s.contentText, s.grow)} onClick={handleSelectionClick}>
        <Typography
          component={"div"}
          className={clsx(classes.label, s.alignCenter)}
        >
          {label}
        </Typography>
      </div>
      <div className={clsx(s.justifyRight, s.flex)}>
        <StyledTooltip title={`Task status: ${TaskStatus.strings[providedProps.task.status]}`}
                       placement={"left"}>
          <div className={s.statusIconContainer}>
            <ThemeProvider theme={TaskStatusTheme}>
              {/*@ts-ignore*/}
              <Brightness1Icon color={providedProps.task.status}/>
            </ThemeProvider>
          </div>
        </StyledTooltip>
        <StyledTooltip title={moveTaskButtonTooltipText}
                       className={!moveTaskButtonIcon ? s.hidden : undefined}
                       placement={"right"}>
          <span>
            <IconButton size={"small"}
                        onClick={() => providedProps.onItemMoveHandler(providedProps.task)}>
              {moveTaskButtonIcon ? moveTaskButtonIcon : <ImportExportIcon/>}
            </IconButton>
          </span>
        </StyledTooltip>
      </div>
    </div>
  );
});

const Root = React.forwardRef(function Root(props: any, ref: any) {
  const {
    classes,
    className,
    nodeId,
  } = props;

  const {
    disabled,
    selected,
    focused,
    handleSelection,
  } = useTreeItem(nodeId);

  const handleSelectionClick = (event: React.SyntheticEvent) => {
    handleSelection(event);
  };

  return (
    <StyledTooltip title={"If you press this button, no task will be selected." +
                          "You will be able to remove any parent of tree view task and make it root task."}
                   placement={"right"}>
      <div
        className={clsx(className, classes.root, {
          [classes.selected]: selected,
          [classes.focused]: focused,
          [classes.disabled]: disabled,
        }, s.rootItem)}
        style={{padding: "0.5em 1em"}}
        onClick={handleSelectionClick}
        ref={ref}
      >
        <Typography
          className={clsx(classes.label, s.alignCenter)}
        >
          ROOT
        </Typography>
      </div>
    </StyledTooltip>
  );
});

export default function TreeTaskView(
  {
    tasks,
    expanded,
    onItemSelected = (task) => {},
    onItemMoved = (task, newParent) => {},
    onItemExpanded = (allExpanded) => {}
  }: {
    tasks: Map<number, TreeTask>,
    expanded: string[],
    onItemSelected: (task: TreeTask | null) => void,
    onItemMoved: (item: TreeTask, newParent: TreeTask | null) => void,
    onItemExpanded: (newExpandedArr: string[]) => void
  }) {
  const [selectedTaskId, setSelectedTaskId] = useState(0);
  const selectedTask = tasks.get(selectedTaskId) ?? null
  // Get object with parents of currently selected task. They should not be allowed to move.
  // Parents array includes direct parent, grandparent etc.
  const selectedTaskAllParents = (() => {
    if (!selectedTask) {
      return {};
    }
  
    const parents: {[key: number]: boolean} = {};
    let parent = selectedTask.parent;
    while(parent) {
      parents[parent] = true;
      parent = (tasks.get(parent) as TreeTask).parent;
    }
    return parents;
  })()

  function onItemSelectedHandler(selectedId: string) {
    if (selectedId === "root") {
      setSelectedTaskId(0)
      onItemSelected(null)
    } else {
      onItemSelected(tasks.get(Number(selectedId)) as TreeTask)
      setSelectedTaskId(Number(selectedId))
    }
  }

  function onItemMoveHandler(task: TreeTask) {
    if (!selectedTask) {
      onItemMoved(task, null);
    } else {
      onItemMoved(task, selectedTask);
    }
  }

  function renderItem(task: TreeTask) {
    const providedProps: {
      task: TreeTask,
      tasks: Map<number, TreeTask>,
      selectedTask: TreeTask | null,
      selectedTaskAllParents: {[key: number]: boolean},
      onItemMoveHandler: (task: TreeTask) => void
    } = {
      task,
      tasks,
      selectedTask,
      selectedTaskAllParents,
      onItemMoveHandler
    }
    
    return (
      <TreeItem ContentComponent={TaskItem}
                ContentProps={{providedProps} as any}
                key={task.id}
                nodeId={task.id.toString()}
                label={task.title}>
        {task.children.map(id => renderItem(tasks.get(id) as TreeTask))}
      </TreeItem>
    )
  }

  return (
    <>
      <TreeView
        className={s.treeView}
        defaultCollapseIcon={<ArrowUpwardIcon style={{rotate: "180deg"}}/>}
        defaultExpandIcon={<ArrowUpwardIcon style={{rotate: "90deg"}}/>}
        expanded={expanded}
        onNodeSelect={(_ : any, selectedId: string) => onItemSelectedHandler(selectedId)}
        onNodeToggle={(_, expandedIds) => {
          onItemExpanded(expandedIds)
        }}
      >
        <TreeItem nodeId={"root"} ContentComponent={Root}/>
        <hr/>
        {[...tasks.values()].filter(task => task.parent === null).map(task => renderItem(task))}
      </TreeView>
    </>
  );
}