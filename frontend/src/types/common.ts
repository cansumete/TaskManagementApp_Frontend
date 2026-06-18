export interface BaseResponse<T> {
  success: boolean
  message: string
  data: T
}

export interface PaginationResponse<T> {
  items: T[]
  totalCount: number
  page: number
  pageSize: number
  totalPages: number
}

export interface ApiError {
  message: string
  statusCode: number
  errors?: Record<string, string[]>
}
