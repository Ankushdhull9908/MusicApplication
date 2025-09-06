
import './App.css';

import Navbar from './components/Navbar';
import Playlist from './components/Playlist';
import Home from './pages/Home';
import {Routes,Route} from 'react-router-dom'
import SongDescription from './pages/SongDescription';
import Search from './pages/Search';
import Signup from './pages/Signup';

import ProgressBar from './components/ProgressBar';
import { useContext } from 'react';
import { MyContext } from './Context';
import AdsPage from './pages/AdsPage';
import Login from './pages/Login';
import UserDashboard from './pages/UserDashboard';
import PlayList from './pages/PlayList';
import { ToastContainer } from 'react-toastify';


function App() {
  

  const {playingaudio,showplaylist,setshowplaylist,screensize} = useContext(MyContext)
  return (
    <div className="App">
      
      <Navbar/>
      <div className='playlistandhome' style={{height:playingaudio.current===null ? '88vh' : '77vh'}}>
        {
              showplaylist===true ? <Playlist/> :''
        }
        {
          showplaylist===true && screensize<480 ? '' : <div className='container' style={{width:screensize < 480 ? '95%': '75%'}}>
            <ToastContainer/>
        <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/songdescription' element={<SongDescription/>}/>
        <Route path='/search' element={<Search/>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/dashboard' element={<UserDashboard/>}/>
        <Route path='/playlist/:id' element={<PlayList/>}/>
        </Routes>
          </div>
        }
        
        
        

      </div>
      {
        playingaudio.current === null ? '' : <ProgressBar/>
      }
      
      
      
      



      
    </div>
  );
}

export default App;
