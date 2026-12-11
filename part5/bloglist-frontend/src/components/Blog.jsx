import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
} from '@mui/material'

const Blog = ({ blog, deleteBlog, handleLike, user }) => {
  if (!blog) {
    return null
  }

  const canDelete =
    blog?.user?.username &&
    user?.username &&
    blog.user.username === user.username

  return (
    <Card elevation={2} sx={{ mb: 2, borderRadius: 2 }}>
      <CardContent>
        <Box sx={{ mb: 1.5 }}>
          <Typography variant="h4" component="h2" fontWeight="bold" sx={{ mb: 0.5 }}>
            {blog.title}
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ color: '#383838' }}>
      by {blog.author}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Typography variant="body2" color="primary" sx={{ wordBreak: 'break-all',textDecoration: 'underline' }}>
            {blog.url}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Added by {blog.user?.name || 'Unknown'}
          </Typography>
          <Typography variant="body2" gap={1} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            Likes: {blog.likes}
            {user && (
              <Button
                onClick={handleLike}
                variant="outlined"
                color="primary"
                size="small"
                sx={{ textTransform: 'none' }}
              >
                like
              </Button>
            )}
            {canDelete && (
              <Button
                onClick={() => deleteBlog(blog.id)}
                variant="outlined"
                color="error"
                size="small"
                sx={{ textTransform: 'none' }}
              >
                remove
              </Button>
            )}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  )
}

export default Blog