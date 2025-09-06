import React, { useContext } from 'react'
import './AdsPage.css'
import { MyContext } from '../Context'
import { images } from '../assets/Assets'
function AdsPage() {

    const {showad} = useContext(MyContext)


  return (
    <div className='adspage' style={{height:showad? '100%': '0%',width:showad? '25%':'0%',display:showad? 'block':'none'}}>
       <video autoPlay loop muted>
  <source src={images.video} type="video/mp4" />
  
</video>
      
    </div>
  )
}

export default AdsPage
