import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Box,OutlinedInput, Button,FormControl,Typography,InputLabel  } from '@mui/material'
const BlogForm = ({ createBlog }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')
  const navigate = useNavigate()
  const addBlog=(event) => {

    event.preventDefault()
    createBlog (
      {
        title,
        author,
        url
      })
    setTitle('')
    setAuthor('')
    setUrl('')
    navigate('/blogs')
  }
  return(
    <Box
      component="form"
      onSubmit={addBlog}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start', // prevents children from stretching horizontally
        gap: 2,
        mt: 3,
      }}
    >
      <Typography variant="h6" fontWeight="bold">
        Create New Blog
      </Typography>
      <FormControl variant="standard" sx={{ width: '380px' }} margin="normal">
        <InputLabel htmlFor="title" sx={{ ml: 0.5 }}>
          Title
        </InputLabel>
        <OutlinedInput
          id="title"
          value={title}
          onChange={({ target }) => setTitle(target.value)}
          sx={{
            borderRadius: '6px',
            '& .MuiOutlinedInput-notchedOutline': {
              borderRadius: '6px',
            },
          }}
        />
      </FormControl>
      <FormControl variant="standard" sx={{ width: '380px' }} margin="normal">
        <InputLabel htmlFor="author" sx={{ ml: 0.5 }}>
          Author
        </InputLabel>
        <OutlinedInput
          id="author"
          value={author}
          onChange={({ target }) => setAuthor(target.value)}
          sx={{
            borderRadius: '6px',
            '& .MuiOutlinedInput-notchedOutline': {
              borderRadius: '6px',
            },
          }}
        />
      </FormControl>
      <FormControl variant="standard" sx={{ width: '380px' }} margin="normal">
        <InputLabel htmlFor="url" sx={{ ml: 0.5 }}>
          URL
        </InputLabel>
        <OutlinedInput
          id="url"
          value={url}
          onChange={({ target }) => setUrl(target.value)}
          sx={{
            borderRadius: '6px',
            '& .MuiOutlinedInput-notchedOutline': {
              borderRadius: '6px',
            },
          }}
        />
      </FormControl>
      <Button type="submit" variant="contained"  sx={{
        borderRadius: '6px',
        px: 3.5,
        textTransform: 'none',
        fontWeight: 600,
      }}>
        create
      </Button>
    </Box>
  )
}

export default BlogForm