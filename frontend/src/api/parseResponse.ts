import type { AxiosResponse } from 'axios'
import type { ApiError, BaseResponse } from '../types'

export function parseResponse<T>(response: AxiosResponse<BaseResponse<T>>): T {
  const body = response.data

  if (!body.success) {
    const error: ApiError = {
      message: body.message,
      statusCode: response.status,
    }
    throw error
  }

  return body.data
}
