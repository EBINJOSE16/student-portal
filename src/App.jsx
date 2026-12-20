
import 'bootstrap/dist/css/bootstrap.min.css';
import Footer from './components/Footer';
import About from './About';
import Home from "./pages/Home";
import Mainpage from './pages/Mainpage'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Profile from './pages/Profile';
import { ToastContainer } from 'react-toastify';
// import Academic from './pages/Academic';


function App() {

 

  return (
    <>
      <BrowserRouter>
       <ToastContainer/>
        <Routes>
          
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
       
          <Route path='/mainpage' element={<Mainpage />} />
       {/* <Route path='/academic' element={<Academic />} /> */}
        </Routes>
        {/* <Footer /> */}
      </BrowserRouter>
    </>
  )
}

export default App
