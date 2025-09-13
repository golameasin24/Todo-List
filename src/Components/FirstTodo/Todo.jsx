import React from 'react'
import { AiOutlineDelete } from "react-icons/ai";



function Todo({todo,removeTodo}) {
    const {title,desc,id} = todo

    const handleClick = (id) => {
           removeTodo (id)
    }

  return (
    
    <article> 
        <div className='flex justify-between bg-[#1B1B1B] m-2 p-3 hover:bg-[#2B2B2B] hover:rounded-[5px]'>
            <div>
                    <h3>{title}</h3>
                    <p>{desc}</p>
            </div>
            <button onClick={ ()=> handleClick (id)} className='cursor-pointer bg-transparent text-red-600'>
                <AiOutlineDelete />
            </button>
        </div>
    </article>

  )
}

export default Todo
