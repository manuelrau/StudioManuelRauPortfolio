import { Outlet } from 'react-router-dom'
import './App.css'

// HelmetProvider wird bereits einmal global in main.jsx um den Router gelegt,
// ein zweiter Provider hier ist redundant.
function App() {

  return (
    <>
        <Outlet />
    </>
  )
}

export default App
