import { useContext,useEffect, useState} from 'react'
import './Sections.css'
import { images } from '../assets/Assets'
import { useNavigate } from 'react-router-dom'
import { MyContext } from '../Context'
import HomePageContentSkeleton from './HomePageContentSkeleton'
import { toast } from 'react-toastify'

function Sections(props) {
  const navigate= useNavigate()
  const {songindex,setsongindex,setsongduration,playingaudio,mouseoveronsong,setmouseoveronsong,setplayingaudioimg,setplayingaudioname,sectionid,setsectionid,logindata} = useContext(MyContext)
  const [alldata,setalldata] = useState([])



  
  
    useEffect(() => {
  async function fetchdata() {
    try {
      const res = await fetch(`http://192.168.1.2:5100/result/?query=${props.language}&lyrics=true`);
      const data = await res.json();
      console.log("Received data of section:", data);
      setalldata(data)
      
    } catch (err) {
      console.error("Fetch error:", err);
     
    }
  }

  fetchdata();
}, []);

console.log('playing song index',songindex)

useEffect(()=>{
    if(props.id===sectionid && alldata.length>0)
    {
      
     playsong(alldata[songindex].media_url,alldata[songindex].image,alldata[songindex].song,songindex)
    } 
    

  },[songindex,sectionid])



  
    function playsong(src,songimg,songname,indx)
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
    setsongindex(indx)
  }

  
  return (
    <div className='section'>
  <div className="heading">
    <h2>{props.title}</h2>
  </div>

  <div className="songs">
    {
      alldata.length > 0 ? (
        alldata.map((i, index) => {
          return (
            <div className='musiccard' onMouseOver={() => setmouseoveronsong(i.id)} key={index}>
              
              <img
                src={i.image}
                alt='img'
                onClick={() => navigate("/songdescription", {
                  state: { link: i.perma_url }
                })}
              />

              <div className="songnameandsinger">
                <h4>{i.song}</h4>
                <p>{i.singer}</p>
              </div>

              {i.id === mouseoveronsong && (
                <div
                  className='playbtn'
                  onClick={() => {
                    if (logindata.name!==null) {
                      setsectionid(props.id)
                    //playsong(i.media_url, i.image, i.songname,index);
                      setsongindex(index)
                    } else {
                      toast.warn('please Login First')

                      setTimeout(() => {
                          navigate('/login')
                      }, 2000);
                      
                    }
                  }}
                >
                  <img src={images.play} alt='playbtn' />
                </div>
              )}

            </div>
          );
        })
      ) : (
        <HomePageContentSkeleton />
      )
    }
  </div>
</div>

  )
}

export default Sections
