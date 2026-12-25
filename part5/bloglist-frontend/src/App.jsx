import { useState, useEffect } from 'react'
import Blog from './components/Blog'
import blogService from './services/blogs'
import loginService from './services/login'
import userService from './services/users'
import BlogList from './components/BlogList'
import Notification from './components/Notification'
import BlogForm from './components/blogForm'
import UserForm from './components/UserForm'
import {  Routes, Route, Link,useMatch,useNavigate } from 'react-router-dom'
import { Container,AppBar,Toolbar, Button } from '@mui/material'
import LoginForm from './components/LoginForm'
import './index.css'
const App = () => {
  const [blogs, setBlogs] = useState([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [notification, setNotification] = useState(null)
  const [user, setUser] = useState(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBlogappUser')
    if (loggedUserJSON) {
      const parsedUser = JSON.parse(loggedUserJSON)
      blogService.setToken(parsedUser.token)
      return parsedUser
    }
    return null
  })

  useEffect(() => {
    blogService.getAll().then(blogs =>
      setBlogs( blogs )
    )
  }, [])
  const navigate = useNavigate()
  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogappUser')
    setUser(null)
    blogService.setToken(null)
    setNotification({ text: `${user.name} logged out successfully`, type: 'success' })
    setTimeout(() => {
      setNotification(null)
    }, 5000)
    navigate('/blogs')
  }
  const handleLogin = async (credentials) => {
    try {
      const user = await loginService.login(credentials)
      setNotification({ text: `Welcome back, ${user.name}!`, type: 'success' })
      setTimeout(() => {
        setNotification(null)
      }, 5000)
      window.localStorage.setItem(
        'loggedBlogappUser', JSON.stringify(user)
      )
      blogService.setToken(user.token)
      setUser(user)
    } catch (exception) {
      console.error('Login failed:', exception)
      setNotification({ text: 'Wrong username or password', type: 'error' })
      setTimeout(() => {
        setNotification(null)
      }, 5000)
    }
  }
  const handleCreateUser = async (newUser) => {
    try {
      await userService.create(newUser)
      setNotification({ text: `User ${newUser.username} created successfully`, type: 'success' })
      setTimeout(() => {
        setNotification(null)
      }, 5000)
      navigate('/login')
      return true
    } catch (exception) {
      console.error('Failed to create user:', exception)
      setNotification({
        text: exception.response?.data?.error || 'Failed to create user',
        type: 'error',
      })
      setTimeout(() => {
        setNotification(null)
      }, 5000)
      return false
    }
  }
  const handleLikeOf = async (id) => {
    const blogToUpdate = blogs.find(b => b.id === id)
    const updatedBlog = {
      ...blogToUpdate,
      user: blogToUpdate.user.id || blogToUpdate.user,
      likes: blogToUpdate.likes + 1,
    }

    try {
      const returnedBlog = await blogService.update(id, updatedBlog)
      setBlogs(blogs.map(blog => blog.id === id ? returnedBlog : blog))
    } catch (error) {
      console.error('Failed to update likes', error)
    }
  }
  const createBlog = async (blogObject) => {
    try {
      const newBlog = await blogService.create(
        blogObject
      )
      setBlogs(blogs.concat(newBlog))
      setNotification({ text: `a new blog ${newBlog.title} by ${newBlog.author} added`, type: 'success' })
      setTimeout(() => {
        setNotification(null)
      }, 5000)
      navigate('/blogs')
    } catch (exception) {
      console.error('Failed to create blog:', exception)
      setNotification({ text: 'Failed to create blog', type: 'error' })
      setTimeout(() => {
        setNotification(null)
      }, 5000)
    }
  }
  const deleteBlog = async (id) => {
    const blogToDelete = blogs.find(b => b.id === id)

    const ok = window.confirm(`Remove blog ${blogToDelete.title} by ${blogToDelete.author}?`)

    if (ok) {
      try {
        await blogService.remove(id)
        setBlogs(blogs.filter(b => b.id !== id))
        setNotification({ text: `Removed blog ${blogToDelete.title} by ${blogToDelete.author}`, type: 'success' })
        setTimeout(() => {
          setNotification(null)
        }, 5000)
      } catch (exception) {
        console.error('Failed to delete blog:', exception)
        setNotification({ text: 'Failed to delete blog', type: 'error' })
        setTimeout(() => {
          setNotification(null)
        }, 5000)
      }
      navigate('/blogs')
    }
  }

  const sortedBlogs = [...blogs].sort((a, b) => b.likes - a.likes)
  const match = useMatch('/blogs/:id')
  const blog = match ? blogs?.find(blog => blog.id === match.params.id) : null
  const style = { '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' } }
  return (
    <Container maxWidth="lg" sx={{ py: 2 }}>
      <AppBar position="static"
        sx={{
          mb:2.5,
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Toolbar >
          <Button color='inherit' component={Link} to="/" sx={style}>Blog App</Button>
        </Toolbar>
        <Toolbar>
          <Button color='inherit' component={Link} to="/blogs" sx={style}>Blogs</Button>
          <Button color='inherit' component={Link} to="/create" sx={style}>new Blog</Button>
          {user ? (
            <Button onClick={handleLogout} color="inherit" sx={style}>
              Logout
            </Button>
          ) : (
            <>
              <Button color="inherit" component={Link} to="/login" sx={style}>
                Login
              </Button>
              <Button color="inherit" component={Link} to="/users" sx={style}>
                Sign up
              </Button>
            </>
          )}
        </Toolbar>
      </AppBar>
      <Notification notification={notification} />
      <Routes>
        <Route path="/" element={<div>Blog App</div>} />
        <Route  path="/blogs" element={
          <BlogList  blogs={sortedBlogs}  />
        } />
        <Route path="/login" element={<LoginForm handleLogin={handleLogin} username={username} password={password} setUsername={setUsername} setPassword={setPassword} />} />
        <Route path="/users" element={<UserForm createUser={handleCreateUser} />} />
        <Route path="/create" element={<BlogForm createBlog={createBlog} />} />
        <Route path="/blogs/:id" element={<Blog blog={blog} deleteBlog={deleteBlog} handleLike={() => handleLikeOf(blog.id)} user={user} />} />
      </Routes>
    </Container>
  )
}

export default App