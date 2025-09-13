import React from 'react'
import Todo from './Todo'

export default function Todos({onTitle, onRemove}) {
  
  return (
    <div className='bg-[#D6D7EF] w-[50%] h-[60vh] rounded-2xl'>
          {onTitle.map((todo)=> <Todo key={todo.id} onTodo = {todo} onRemove={onRemove}/>)}
    </div>
  )
}
