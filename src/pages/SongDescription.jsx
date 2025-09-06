import { useLocation, useParams } from 'react-router-dom'
import './SongDescription.css'
import { useContext, useEffect, useState } from 'react';
import Skeleton from 'react-loading-skeleton';
import { images } from '../assets/Assets';
import { MyContext } from '../Context';
import SongDescriptionSkeleton from '../components/SongDescriptionSkeleton';
import Sections from '../components/Sections';
import { toast } from 'react-toastify';

function SongDescription() {


  const {setsongduration,playingaudio,setplayingaudioimg,setplayingaudioname,showad,setplaylistcollections,playingaudioname,logindata} = useContext(MyContext)

  const location = useLocation();
  const link = location.state?.link;
  const [loading,setloading] = useState(true)
  const [data,setdata] = useState([])
  const [singer,setsinger] = useState('')
  const [originalsinger,setoriginalsinger] = useState('')
  const [musicobj,setmusicobj] = useState({})
  
  const [allsingers,setallsingers] = useState([])

  useEffect(()=>{
    setdata([])
    setloading(true)

  },[link])

  console.log('data',data)

  console.log(link)
  useEffect(() => {
  async function fetchdata() {
    try {
      const res = await fetch(`http://192.168.1.2:5100/song/?query=${link}`);
      const data = await res.json();
      console.log("Received data:", data);
      setdata(data)
       setsinger(data.singers)
       setallsingers(data.singers)
      setloading(false)
      
    } catch (err) {
      console.error("Fetch error:", err);
     
    }
  }

  fetchdata();
}, [link]);



function AddSongToPlaylist() {
  setplaylistcollections(prev => {
    const updated = [...prev]; // make a copy

    // Add musicobj to the songs array of the first playlist
    updated[0].playlistinfo.songs.push(musicobj);

    return updated;
  });
  toast.success('Song Added To Ur Playlist...checkout')
}

console.log('desc',data.song)

        


useEffect(()=>{
  setmusicobj({songname:data.song,songid:data.id,songimage:data.image,songsrc:data.media_url,language:data.language,singers:data.singers,year:data.year})
  
},[data])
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
  }

   useEffect(() => {
  async function fetchdata() {
    try {
      const res = await fetch(`http://192.168.1.2:5100/result/?query=${originalsinger}`);
      const data = await res.json();
      console.log("Received data singer data:", data);
      
      
    } catch (err) {
      console.error("Fetch error:", err);
     
    }
  }

  if(singer!=='')
  {
    fetchdata()
  }

 
}, [originalsinger]);

console.log(singer)

useEffect(()=>{
  if(allsingers.length!==0)
  { 
      var x = allsingers.split(",")[0].trim()
 setoriginalsinger(x)
  }
 
},[allsingers])
  


  

  return (
    <div className='songdescription' style={{width:showad? '50%':'100%'}}>
      {
        !loading ? (<div className="largeimageandsongdesc">
        <div className="largeimg">
          <img src={data.image}/>
        </div>
        <div className="songdesc">
          <h1>{data.song}</h1>
          <p>{data.singers}</p>
          <p>{data.year}</p>
          <p>{data.copyright_text}</p>
        </div>
        
      </div>) : (<SongDescriptionSkeleton/>)
      }
      <div className='playbtnandotheroption'>
        {
          loading===true? '' : (<><div className="bigplaybtn" onClick={()=> {
            if(logindata.name!==null)
            {
              playsong(data.media_url,data.image,data.song)
               
            }else{
              alert('login')
            }
            }}>
          <img src={images.play} alt='play'/>
          
        </div>

        <div className="bigplaybtn" style={{background:'transparent',borderRadius:'5px',color:'black',border:'0.1px solid white',height:'35px',width:'35px',marginTop:'20px'}}>
          <h1 onClick={()=>AddSongToPlaylist()} id='addtoplaylistbtn'> + </h1>
          
        </div></>)

        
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
          <div className="songmapdetails">
            <div className="hashbox">
              <h4>{playingaudioname===data.song ? <img style={{height:'18px',width:'25px'}} src={images.musicwave}/> : 1}</h4>
            </div>
            <div className="titlebox">
             <h4 style={{color:playingaudioname===data.song ? '#1FC85B': 'white' }}>{data.song}</h4>
             
            </div>
            <div className="timerbox">
              <h4 >3:08 </h4>
            </div>

          </div>

        </div>

        
      </div>
      <div className="singersongrecommendation">
        {
          originalsinger ?  <Sections title={'More By '+originalsinger} language={originalsinger}/> : ''
        }
       

      </div>
      
      
      
    </div>
  )
}

export default SongDescription
