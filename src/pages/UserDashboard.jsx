import { useContext } from 'react'
import { MyContext } from '../Context'
import './UserDashboard.css'
import { useNavigate } from 'react-router-dom'

function UserDashboard() {
    const {setlogindata,logindata,setshowplaylist,screensize,showplaylist} = useContext(MyContext)
    const navigate = useNavigate()
    function logout()
    {
        localStorage.removeItem('login')
        setlogindata({name:null,email:null})
        navigate('/')
    }

    function Toggle()
      {
         if(showplaylist===true)
         {
          setshowplaylist(false)
         }else{
          setshowplaylist(true)
         }
      }
  return (
    <div className="dashboard-container">
      
      <div className="profile-section">
        <img
          src={logindata?.img || "https://via.placeholder.com/100"}
          alt="Profile"
          className="profile-pic"
        />
        <h2>{logindata?.name || "Guest User"}</h2>
        <p>{logindata?.email}</p>
        <button className="logout-btn" onClick={logout}>
          Log out
        </button>
      </div>

      {/* <div className="content-section">
        <h3>🎵 Your Playlists</h3>
        <ul>
          <li>My Workout Mix</li>
          <li>Chill Vibes</li>
          <li>Top Hits 2024</li>
        </ul>
      </div>*/}
      

      {

        screensize < 480 ? <div style={{cursor:'pointer'}} className="content-section" onClick={()=> Toggle()}>
        <h3>❤️ Your Playlist</h3>
        
      </div> : ''
      }

      
      
    </div>
  )
}

export default UserDashboard
