import { useState } from 'react'
import {
  FormControl,
  InputLabel,
  FilledInput,
  Button,
  Box,
  Typography,
} from '@mui/material'

const UserForm = ({ createUser }) => {
  const [username, setUsername] = useState('')
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    const created = await createUser({ username, name, password })
    if (!created) return

    setUsername('')
    setName('')
    setPassword('')
  }

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        maxWidth: 400,
        mx: 'auto',
        p: 3,
        borderRadius: 2,
        boxShadow: 2,
        bgcolor: 'background.paper',
      }}
    >
      <Typography variant="h6" component="h2" fontWeight="bold" gutterBottom>
        Create New User
      </Typography>

      <FormControl variant="filled" required fullWidth>
        <InputLabel htmlFor="username">Username</InputLabel>
        <FilledInput
          id="username"
          value={username}
          onChange={({ target }) => setUsername(target.value)}
        />
      </FormControl>

      <FormControl variant="filled" required fullWidth>
        <InputLabel htmlFor="name">Name</InputLabel>
        <FilledInput
          id="name"
          value={name}
          onChange={({ target }) => setName(target.value)}
        />
      </FormControl>

      <FormControl variant="filled" required fullWidth>
        <InputLabel htmlFor="password">Password</InputLabel>
        <FilledInput
          id="password"
          type="password"
          value={password}
          onChange={({ target }) => setPassword(target.value)}
        />
      </FormControl>

      <Button
        type="submit"
        variant="contained"
        color="primary"
        size="large"
        sx={{ mt: 1, textTransform: 'none' }}
      >
        Create account
      </Button>
    </Box>
  )
}

export default UserForm
