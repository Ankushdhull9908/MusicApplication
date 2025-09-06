
import { useContext, useState } from 'react'
import { images } from '../assets/Assets'
import './Signup.css'
import { MyContext } from '../Context'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
function Signup() {
    const {showad} = useContext(MyContext)
    const [name,setname]= useState('')
    const [email,setemail] = useState('')
    const [pass,setpass] = useState('')
    const nav = useNavigate()
    const data = {name:name,email:email,pass:pass}

    function submit()
    {
        
            localStorage.setItem('signup',JSON.stringify(data))
            toast('SignUp Successfull')

            setTimeout(() => {
                nav('/login')
            }, 1500);
        
    }
  return (
    <div className='signup' style={{width:showad? '50%':'100%'}}>
        
        <div className="formbox" style={{height:'57vh',width:'60vw'}}>
            
            <div className="heading">
                <img src={images.logo} alt='logo'/>
           <h1>Signup To Spotify</h1> 
        </div>
        
            <div className="loginwith">
                <input type='text' placeholder='Enter NAME' value={name} onChange={(e)=> setname(e.target.value)}/>
             </div>
             <div className="loginwith">
                <input type='email' placeholder='Enter EMAIL' value={email} onChange={(e)=> setemail(e.target.value)}/>
             </div>

            <div className="loginwith">
                <input type='password' placeholder='Enter Password' value={pass} onChange={(e)=> setpass(e.target.value)}/>
            </div>
             <div className="loginwith">
                <button onClick={()=>submit()}>Signup</button>
             </div>
             <p className="nav-text">
      Already User? <a onClick={()=> nav('/login')}>Login</a>
    </p>
            
        
        </div>
       
      
    </div>
  )
}

export default Signup
