import React, { useState } from 'react'

interface Form {
  name: string;
  email: string;
}

export default function Ex2() {
  const [data, setData] = useState<Form>({
    name: "",
    email: "",
  });

  const [submittedData, setSubmittedData] = useState<Form | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedData(data);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h2>Thông tin người dùng</h2>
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
        <br />
        <button type="submit">Gửi</button>
      </form>

      {submittedData && (
        <h3 style={{ backgroundColor: "green", color: "white", padding: "8px" }}>
          Tên: {submittedData.name} <br />
          Email: {submittedData.email}
        </h3>
      )}
    </div>
  );
}
