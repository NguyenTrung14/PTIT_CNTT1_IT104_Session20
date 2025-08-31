import React, { useEffect, useState } from 'react'

export default function Ex4() {

    const [input,setInput]=useState<string>("");

    const handleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
        setInput(e.target.value);
    }
    useEffect(() => {
        if (input) {
            document.title = `Chao, ${input}!`;
        } else {
            document.title = "Trang web cua ban";
        }
    }, [input]); 
    
  return (
    <div>
      <form>
        <h2>Chao mung ban den voi trang cua chung toi!</h2>
        <input type="text" placeholder='Nhap ten cua ban' name='input' value={input} onChange={handleChange} />
        <br />
        <p>Tieu de trang se thay doi khi ban nhap ten vao truong tren</p>
      </form>
    </div>
  )
}
