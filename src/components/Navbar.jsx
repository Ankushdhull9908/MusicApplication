import { useContext, useEffect, useState} from 'react'
import './Navbar.css'
import { images } from '../assets/Assets'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { MyContext } from '../Context'

function Navbar() {
  const {searchtext,setsearchtext,logindata,screensize,showplaylist,setshowplaylist} = useContext(MyContext)
  const [username,setusername] = useState('')
  
  
 
 
  const navigate = useNavigate()
  return (
    <div className='navbar'>
      <div className="logo">
        <img src={images.logo} alt='logo'/>
      </div>
      <div className="homelogo" onClick={()=> {
        if(screensize<480)
            {
              setshowplaylist(false)
            }
        navigate('/')}}>
      <img src={images.home} alt='home'/>
      </div>
      <div className="searchbar">
        <input type="text" placeholder='What do you Want to Play' value={searchtext} onChange={(e)=> {
          navigate('/search')
          setsearchtext(e.target.value)}}/>
        <img src={images.search} alt='search' onClick={()=> {
          navigate('/search')}} />
      </div>
      <div className="loginsingup">
       
        {
          logindata.name===null ? (<div style={{display:'flex',justifyContent:'center',alignItems:'center',gap:'10px',height:'90%',width:'50%'}}><p onClick={()=> navigate('/signup')}>Sign up</p> <h3 id='loginbtn' onClick={()=> navigate('/login')}>Log in</h3></div>) : (<p onClick={()=> {
            if(screensize<480)
            {
              setshowplaylist(false)
            }
            navigate('/dashboard')}}style={{color:"white"}}>{logindata.name}</p>)
        }
        
      </div>
      
    </div>
  )
}

export default Navbar
