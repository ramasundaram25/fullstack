import './App.css';
import { BrowserRouter, Routes, Route} from "react-router";
import Layout from './pages/Layout';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import Services from './pages/Services';
import Profile from './pages/Profile';
import MyServices from './pages/MyServices';
import MyBookings from './pages/MyBookings';

function App() {
 

  return (
   <div>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Layout/>}>
        <Route index element={<Home/>}/>
        <Route path="services" element={<Services/>}/>
        <Route path="signup" element={<Register/>}/>
        <Route path="login" element={<Login/>}/>
        <Route path="profile" element={<Profile/>}/>
        <Route path="my-services" element={<MyServices/>}/>
        <Route path="my-bookings" element={<MyBookings/>} />
      </Route>
    </Routes>

    </BrowserRouter>
   </div>
  )
}

export default App
