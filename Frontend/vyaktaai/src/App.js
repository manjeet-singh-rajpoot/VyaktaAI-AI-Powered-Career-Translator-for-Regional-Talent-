import './App.css';
import {Routes,Route} from 'react-router-dom';
import Navbar from './Contents/Navbar';
import Home from './Contents/Home';
import Upload from './Contents/Upload';
import Roadmap from './Contents/Roadmap';
import Admin from './Contents/Admin';
import About from './Contents/About';

function App() {
  return (
   <>
        <Navbar/>
         <Routes>
             
             <Route path='/Home' element={<Home/>}/>
             <Route path='/Upload' element={<Upload/>}/>
             <Route path='/Roadmap' element={<Roadmap/>}/>
             <Route path='/Admin' element={<Admin/>}/>
             <Route path='/About' element={<About/>}/>
             
         </Routes>
   </>
  );
}

export default App;
