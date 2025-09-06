
import './Home.css'
import Sections from '../components/Sections'
import { useContext } from 'react'
import { MyContext } from '../Context'

function Home() {

  
  const {showad} = useContext(MyContext)
  return (
    <div className='home' style={{width:showad? '50%':'100%'}}>
      
      <Sections title={'Trending Songs'} language={'haryanvi'} type={'album'} id={0}/>
      
      <Sections title={'Punjabi Songs'} language={'punjabi'} type={'album'} id={1}/>
      <Sections title={'Hindi Songs'} language={'hindi'} type={'album'} id={2}/>
      <Sections title={'Top Albums'} language={'english'} type={'playlist'} id={3}/>
      
      
    </div>
  )
}

export default Home
