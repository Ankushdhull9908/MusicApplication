import { useContext } from 'react';
import Skeleton from 'react-loading-skeleton';
import { MyContext } from '../Context';



function SongDescriptionSkeleton() {
  const {screensize} = useContext(MyContext)
  return (
   screensize < 480 ? <div className="largeimageandsongdesc">
           <div className="largeimg">
             <Skeleton height={160} width={150} baseColor="#3a3a3a" highlightColor="#555555"/>
           </div>
           <div className="songdesc">
             <h1><Skeleton count={1} height={20} width={200} baseColor="#3a3a3a" highlightColor="#555555"/></h1>
             <p><Skeleton count={1} width={100} baseColor="#3a3a3a" highlightColor="#555555"/></p>
             <p><Skeleton count={1} width={100} baseColor="#3a3a3a" highlightColor="#555555"/></p>
             <p><Skeleton count={1} width={200} baseColor="#3a3a3a" highlightColor="#555555"/></p>
           </div>
           
         </div> : <div className="largeimageandsongdesc">
           <div className="largeimg">
             <Skeleton height={260} width={250} baseColor="#3a3a3a" highlightColor="#555555"/>
           </div>
           <div className="songdesc">
             <h1><Skeleton count={1} height={40} width={400} baseColor="#3a3a3a" highlightColor="#555555"/></h1>
             <p><Skeleton count={1} width={200} baseColor="#3a3a3a" highlightColor="#555555"/></p>
             <p><Skeleton count={1} width={200} baseColor="#3a3a3a" highlightColor="#555555"/></p>
             <p><Skeleton count={1} width={400} baseColor="#3a3a3a" highlightColor="#555555"/></p>
           </div>
           
         </div>
  )
}

export default SongDescriptionSkeleton
