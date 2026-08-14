import React, { useEffect, useState } from 'react'

import axios from 'axios'
import Card from '../Card'



function Gallery() {
const[useData,setUseData]=useState([])
const[index,setIndex]=useState(1)

  const getData= async()=>{
  const respons= await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=18`)
   setUseData(respons.data)
   console.log(respons.data)
}
useEffect(()=>{
  getData();
},[index])
let presentData=<h1 className='text-neutral-400 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -traslate-y-1/2'>Loading....</h1>
 
if(useData.length>0){
  presentData=useData.map((ele,idx)=>{
    return <div key={idx}>
    <Card ele={ele}/>
    </div>
    
  })
}

  return (
    <div className='bg-black h-screen p-5 text-white overflow-auto  ' >
    
    <div className='flex  flex-wrap p-10 gap-5'>
  {presentData}
    </div >
    <div className='flex justify-center gap-4'>
    <button 
    onClick={()=>{
     
      if(index>1){
         setIndex(index - 1)
         setUseData([])
        
      }
    }}
    className='bg-amber-500 text-white h-10 w-20 rounded-2xl'>
      prev
    </button>
     <h1>page-{index}</h1>
     <button 
     onClick={()=>{
     setUseData([])
     if(index<5){
     setIndex(index+1)
     }
     }}
     className='bg-amber-500 text-white h-10 w-20 rounded-2xl'>next</button>

     </div>
   </div>
    
  )
}

export default Gallery
