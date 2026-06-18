import { TaskPriority, TaskStatus } from './enums'

export interface TaskListItemDto {
  id: number
  title: string
  description: string | null
  status: TaskStatus
  priority: TaskPriority
  dueDate: string | null
  projectId: number
  assigneeId: number | null
  assigneeName: string | null
  createdById: number
  createdByName: string
  createdDate: string
  updatedDate: string
}

export interface CreateTaskRequestDto {
  title: string
  description?: string
  priority: TaskPriority
  dueDate?: string
  assigneeId?: number
}

export interface UpdateTaskRequestDto {
  title?: string
  description?: string
  status?: TaskStatus
  priority?: TaskPriority
  dueDate?: string
  assigneeId?: number
}

export interface TaskFilterDto {
  status?: TaskStatus
  assigneeId?: number
  query?: string
}
