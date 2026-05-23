import { Route } from 'react-router-dom'
import './App.css'
import AssignTasks from './pages/AssignTask'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import { Routes } from 'react-router-dom'
import MainLayout from './layout/MainLayout'
import ReviewTask from './pages/ReviewTask'

function App() {

  return (
   
      <Routes>

         {/* LOGIN WITHOUT LAYOUT */}
        <Route path ="/" element ={<Login/>} />


          {/* ALL Dashboard pages inside layout */}
        <Route element={<MainLayout />} >
        <Route path ="/dashboard" element ={<Dashboard/> } />
        <Route path ="/assign-task" element={<AssignTasks/>} />
        <Route path ="/review-task" element={<ReviewTask/>} />
       </Route>
      
      </Routes>
  
  );
}

export default App
