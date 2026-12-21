import Topic from './components/Topic'
import Explanation from './components/Explanation'
import Counter from './components/examples/counter'
import Message from './components/examples/Message'
import ToggleMessage from './components/examples/ToggleMessage'
const App = () => {
  return (
    <div>
      <Topic/>
      <Explanation/>
      <Counter />
      <Message/>
      <ToggleMessage/>
    </div>
  )
}

export default App
