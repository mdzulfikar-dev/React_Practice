import React from 'react'
import { useState } from 'react'

const TextBox = (props) => {
    const [text, setText] = useState("Enter text here")
  return (
    <div>
        <h1>{props.heading}</h1>
         <div className="mb-3 ">
           <textarea className='form-control' id="myBox" rows="8" value={text} onChange={(e)=>{
            console.log(e.target.value)
            setText(e.target.value)
            console.log(e.target.value)
           }}>

           </textarea>
           
          </div>
          <button 
          onClick={(e)=>{
            let data = text.toUpperCase();
            setText(data)
          }}
          className='btn btn-primary'>Convert to Uppercase</button>
    </div>
  
  )
}

export default TextBox
