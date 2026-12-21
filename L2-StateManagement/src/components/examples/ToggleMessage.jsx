import {useState} from 'react'

const ToggleMessage = () => {
  const [isVisible, setIsVisible] = useState(true)
  return (
    <div>
         {isVisible && <p>Hello student</p>}
      <button onClick={() => setIsVisible(!isVisible)}>Toggle Message</button>

     
    </div>
  )
}

export default ToggleMessage
