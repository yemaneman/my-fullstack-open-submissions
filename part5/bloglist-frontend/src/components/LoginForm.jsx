import { FormControl, InputLabel, FilledInput, Button,Box ,Typography } from '@mui/material'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
const LoginForm = ({ handleLogin }) => {
  const[username,setUsername]=useState('')
  const[password,setPassword]=useState('')
  const navigate = useNavigate()
  const handleSubmit = (event) => {
    event.preventDefault()
    handleLogin({ username, password })
    setUsername('')
    setPassword('')
    navigate('/blogs')
  }
  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start', // prevents children from stretching horizontally
        gap: 2,
        mt: 3,
      }}
    >
      <Typography variant="h6" fontWeight="bold">
        Log in to application
      </Typography>
      <FormControl variant="filled" sx={{ width: '280px' }} margin="normal">
        <InputLabel htmlFor="username">Username</InputLabel>
        <FilledInput
          id="username"
          value={username}
          onChange={({ target }) => setUsername(target.value)}
        />
      </FormControl>
      <FormControl variant="filled" sx={{ width: '280px' }} margin="normal">
        <InputLabel htmlFor="password">Password</InputLabel>
        <FilledInput
          id="password"
          type="password"
          value={password}
          onChange={({ target }) => setPassword(target.value)}
        />
      </FormControl>
      <Button type="submit" variant="contained" color="primary" sx={{
        width: '120px',
        textTransform: 'none',
        fontWeight: 600,
      }}>
        login
      </Button>
    </Box>
  )
}
export default LoginForm