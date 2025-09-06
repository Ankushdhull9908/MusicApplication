import { useContext, useEffect, useState } from "react"
import { images } from "../assets/Assets"
import { MyContext } from '../Context'
import './Login.css'
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"

function Login() {
    const {showad,getlogindata} = useContext(MyContext)
       const nav = useNavigate()
        const [email,setemail] = useState('')
        const [pass,setpass] = useState('')
        const [signupdata,setsignupdata] = useState('')
         useEffect(()=>{
            setsignupdata(JSON.parse(localStorage.getItem('signup')))

         },[])
        
    
        function submit()
        {
            if(signupdata.email===email && signupdata.pass === pass)
            {
                    toast('Login Successfull')
                     getlogindata(signupdata.name,signupdata.email)


                     setTimeout(() => {
                        nav('/')
                     }, 1500);
            }else{
                        toast.error('Login Failed')

            }
            
            
            
        }

        
  return (
    <div className='signup' style={{width:showad? '50%':'100%'}}>
            
            <div className="formbox" style={{height:'57vh',width:'60vw'}}>
                
                <div className="heading">
                    <img src={images.logo} alt='logo'/>
               <h1>Login To Spotify</h1>
            </div>
                <div className="loginwith">
                    <input type='email' placeholder='Enter EMAIL' value={email} onChange={(e)=> setemail(e.target.value)}/>
                </div>
                <div className="loginwith">
                    <input type='password' placeholder='Enter Password' value={pass} onChange={(e)=> setpass(e.target.value)}/>
                </div>
                <div className="loginwith">
                    <button onClick={()=>submit()}>Login</button>
                </div>
                  <p className="nav-text">
      Don’t have an account? <a onClick={()=> nav('/signup')}>Sign up</a>
    </p>
                
                
            
                
            </div>
            
          
        </div>
  )
}

export default Login
