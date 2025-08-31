import React, { useState } from 'react'

export default function Ex1() {

    const [input,setInput] = useState<string>("");

    const handleChange=(e: React.ChangeEvent<HTMLInputElement>)=>{
        setInput(e.target.value);
    }

  return (
    <div>
      <form>
        <h2>Kiem tra do dai chuoi nhap vao</h2>
        <input type="text" value={input} onChange={handleChange} placeholder='   Nhap vao day' name='input' />
      </form>
      <h3 style={{backgroundColor:"red"}}>{input.length>5 && "Chuoi nhap vao dai hon 5 ky tu!"}</h3>
    </div>
  )
}
