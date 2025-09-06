import React, { createContext, useEffect, useRef, useState } from 'react';

// Step 1: Create context
export const MyContext = createContext();

// Step 2: Create provider component
export const MyContextProvider = ({ children }) => {
  const [searchtext,setsearchtext] = useState('')
   const [mouseoveronsong,setmouseoveronsong,] = useState(null)
   const playingaudio = useRef(null)
   const [playingaudioimg,setplayingaudioimg] = useState(null)
   const [playingaudioname,setplayingaudioname] = useState(null)
   const [songduration,setsongduration] = useState(null)
   const [showad,setshowad] =useState(false)
  const [songindex,setsongindex] = useState(null)
  const [sectionid,setsectionid] = useState(null)
   const [playlistcollections,setplaylistcollections] =useState([])
   const [logindata,setlogindata] = useState({name:null,email:null})
   const [filtereduserplaylist,setfiltereduserplaylist] = useState([])
   const [screensize, setScreensize] = useState(window.innerWidth);
   const [showplaylist,setshowplaylist] = useState(screensize < 480 ? false : true)
   

  useEffect(() => {
    // Function to update screen size
    const handleResize = () => {
      setScreensize(window.innerWidth);
    };

    // Add event listener
    window.addEventListener("resize", handleResize);

    // Cleanup on unmount
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  
   useEffect(()=>{
       
          var x = JSON.parse(localStorage.getItem('login'))
          console.log(x)

          if(x!==null)
          {
            setlogindata(JSON.parse(localStorage.getItem('login')))
          }else{
            setlogindata({name:null,email:null})
          }

          var y = JSON.parse(localStorage.getItem('playlist'))
          if(y!==null)
          {
            setplaylistcollections(JSON.parse(localStorage.getItem('playlist')))
          }else{
           setplaylistcollections([])
          }


   },[])


   useEffect(()=>{
     setfiltereduserplaylist(playlistcollections.filter((i)=> i.playlistinfo.playlistowner===logindata.name))

   },[playlistcollections,logindata])

   console.log('filtered',filtereduserplaylist)

  
   console.log('playing audio name',playingaudioname)
   function getlogindata(a,b)
   {
    console.log(a,b)
   setlogindata({name:a,email:b})
    
    localStorage.setItem('login',JSON.stringify({name:a,email:b}))
   }

   useEffect(()=>{
    localStorage.setItem('playlist',JSON.stringify(playlistcollections))

   },[playlistcollections])

   

  return (
    <MyContext.Provider value={{getlogindata,logindata,setshowad,showad,songduration,setsongduration,searchtext,setsearchtext,
    playingaudio,mouseoveronsong,setmouseoveronsong,playingaudioimg,setplayingaudioimg,playingaudioname,setlogindata,
    setplayingaudioname,songindex,setsongindex,sectionid,setsectionid,setplaylistcollections,playlistcollections,filtereduserplaylist,
    setfiltereduserplaylist,showplaylist,setshowplaylist,screensize}}>
      {children}
    </MyContext.Provider>
  );
};
