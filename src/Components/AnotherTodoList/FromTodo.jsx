
import React from 'react'
 import { useFormik } from 'formik';
export default function FromTodo({onChild}) {
  const formik = useFormik ({initialValues:{title: '', detail: ''},
    onSubmit : (values,{resetForm})=> {
      onChild(values)
      resetForm ( )
    }
  
  })

  return (
    <div>
      <form onSubmit={formik.handleSubmit}>
        <div className='mb-5 border-b w-[]'>
            <label htmlFor="title">Title :</label>
            <input className='outline-0' onChange={formik.handleChange} type="text" name='title' value={formik.values.title} required/>
        </div>

         <div className='border-b mb-5'>
            <label htmlFor="detail">Detail :</label>
            <input className='outline-0' onChange={formik.handleChange} id='detail' type="text" name='detail' value={formik.values.detail} required/>
        </div>
            <div>
                <button className='bg-[#9395D3] px-5 py-3 rounded-2xl w-[400px]'>Add</button>
            </div>

      </form>
    </div>
  )
}
