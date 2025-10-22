export interface TaskHierarchyFindRequest {
  taskIds: number[]
}

export interface TaskHierarchyRequest {
  parentId: number | null,
  childrenId: number
}

export interface TaskHierarchyCreateRequest extends TaskHierarchyRequest {
  priority: number
}

export interface TaskHierarchyUpdateRequest extends TaskHierarchyCreateRequest {
  newParentId: number
}
