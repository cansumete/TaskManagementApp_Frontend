import { WorkspaceRole } from './enums'

export interface WorkspaceDto {
  id: number
  name: string
  description: string | null
  ownerId: number
  ownerName: string
  createdDate: string
}

export interface WorkspaceUserDto {
  userId: number
  name: string
  lastName: string
  email: string
  role: WorkspaceRole
}

export interface CreateWorkspaceRequestDto {
  name: string
  description?: string
}

export interface UpdateWorkspaceRequestDto {
  name?: string
  description?: string
}

export interface AddWorkspaceUserRequestDto {
  email: string
}
