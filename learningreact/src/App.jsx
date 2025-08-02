import React, { useState } from 'react'


function App() {
  const [data,setData] = useState(true)
      
  return (
    <div >
      <h1>{data.toString()}</h1>  
      
        <div className = {`h-screen w-screen ${(data)? 'bg-amber-50':'bg-neutral-900'} flex justify-center items-center` }>
       <div className={`h-12 w-30 bg-gray-300 flex items-center rounded-4xl`}>
        <button className = {`h-13 w-13 bg-gray-500  text-white rounded-full flex justify-center items-center text-xs transition-transform duration-500 ease-in transform ${data?'translate-x-0':'translate-x-17'}`} onClick={()=>setData(data=>(!data))}>
           <span className={` flex justify-center items-center absolute transition-opacity ${data?'opacity-100':'opacity-0'}`}> 
            Day
            </span>  
            <span className= {`flex justify-center items-center absolute transition-opacity duration-550 ${data?'opacity-0':'opacity-100'}`}>
              Night
              </span> </button>
        </div> 
        <h1></h1>
        </div> 
   
    </div>
  )
}

export default App