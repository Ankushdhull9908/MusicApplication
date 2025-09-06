import React from 'react'
import Skeleton from 'react-loading-skeleton'

function HomePageContentSkeleton() {
    const descriptionwidth= 180
    
  return (
    <>
    <div className='musicard'>
        <Skeleton height={220} width={200} baseColor="#3a3a3a" highlightColor="#555555"/>
       
       

      
    </div>
    <div className='musicard'>
        <Skeleton height={220} width={200} baseColor="#3a3a3a" highlightColor="#555555"/>

      
    </div><div className='musicard'>
        <Skeleton height={220} width={200} baseColor="#3a3a3a" highlightColor="#555555"/>
      
    </div><div className='musicard'>
        <Skeleton height={220} width={200} baseColor="#3a3a3a" highlightColor="#555555"/>
    </div><div className='musicard'>
        <Skeleton height={220} width={200} baseColor="#3a3a3a" highlightColor="#555555"/>

      
    </div>
    
    </>
    
  )
}

export default HomePageContentSkeleton
