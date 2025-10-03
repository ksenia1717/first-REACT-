import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './Components/Home';
import About from './Components/About';
import Contact from './Components/Contact';

function App() {
  return (
        <BrowserRouter>
        
        <Link to= "/" style={{marginRight: "10px", backgroundColor: "#b24f4fff" }}>Главная</Link>
        <Link to= "/Aboutыы" style={{marginRight: "10px"}}>О нас</Link>
        <Link to= "/Contact">Контакты</Link>

        <Routes>
            <Route path='/' element={<Home/>}></Route>
            <Route path='/Aboutыы' element={<About/>}></Route>
            <Route path='/Contact' element={<Contact/>}></Route>
        </Routes>
        </BrowserRouter>


  );
}

export default App;

