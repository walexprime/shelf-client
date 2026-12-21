import  { useState } from 'react'

const Message = () => {
  const [message, setMessage] = useState("Hello")
  return (
    <div>
      <h2>{message}</h2>
      <button onClick={() => setMessage("Welcome to React")}>Change message</button>
      <button onClick={() => setMessage("-----")}>Clear message</button>
    </div>
  )
}

export default Message
