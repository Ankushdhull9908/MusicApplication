import { useContext, useEffect, useState } from 'react'
import './Search.css'
import { MyContext } from '../Context'
import { images, musicdata } from '../assets/Assets'
import { useNavigate } from 'react-router-dom'

function Search() {
    const {showad,searchtext,setplayingaudioimg,setplayingaudioname,playingaudio,setsongduration,mouseoveronsong,setmouseoveronsong,logindata} = useContext(MyContext)
    const [data,setdata] = useState([])
  console.log('mouseover id',mouseoveronsong)

    
    useEffect(() => {
      async function fetchdata() {
        try {
          const res = await fetch(`http://192.168.1.2:5100/result/?query=${searchtext}`);
          const data = await res.json();
          console.log("Received data search data:", data);
          setdata(data)
          
        } catch (err) {
          console.error("Fetch error:", err);
         
        }
      }
        fetchdata()
    }, [searchtext]);

    const navigate= useNavigate()

    
    function playsong(x,y,z)
  {
    if(playingaudio.current)
    {
        playingaudio.current.pause()
        playingaudio.current.currentTime = 0;
    }

    const newAudio = new Audio(x)
    newAudio.play()
    
    newAudio.addEventListener('loadedmetadata',()=>{
      setsongduration(newAudio.duration)
    })
    playingaudio.current = newAudio
    setplayingaudioimg(y)
    setplayingaudioname(z)


  }
  return (
    <div className='searchpage' style={{width:showad? '50%':'100%'}}>
        {
            
              searchtext!== '' ? (data.map((i)=>{
                      return(
                        <div className='musiccard' onMouseOver={()=> setmouseoveronsong(i.id)}>
                          <img src={i.image} alt='img' onClick={() => navigate("/songdescription", {
                  state: { link: i.perma_url }
                })} />
                           <h4>{i.song}</h4>
                           
                           {
                            i.id=== mouseoveronsong ? <div className='playbtn' onClick={()=> {
                              if(logindata.name!==null)
                              {
                                playsong(i.media_url,i.image,i.song)
                              }else{
                                alert('login first')
                              }
                            }}>
                                <img src={images.play} alt='playbtn'/>
                            </div> : ''
                            
                           }
                
                        </div>
                      )
                    })) : (<h1>Explore</h1>)  
        }
        
        
      
    </div>
  )
}

export default Search
