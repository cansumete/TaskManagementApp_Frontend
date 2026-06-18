import { WorkspaceRole } from './enums'

export interface MemberDto {
  userId: number
  name: string
  lastName: string
  email: string
  role: WorkspaceRole
}
