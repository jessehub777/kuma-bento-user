import axios from 'axios'
import router from '../router/index.js'
import showToast from '../components/showToast.js'

const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL, // 后端地址
  timeout: 5000,
})

// 添加请求拦截器
http.interceptors.request.use((config) => {
  let token = localStorage.getItem('token')
  if (token) {
    token = token.replace(/"/g, '') // 替换所有双引号
    config.headers['token'] = token
  }
  return config
})

// 添加响应拦截器
http.interceptors.response.use(
  (response) => {
    const res = response.data
    // If the response is successful (status code 2xx), return the response data
    if (res.code === 1) {
      return res
    } else {
      showToast(res.msg || '失败', 'error')
    }
  },
  (error) => {
    // Handle errors globally
    if (error.response) {
      // Server responded with a status code out of 2xx range
      const statusCode = error.response.status
      const errorMessage = error.response.data.message || 'An error occurred'

      // Handle different status codes accordingly
      if (statusCode === 401) {
        // Handle unauthorized error, for example by redirecting to login
        router.push('/login')
      } else if (statusCode === 500) {
        // Handle server errors
        console.error('Server error - try again later')
      } else {
        // Handle other types of errors
        console.error(`Error ${statusCode}: ${errorMessage}`)
      }
    } else if (error.request) {
      // No response received (network error, timeout, etc.)
      console.error('Network error - check your internet connection')
    } else {
      // Something else happened during the request
      console.error('Request error:', error.message)
    }

    // Optionally, return a rejected promise to ensure `.catch` is triggered in individual requests
    return Promise.reject(error)
  }
)

export default http
