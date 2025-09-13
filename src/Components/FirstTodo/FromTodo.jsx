import React, { useState } from 'react'

export default function FromTodo({getChild}) {
    
    const [userTodo, setUserTodo] = useState ( {title: "", desc: ""})
    const {title,desc} = userTodo;
     
   const handleSubmit =(e)=> {
    e.preventDefault()

    getChild(userTodo)
    
      setUserTodo ({title: '',desc: ''})
   }

  return (
    <div className='bg-[#3B3B3B] p-3 rounded-[5px] w-[50%]'>
      <form  onSubmit={handleSubmit}>
        <div>
            <label htmlFor="title">Title :</label>
            <input onChange={(e)=> setUserTodo ({...userTodo,[e.target.name]: e.target.value}) } className='bg-white outline-0 rounded-2xl w-[70%] ml-[140px] text-black' type="text" name='title' value={title} required />
        </div>


        <div className='flex items-center justify-center'>
            <label className='mr-[95px]' htmlFor="desc">Description :</label>
            <textarea onChange={(e)=> setUserTodo({...userTodo,[e.target.name] : e.target.value})} className='bg-white outline-0 rounded-[5px] w-[70%] mt-2 text-black rows-1' type="text" name='desc' value={desc} required />
        </div>

        <div className='text-center'>
            <button className='bg-white text-black p-1 w-[50%] mt-5 ml-[80px] rounded-[10px]' type='submit'>Add Todo</button>
        </div>

      </form>
    </div>
  )
}
