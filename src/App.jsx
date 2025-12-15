import { useState } from 'react'
import Weather from './components/weather'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <div className='h-screen w-full bg-gray-700 flex justify-center items-center'>
      <Weather />
     </div>
    </>
  )
}

export default App
