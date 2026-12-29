const Notification = ({ message, color }) => {
  if (message === null) {
    return null
  }
  const notificationStyle = { color }

  return (
    <div className="notification" style={notificationStyle}>
      {message}
    </div>
  )
}

export default Notification