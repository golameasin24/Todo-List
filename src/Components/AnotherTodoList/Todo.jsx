import React from 'react'
import { TiDeleteOutline } from "react-icons/ti";

function Todo({onTodo,onRemove}) {
        const {id,title,detail} = onTodo

const handleClick = ()=> {

    onRemove(id)
}

  return (
    <div className='flex justify-between bg-white m-2 p-3 shadow-lg shadow-blue-100 rounded-2xl'>
        <div>
                <h1>{title}</h1>
                <p>{detail}</p>
        </div>
        
        <button onClick={()=> {handleClick(id)}} className='cursor-pointer  text-red-600'>
            <TiDeleteOutline />
        </button>
    </div>
  )
}

export default Todo
