import {IChecklistTask} from "@/libs/task/TaskType";
import {ChecklistTableFilterConfigKey, SortDirection} from "@/components/assemblies/pages/tasks/checklist/enums";

export type SortFunc = (a: IChecklistTask, b: IChecklistTask) => number
export type ChecklistTableSortConfig = {field: string, direction: SortDirection}
export type ChecklistTableFilterConfig = {
  [key in ChecklistTableFilterConfigKey]?: (task: IChecklistTask) => boolean;
};