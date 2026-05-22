import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Courses from './pages/Courses'
import Profile from './pages/Profile'
import About from './pages/About'
import AddInfo from './pages/AddInfo'
function App() {
  

  return (
    <>
    <BrowserRouter>
    <nav>
      <Link to="/">Home</Link>
      <Link to="Courses">Courses</Link>
      <Link to="Profile">Profile</Link>
      <Link to="About">About</Link> 
    </nav>
    <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/Courses' element={<Courses/>}></Route>
      <Route path='/Profile' element={<Profile/>}></Route>
      <Route path='/About' element={<About/>}></Route>
      <Route path='/AddInfo' element={<AddInfo/>}></Route>

      
    </Routes>
    
    </BrowserRouter>
      
    </>
  )
}

export default App
