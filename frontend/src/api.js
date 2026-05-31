import axios from 'axios'

const API = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api' })

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('ih_token')
  if (token) req.headers.Authorization = `Bearer ${token}`
  return req
})

export const registerUser = (data) => API.post('/auth/register', data)
export const loginUser    = (data) => API.post('/auth/login', data)
export const getMe        = ()     => API.get('/auth/me')

export const getJobs      = (params) => API.get('/jobs', { params })
export const applyToJob   = (id, data) => API.post(`/jobs/${id}/apply`, data)
export const saveJob      = (id) => API.post(`/jobs/${id}/save`)
export const getSavedJobs = () => API.get('/jobs/saved')

export const getMyApplications = () => API.get('/applications/me')
export const getCompanyApplications = () => API.get('/applications/company')

export default API
