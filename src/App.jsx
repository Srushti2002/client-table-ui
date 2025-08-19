import { useState } from 'react'
import ClientListTable from './pages/ClientListTable';
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
        <div className="min-h-screen bg-gray-100 p-4">
      <ClientListTable />
    </div>

  )
}

export default App
