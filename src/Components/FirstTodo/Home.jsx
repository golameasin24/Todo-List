import React, { useState } from 'react'
import Todos from './Todos'
import FromTodo from './FromTodo'
import { v4 as uuidv4 } from 'uuid';



 
function Home() {
    const [todos,setTodo] = useState([]);

    const childHandle = (getObg)=> {
        const {title,desc} = getObg

         setTodo ([...todos,{id:uuidv4(), title,desc}])
         console.log(todos)
    }
        
    const handleRemove = (getRemove)=> {
            
      
      setTodo ((prevtodos)=> {
        
        const singelRemove = prevtodos.filter ((removeItem)=> removeItem.id != getRemove)

        return singelRemove
      })
    }

  return (
    <div className='bg-[#1B1B1B] text-white'>
            <div className=' text-white h-[100vh] flex flex-col gap-3 justify-center items-center'>
            <h1 className='text-3xl text-center'>Todo App</h1>
             <FromTodo getChild = {childHandle}/>
            <Todos todos= { todos} removeTodo = {handleRemove} />
            </div>

    </div>
  )
}

export default Home
