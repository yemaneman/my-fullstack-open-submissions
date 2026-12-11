import { Alert } from '@mui/material'
const Notification=({ notification }) => {


  if(notification===null){
    return null
  }

  return(
    <Alert severity={notification.type|| 'info'} sx={{ mb: 2.5 }}>
      {notification.text}
    </Alert>
  )
}
export default Notification