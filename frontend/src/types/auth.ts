export interface AuthUserDto {
  id: number
  name: string
  lastName: string
  email: string
}

export interface AuthResponseDto {
  user: AuthUserDto
  accessToken: string
}

export interface MeResponseDto {
  id: number
  name: string
  lastName: string
  email: string
}

export interface LoginRequestDto {
  email: string
  password: string
}

export interface RegisterRequestDto {
  name: string
  lastName: string
  email: string
  password: string
}
