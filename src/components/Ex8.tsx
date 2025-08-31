import React, { useState } from 'react'

interface Form {
  name: string;
  email: string;
}

export default function Ex8() {
  const [data, setData] = useState<Form>({
    name: "",
    email: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };


  return (
    <div>
      <form>
        <h1>User Information Form</h1>
        <input
          type="text"
          name="name"
          value={data.name}
          onChange={handleChange}
          placeholder="Nhập tên"
        />
        <br />
        <input
          type="email"
          name="email"
          value={data.email}
          onChange={handleChange}
          placeholder="Email"
        />
      </form>
      <br />

      {(data.name.length<=0 && data.email.length<=0)? (
        <div style={{ backgroundColor: "#949494ff", color: "white", padding: "8px" }}>
            <h2>Thong tin nguoi dung</h2>
            <h3>
          Tên: (chua nhap) <br />
          Email: (chua nhap)
        </h3>
        </div>
      )  : (
        <div style={{ backgroundColor: "#949494ff", color: "white", padding: "8px" }}>
            <h2>Thong tin nguoi dung</h2>
            <h3>
          Tên: {data.name} <br />
          Email: {data.email}
        </h3>
        </div>
      )}
    </div>
  );
}
