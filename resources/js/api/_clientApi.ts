import axios from 'axios'

const clientApi = axios.create({
  baseURL: '/api',
  withCredentials: true,
})

// 401 → apaga cookie e redireciona para /login
clientApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      document.cookie = 'auth_token=; path=/; max-age=0; SameSite=Strict'
      window.location.href = '/login.html'
    }
    return Promise.reject(error)
  }
)

export default clientApi
