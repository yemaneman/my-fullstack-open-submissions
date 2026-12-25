import axios from 'axios'

const baseUrl=`${import.meta.env.VITE_API_URL}/api/users`

const create = async (newUser) => {
  const response = await axios.post(baseUrl, newUser)
  return response.data
}

export default { create }
