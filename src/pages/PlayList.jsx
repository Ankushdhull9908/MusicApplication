import { useContext, useEffect, useState } from 'react'
import { MyContext } from '../Context'
import { images } from '../assets/Assets'
import './PlayList.css'
import SongDescriptionSkeleton from '../components/SongDescriptionSkeleton'
import { useParams } from 'react-router-dom'

function PlayList() {
   const {setsongduration,playingaudio,setplayingaudioimg,setplayingaudioname,playingaudioname,filtereduserplaylist} = useContext(MyContext)
    const [specificplaylist,setspecificplaylist] = useState([])
    const {id} = useParams()


    useEffect(()=>{


      setspecificplaylist(filtereduserplaylist.filter((i)=> i.playlistinfo.playlistId===parseInt(id)))
      setloading(false)

    },[id])

    console.log(specificplaylist)

    


    const {showad,playlistcollections} = useContext(MyContext)
    const [loading,setloading] = useState(true)

    function playsong(src,songimg,songname)
  {
    
    
    if(playingaudio.current)
    {
        playingaudio.current.pause()
        playingaudio.current.currentTime = 0;
    }
    console.log(src)

    const newAudio = new Audio(src)
    newAudio.play()
    newAudio.addEventListener('loadedmetadata',()=>{
      setsongduration(newAudio.duration)
    })
    playingaudio.current = newAudio
    setplayingaudioimg(songimg)
    setplayingaudioname(songname)
   // setsongindex(indx)
  }
  return (
    <div className='songdescription' style={{width:showad? '50%':'100%'}}>
      {
        !loading ? (<div className="largeimageandsongdesc" style={{background:'linear-gradient(#4E4E4E,#2D2D2D)'}}>
        <div className="largeimg">
          <img src={images.musiclogo}/>
        </div>
        <div className="songdesc">
          <h1>My {specificplaylist[0].playlistinfo.playlistname}</h1>
          <h2>{specificplaylist[0].playlistinfo.playlistowner}</h2>
          
        </div>
        
      </div>) : (<SongDescriptionSkeleton/>)
      }
      <div className='playbtnandotheroption' style={{background:'linear-gradient(#1F1F1F)'}}>
        {
          loading===true? '' : <div className="bigplaybtn" onClick={''}>
          <img src={images.play} alt='play'/>
          
        </div>
        }
        
      </div>
      <div className="mapsinglesong">
        <div className="mapsinglesngbox">
          <div className="titlehashandtime">
            <div className="hashbox">
              <p>#</p>
            </div>
            <div className="titlebox">
             <p>Title</p>
            </div>
            <div className="timerbox">
              <p>Time</p>
            </div>


          </div>
          <div className="allplaylistsongmap" >
            {
              specificplaylist.length=== 0 ? ( <p>Add Some Songs In your Playlist</p>) : (
              specificplaylist[0].playlistinfo.songs.map((i,index)=>{
                return(
                  <div className='titlehashandtime' style={{height:'auto',border:'none',borderRadius:'5px',cursor:'pointer',padding:'5px'}} id='singleplaylistsongs' onClick={()=> playsong(i.songsrc,i.songimage,i.songname)}>
                      <div className="hashbox">
                       <p>{playingaudioname===i.songname ? <img style={{height:'18px',width:'25px'}} src={images.musicwave}/> : index+1}</p>
                         </div>
                      <div className="titlebox" style={{display:'flex',flexDirection:'row',gap:'10px'}}>
                        <img src={i.songimage} alt='songimg' style={{height:'50px',width:'auto'}}/>
                        <p style={{color:playingaudioname===i.songname ? '#1FC85B': 'white' }}>{i.songname}</p>
                       
                      </div>
                        <div className="timerbox">
                       <p>3:07</p>
                      </div>
                  </div>
                )
              })
            )
            }
           

          </div>

        </div>

        
      </div>
     
      
      
      
    </div>
  )
}

export default PlayList
