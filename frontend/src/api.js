import axios from 'axios'

const API_URL = 'http://localhost:8000/api'

export const api = axios.create({
  baseURL: API_URL,
})

export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Token ${token}`
  } else {
    delete api.defaults.headers.common['Authorization']
  }
}

export default api
