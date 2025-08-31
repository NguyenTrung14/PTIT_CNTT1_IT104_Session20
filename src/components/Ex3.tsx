import { useEffect } from "react";

export default function Ex3() {
  useEffect(() => {
    console.log("Component da duoc render lan dau!");
  }, []);
  return (
    <div>
      <h1>Chao mung ban den voi ung dung cua chung toi!</h1>
    </div>
  );
}
