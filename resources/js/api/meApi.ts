import type { User, UserUpdate } from '../types/models'
import clientApi from './_clientApi'

export async function getMe(): Promise<User> {
  const { data } = await clientApi.get<User>('/me')
  return data
}

export async function updateMe(body: UserUpdate): Promise<User> {
  const { data } = await clientApi.put<User>('/me', body)
  return data
}
