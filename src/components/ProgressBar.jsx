import { useContext, useEffect, useState } from 'react'
import { images } from '../assets/Assets'
import './ProgressBar.css'
import { MyContext } from '../Context'
import { toast } from 'react-toastify'

function ProgressBar() {
  const {
    setsongindex,
    songindex,
    playingaudioimg,
    playingaudioname,
    songduration,
    playingaudio,
    setshowad,
    screensize
  } = useContext(MyContext)

  const [progress, setProgress] = useState(0);
  const [loop, setloop] = useState(false)
  const [range, setrange] = useState(0)
  const [toggle, settoggle] = useState(false)
  const [playpausetoggle, setplaypausetoggle] = useState(false)
  
  // 🔹 New: Volume State
  const [volume, setVolume] = useState(100); // default full volume
const [muted, setMuted] = useState(false); // new mute state


useEffect(() => {
  if (playingaudio.current) {
    playingaudio.current.volume = muted ? 0 : volume / 100;
  }
}, [volume, muted, playingaudio]);

// toggle mute
function toggleMute() {
  if (muted) {
    setMuted(false);
    playingaudio.current.volume = volume / 100;
  } else {
    setMuted(true);
    playingaudio.current.volume = 0;
  }
}

  useEffect(() => {
    const interval = setInterval(() => {
      if (playingaudio.current && songduration > 0) {
        if (playpausetoggle === false) {
          setplaypausetoggle(true)
        }

        setProgress(
          Math.floor((playingaudio.current.currentTime / songduration) * 100)
        )
      }

      if (
        Math.floor(playingaudio.current.currentTime) ===
        Math.floor(songduration)
      ) {
        setplaypausetoggle(false)
      }
    }, 250)
    return () => clearInterval(interval)
  }, [playingaudio, songduration])

  useEffect(() => {
    playingaudio.current.loop = true
  }, [loop])

  useEffect(() => {
    playingaudio.current.currentTime = (range / 100) * songduration
  }, [range])

  // 🔹 Effect to update volume
  useEffect(() => {
    if (playingaudio.current) {
      playingaudio.current.volume = volume / 100
    }
  }, [volume, playingaudio])

  function showvideo() {
    toast.warn('Music Video Feature coming soon')
    /*
    if (toggle === true) {
      settoggle(false)
      setshowad(false)
    } else {
      settoggle(true)
      setshowad(true)
    }*/
  }

  function PausePlay() {
    if (playpausetoggle === true) {
      setplaypausetoggle(false)
      playingaudio.current.pause()
    } else {
      setplaypausetoggle(true)
      playingaudio.current.play()
    }
  }

  return (
    <div className="progressbar">
      <div className="leftmusicimg">
        <img src={playingaudioimg} alt="songimg" />
        
          <p>{playingaudioname}</p>
       
      </div>

      <div className="progress">
        <div className="contrologos">
          <div className="contrologo" id="backward">
            <img
              src={images.backward}
              alt="play"
              onClick={() =>
                songindex < 1 ? setsongindex(4) : setsongindex(prev => prev - 1)
              }
            />
          </div>

          <div className="contrologo" id="play">
            {playpausetoggle === true ? (
              <img src={images.pause} alt="play" onClick={() => PausePlay()} />
            ) : (
              <img
                id="playbtn"
                src={images.play}
                alt="play"
                onClick={() => PausePlay()}
              />
            )}
          </div>

          <div className="contrologo" id="forward">
            <img
              src={images.forward}
              alt="play"
              onClick={() => {
                songindex <= 3
                  ? setsongindex(prev => prev + 1)
                  : setsongindex(0)
              }}
            />
          </div>

          <div className="contrologo" id="repeat">
            <img src={images.repeat} alt="play" onClick={() => setloop(true)} />
          </div>
        </div>

        <div className="timeprogressduration">
          <p>{Math.floor(playingaudio.current.currentTime / 60)}</p>

          <input
            type="range"
            min={0}
            max={100}
            value={progress}
            className="progress-bar"
            onChange={e => {
              setrange(e.target.value)
            }}
            style={{
              background: `linear-gradient(to right, white ${progress}%, #3e3d3d ${progress}%)`,
            }}
          />

          <p>{Math.floor(songduration / 60)}:07</p>
        </div>

        
      </div>
      {
        screensize < 480 ? '' : <div className="additionalmusicsetting">
        
           <img
          src={images.videologo}
          alt="videbtn"
          onClick={() => showvideo()}
        />
        
        
      </div>
      }
    </div>
  )
}

export default ProgressBar
