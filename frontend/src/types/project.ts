export interface ProjectDto {
  id: number
  workSpaceId: number
  name: string
  description: string | null
  createdDate: string
}

export interface CreateProjectRequestDto {
  name: string
  description?: string
}

export interface UpdateProjectRequestDto {
  name?: string
  description?: string
}
