export interface TaskCreateRequest {
  title: string,
  description: string,
  status: string,
  start?: string,
  end?: string,
  type: string,
  parentId?: number,
  priority?: number
}

export interface TaskUpdateRequest {
  id: number,
  title:string,
  description: string,
  status: string,
  start?: string,
  end?: string,
  type: string
}

export interface TaskFindRequest {
  id?: number,
  ids?: number[]
  title?: string,
  range?: { from: string, to: string },
  status?: string,
  type?: string,
  order?: {[key:string]: string}
}
