import React, { useState } from 'react'
import { v4 as uuidv4 } from 'uuid';
import Todos from './Todos'
import FromTodo from './FromTodo'

const HomeTodo = () => {
    const [detail, setDetail] = useState ([])

    const handleChild = (getChild)=> {
        const {title,detail} = getChild

        setDetail ((prev)=>  [...prev,{ id: uuidv4 (), title,detail}])
    }

    const handleRemove = (getremove)=> {
   
           const filterTodo = detail.filter((title) => title.id !=getremove)  
           
           setDetail (filterTodo)
    }

  return (
    <div>
      <article className='w-[100vw] h-screen  flex items-center justify-center flex-col gap-4 mx-auto'>
        <h2 className='text-4xl mb-10 text-[#9395D3]'>TODO LIST MADE BY EASIN</h2>
        <FromTodo onChild ={handleChild}/>
        <Todos onTitle = {detail} onRemove = {handleRemove}/>
      </article>
    </div>
  )
}

export default HomeTodo
