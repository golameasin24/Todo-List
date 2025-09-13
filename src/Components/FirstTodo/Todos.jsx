import React from 'react'
import Todo from './Todo'

function Todos({todos,removeTodo}) {
    
  return (

    <section className='w-[50%] bg-[#2B2B2B] p-3 rounded-[5px] overflow-y-auto h-[60vh]'>
        <div>
            
            {todos.map((todo)=> (<Todo key={todo.id} todo = {todo} removeTodo = {removeTodo} />))}
        </div>
    </section>         

  )
}

export default Todos
