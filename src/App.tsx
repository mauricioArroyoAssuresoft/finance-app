import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { RecentTransactionCard } from './components/RecentTransactionCard'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className='mx-auto max-w-md p-6'>
      <RecentTransactionCard/>
    </main>
  )
}

export default App
