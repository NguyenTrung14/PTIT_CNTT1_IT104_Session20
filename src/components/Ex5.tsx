import { useState, useEffect } from "react";

export default function Ex5() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);

    console.log("Timer da duoc bat dau!");
    return () => {
      clearInterval(interval);
      console.log("Timer da duoc dung!");
    };
  }, []);
  
  return (
    <div>
      <h2>Timer: {count} giay</h2>
    </div>
  );
}
