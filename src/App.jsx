import './css/App.css'
import Favourite from './components/pages/Favourite';
import Home from './components/pages/Home'
import { Routes,Route } from "react-router-dom";
import Navbar from './components/pages/Navbar';


function App() {
  
  return (
    <div>
      <Navbar/>
    <main className='main-content'>
<Routes>
<Route path='/' element={<Home/>}/>
<Route path='/favourites' element={<Favourite/>} />
</Routes>


      </main></div>
  )

  
}

export default App
