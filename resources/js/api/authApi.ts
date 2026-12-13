import clientApi from './_clientApi'

export async function login(email: string, password: string): Promise<{ userId: number }> {
  const { data } = await clientApi.post<{ userId: number }>('/login', { email, password })
  return data
}

export async function register(name: string, email: string, password: string): Promise<void> {
  await clientApi.post('/users', { name, email, password })
}
