import { Session } from './components/Session'
import { SessionNavigation } from './components/SessionNavigation'

function App() {

  return (
    <div className="mx-auto flex h-dvh flex-col bg-berna-50 dark:bg-berna-950">
      <SessionNavigation/>
      <Session/>
    </div>
  )
}

export default App
