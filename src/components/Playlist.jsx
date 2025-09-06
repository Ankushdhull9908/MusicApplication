
import './Playlist.css'
import { images } from '../assets/Assets'
import { MyContext } from '../Context'
import { useContext } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
function Playlist() {
  
  const {setplaylistcollections,playlistcollections,logindata,filtereduserplaylist,screensize,setshowplaylist} = useContext(MyContext)
  const nav = useNavigate()
  
 
  function createplaylist(){
    

    const newPlaylist = {
  playlistinfo: {
    playlistId: Math.floor(Math.random() * 1000),
    playlistowner: logindata.name,
    playlistname: `Playlist ${(playlistcollections?.length || 0) + 1}`,
    songs: []
  }
};

setplaylistcollections(prev => [...(prev || []), newPlaylist]);
toast.success('Playlist Created...add some songs and enjoy')
    
  }
  return (
    <div className='playlist'>
        <div className="heading">
            <h3>Your Library</h3>
            <img id='addbtn' style={{cursor:'pointer'}}src={images.add} alt='add' onClick={()=> {
              
              createplaylist()}}/>
        </div>

        <div className="playlistsection">
          {
            playlistcollections.length!==0 ? (
              
                playlistcollections.map((i)=>{
                  return(<div className='singleplaylistbox' onClick={()=> {
                    if(screensize < 480)
                    {
                        setshowplaylist(false)
                    }
                    
                    nav(`/playlist/${i.playlistinfo.playlistId}`)}}>
                    <img src={images.musiclogo} alt='logo' style={{height:'40px',width:'40px',borderRadius:'5px'}}/>
                    <div className='playlistnameandowner' style={{display:'flex',flexDirection:'column',height:'80%'}}>
                      <p>My {i.playlistinfo.playlistname}</p>
                    
                    </div>
                    
                  </div>)

                })
              




           ) : (<><div className="createplaylist">
            <h3>Create Your First playlist</h3>
            <button onClick={()=> {
              
              createplaylist()}}>Create Playlist</button>
          </div>
          </>)
          }
          
          
        </div>
        <div className="playlistfooter">
         
          
        </div>
      
    </div>
  )
}

export default Playlist
