import './App.css'
import Pages from './pages'
import Intro from './pages/Intro'
import { Route, Routes } from 'react-router-dom'

function App() {

  return (
    <>
    <Routes>
        {/* <Route index element={<Intro />} /> */}
        <Route index element={<Pages />} />
    </Routes>
    </>
  )
}

export default App
