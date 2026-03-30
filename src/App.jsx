import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './components/Card';

const App = () => {
  const [userData, setUserData] = useState([])
  const [index, setIndex] = useState(1)

  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
    setUserData(response.data)
  }

  useEffect(function(){
    getData()
  } , [index])

  let printUserData =<h4 className='text-gray-400 text-xl'>Loading...........</h4>

  if (userData.length > 0) {
    printUserData = userData.map((user, index) => {

      return (
       <Card user={user}/>
      )
    })
  }

  return (
    <div className='bg-black min-h-screen  no-scrollbar'>
      

      <div className='text-white flex flex-wrap gap-4  '>
        {printUserData}
      </div>

      <div className='flex justify-center gap-4 py-4 '>

        <button className='bg-amber-400 px-4 py-2 text-black rounded font-semibold cursor-pointer active:scale-95'
        onClick={()=>{
          if(index > 1){
          setIndex(index-1)}

        }}
        >prev
        
        </button>
        <h4 className='text-white px-2 py-4 w-24 flex justify-center rounded'>Page {index}</h4>
        <button className='bg-amber-400 px-4 py-2 text-black rounded font-semibold cursor-pointer active:scale-95'
        onClick={()=>{
          setIndex(index+1)

        }}
        >next
        </button>

      </div>
    </div>
  )
}

export default App