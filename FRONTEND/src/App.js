// import logo from './logo.svg';
import './App.css';
import About from './component/About';
import Home from './component/Home';
import Navbar from './component/Navbar';


import { BrowserRouter,Route,Routes } from 'react-router-dom';
import NoteState from './context/notes/NoteState';
import Alert from './component/Alert';



function App() {
  return (
    <>
    <NoteState>    <BrowserRouter>
    <Navbar/>
    <Alert/> 
    
    <Routes>
      <Route path='/home' element={<Home/>}/>
      <Route path='/About' element={<About/>}/>
    
     
    </Routes>
    </BrowserRouter>
    </NoteState>

    </>
    
  );
}

export default App;
